#!/bin/sh
# entrypoint-secrets.sh (POSIX /bin/sh for Alpine/minimal images; mirror of scripts/entrypoint-secrets.sh)
# Loads Docker secrets from /run/secrets/* and exports each filename as an UPPERCASE env var.
if [ -d "/run/secrets" ]; then
  for secret in /run/secrets/*; do
    # [ -f ] guards against the literal unexpanded glob when /run/secrets is empty.
    if [ -f "$secret" ]; then
      secret_name=$(basename "$secret")
      secret_name_upper=$(echo "$secret_name" | tr '[:lower:]' '[:upper:]')
      # $(cat ...) intentionally strips trailing newlines (critical for HMAC/NextAuth keys).
      export "$secret_name_upper"="$(cat "$secret")"
    fi
  done
fi
# Replace shell with the main container process so the app owns PID 1 and receives SIGTERM gracefully.
exec "$@"
