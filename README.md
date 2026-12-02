# Arvumi end-to-end fixtures

Small apps that the Arvumi end-to-end user agents deploy. Each directory is a
separate project root.

| Directory | What it is |
|---|---|
| `static/` | A static site |
| `nextjs/` | A Next.js app; its page renders the `E2E_MESSAGE` environment variable at request time |
| `functions/` | Standalone Node functions (`/api/hello`, `/api/tick`) and a cron job in `arvumi.json` |

Branch `main` serves the marker `e2e-marker-main`; branch `change` serves
`e2e-marker-change`. Agents check which marker a deployment serves.

This repository holds no secrets. `CRON_SECRET` and `E2E_MESSAGE` are set as
project environment variables.
