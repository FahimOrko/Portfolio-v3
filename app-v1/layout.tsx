import type { Metadata } from "next";
import { Josefin_Sans } from "next/font/google";
import Navbar from "@/app-v1/_components/_ui/Navbar";
import "./globals.css";
import data from "./_data/data";

// FONTS Start

const josefin = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
});

const josefinFontClassName = josefin.className;

// FONTS End

// METADATA Start

export const metadata: Metadata = {
  title: "Fahim's Portfolio",
  description: "Fahim Orko Portfolio",
};

// METADATA End

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navlinks = data.navlinks;
  const socials = data.socials;

  return (
    <html lang="en" style={{ scrollBehavior: "smooth" }}>
      <body className={`main-body ${josefinFontClassName} antialiased`}>
        <header className="relative">
          <Navbar navlinks={navlinks} socials={socials} />
        </header>
        <main className="bg-primary-950 w-full min-h-screen">{children}</main>
      </body>
    </html>
  );
}
