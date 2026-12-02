export const metadata = { title: "Arvumi e2e Next.js fixture" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", padding: "3rem 1rem" }}>{children}</body>
    </html>
  );
}
