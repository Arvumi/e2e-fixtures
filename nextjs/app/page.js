// Rendered per request, so the page shows the current deployment's runtime
// environment rather than a value baked in at build time.
export const dynamic = "force-dynamic";

const MARKER = "e2e-marker-change";

export default function Page() {
  return (
    <main>
      <h1>Next.js fixture</h1>
      <p id="marker">{MARKER}</p>
      <p>
        E2E_MESSAGE: <span id="message">{process.env.E2E_MESSAGE ?? "(not set)"}</span>
      </p>
    </main>
  );
}
