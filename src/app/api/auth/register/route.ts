import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const {
      username,
      password,
      email,
      firstName,
      lastName,
      dateOfBirth,
      homeAddress,
      postalCode,
      phoneNumber,
      locale,
    } = data;

    const backendUrl = process.env.BACKEND_INTERNAL_URL || "http://localhost:8081";
    const issuerUrl = process.env.KEYCLOAK_ISSUER || ""; // e.g. https://login.../realms/EduJournal
    // Extract base URL from issuer
    const baseUrl = issuerUrl.split('/realms/')[0];
    const realm = issuerUrl.split('/realms/')[1];

    // 1. Get Admin Token
    const tokenEndpoint = `${issuerUrl}/protocol/openid-connect/token`;
    const params = new URLSearchParams();
    params.append("grant_type", "client_credentials");
    params.append("client_id", process.env.KEYCLOAK_ADMIN_CLIENT_ID || "");
    params.append("client_secret", process.env.KEYCLOAK_ADMIN_CLIENT_SECRET || "");

    const tokenRes = await fetch(tokenEndpoint, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: params.toString(),
    });

    const tokenData = await tokenRes.json();
    if (!tokenRes.ok) {
      console.error("Admin Token Error:", tokenData);
      return NextResponse.json({ error: "Failed to authenticate admin client" }, { status: 500 });
    }

    const adminToken = tokenData.access_token;

    // 2. Create User
    const usersEndpoint = `${baseUrl}/admin/realms/${realm}/users`;
    const newUser = {
      username: username,
      email: email,
      firstName: firstName,
      lastName: lastName,
      enabled: true,
      emailVerified: false,
      attributes: {
        dateOfBirth: [dateOfBirth || ""],
        homeAddress: [homeAddress || ""],
        postalCode: [postalCode || ""],
        phoneNumber: [phoneNumber || ""],
      },
      credentials: [{
        type: "password",
        value: password,
        temporary: false
      }]
    };

    const createRes = await fetch(usersEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${adminToken}`
      },
      body: JSON.stringify(newUser)
    });

    if (!createRes.ok) {
      const errorText = await createRes.text();
      console.error("Create User Error:", errorText);
      return NextResponse.json({ error: "Failed to create user in Keycloak" }, { status: 400 });
    }

    const userId = createRes.headers.get('location')?.split('/').pop();
    if (!userId) {
      return NextResponse.json({ error: "Failed to send verification email" }, { status: 500 });
    }

    // 3. Persist the client personal details linked directly to Keycloak userId (sub)
    try {
      await fetch(`${backendUrl}/api/v1/public/client-profile`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          fullName: `${firstName || ""} ${lastName || ""}`.trim() || username,
          dateOfBirth: dateOfBirth || null,
          homeAddress: homeAddress || "",
          postalCode: postalCode || "",
          phoneNumber: phoneNumber || "",
          email: email || "",
        }),
      });
    } catch (profileErr) {
      console.warn("Non-fatal: Could not sync initial client profile to backend:", profileErr);
    }

    // 4. Allowlist locale against redirect_uri path injection, then retry send-verify-email with progressively
    // simpler redirect_uri values (deep-link with query -> locale root -> bare call) in case Keycloak's strict
    // Valid Redirect URIs configuration rejects query strings or subpaths.
    const safeLocale = typeof locale === "string" && /^(da|en|fr|es|de)$/.test(locale) ? locale : "da";
    const originHeader = request.headers.get("origin") || process.env.NEXTAUTH_URL || "http://localhost";
    const cleanOrigin = originHeader.replace(/\/+$/, "");
    const redirectUri = `${cleanOrigin}/${safeLocale}/dashboard/personal?emailVerified=1`;
    const keycloakClientId = process.env.KEYCLOAK_CLIENT_ID || "platform-frontend";
    const verifyParams = new URLSearchParams({
      client_id: keycloakClientId,
      redirect_uri: redirectUri,
    });

    let verificationRes = await fetch(`${usersEndpoint}/${userId}/send-verify-email?${verifyParams.toString()}`, {
      method: "PUT",
      headers: {
        "Authorization": "Bearer " + adminToken,
      },
    });

    if (!verificationRes.ok) {
      const fallbackParams = new URLSearchParams({
        client_id: keycloakClientId,
        redirect_uri: `${cleanOrigin}/${safeLocale}`,
      });
      verificationRes = await fetch(`${usersEndpoint}/${userId}/send-verify-email?${fallbackParams.toString()}`, {
        method: "PUT",
        headers: {
          "Authorization": "Bearer " + adminToken,
        },
      });
    }

    if (!verificationRes.ok) {
      verificationRes = await fetch(`${usersEndpoint}/${userId}/send-verify-email`, {
        method: "PUT",
        headers: {
          "Authorization": "Bearer " + adminToken,
        },
      });
    }

    if (!verificationRes.ok) {
      console.error("Keycloak Verification Email Error:", await verificationRes.text());
      return NextResponse.json({ error: "Failed to send verification email" }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: "Your client user was created successfully.",
    });
  } catch (error) {
    console.error("Registration endpoint error:", error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
