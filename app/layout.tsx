import type { Metadata } from "next";
import "./globals.css";

// No auth provider, no Clerk, no database. The root layout only wraps the
// page in <html>/<body> so `/` renders HTTP 200 with zero env vars set.
// The coder fills the title/description from the brief.
export const metadata: Metadata = {
  // SLOT:brief.title
  title: "AgentFlow Next.js Starter",
  // SLOT:brief.description
  description: "A clean Next.js starter, ready to fill from your brief.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
