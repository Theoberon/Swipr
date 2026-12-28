import type { Metadata } from "next";
import { Baloo_2, Grandstander, Nunito } from "next/font/google";
import "./globals.css";

const display = Baloo_2({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const logo = Grandstander({
  variable: "--font-logo",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const text = Nunito({
  variable: "--font-text",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Swipr — Kiddies Library",
  description:
    "A cozy online library for children and families to discover stories and enjoy reading together.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${display.variable} ${logo.variable} ${text.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
