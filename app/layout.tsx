import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KƆGƆJI — CSI | CƆUSƆUM INC",
  description:
    "Plateforme de coordination logistique terrestre et d'intelligence portuaire. PREUVE D’ABORD.",
  applicationName: "KƆGƆJI",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
