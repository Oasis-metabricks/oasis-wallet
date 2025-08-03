import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "OASIS Wallet - Multi-Chain Wallet Interface",
  description: "A modern, secure multi-chain wallet interface built with the T3 stack",
  keywords: ["wallet", "blockchain", "crypto", "ethereum", "solana", "polygon", "arbitrum"],
  authors: [{ name: "OASIS Team" }],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className={`${inter.className} dark`}>
        {children}
      </body>
    </html>
  );
} 