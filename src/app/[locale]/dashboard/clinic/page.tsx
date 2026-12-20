"use client";

import React from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { TherapistClinicOnboardingView } from "@edujournal/feature-clinic";

export default function ClinicPage() {
  const { update } = useSession();
  const router = useRouter();

  return (
    <div className="space-y-6" data-testid="clinic-onboarding-page">
      <section className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs">
        <TherapistClinicOnboardingView
          onOnboardingSuccess={async () => {
            // Sync three layers after CVR onboarding: refresh NextAuth JWT (therapist role),
            // dispatch edujournal:me-refresh to reload shell /clinic/me, and refresh RSCs.
            await update();
            if (typeof window !== "undefined") {
              window.dispatchEvent(new CustomEvent("edujournal:me-refresh"));
            }
            router.refresh();
          }}
        />
      </section>
    </div>
  );
}
