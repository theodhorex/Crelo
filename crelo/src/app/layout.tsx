import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Crelo – Mini Escrow",
  description: "Simple escrow MiniApp for short-form content creators and freelancers.",
  icons: {
    icon: "/crelo-logo.png",
    shortcut: "/crelo-logo.png",
    apple: "/crelo-logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-zinc-100`}>
        <main className="mobile-shell">{children}</main>
      </body>
    </html>
  );
}
