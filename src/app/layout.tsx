import type { Metadata, Viewport } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { NKLoader } from "@/components/NKLoader";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nick Karanu — Silicon × Intelligence",
  description:
    "Hardware engineer. AI engineer. I build the chips that think and the models that fit inside them. Born in Nairobi, building in Silicon Valley.",
  openGraph: {
    title: "Nick Karanu — Silicon × Intelligence",
    description:
      "Interactive spaceflight portfolio spanning FPGA/RTL silicon design, embedded AI, and autonomous hardware systems.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#02030a",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <NKLoader />
        {children}
      </body>
    </html>
  );
}
