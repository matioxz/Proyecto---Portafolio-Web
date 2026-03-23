import type { Metadata } from "next";
import { Sora, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"]
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"]
});

export const metadata: Metadata = {
  title: "Matias Almeida | QA Tester",
  description: "Portfolio QA bilingue con enfoque en testing funcional, API testing y documentacion estrategica."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${sora.variable} ${manrope.variable} bg-bg font-[var(--font-manrope)] text-text antialiased`}>
        {children}
      </body>
    </html>
  );
}
