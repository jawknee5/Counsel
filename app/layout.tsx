import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Counsel — Attorney Simulation for Law Students",
  description:
    "Run a criminal defense case from client intake to verdict. Choose your state, apply its statutes, and live with your choices.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
