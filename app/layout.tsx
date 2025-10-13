import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Josefin_Sans, Noto_Serif } from "next/font/google";
import "./globals.css";
import LenisProvider from "./_components/_ui/LenisProvider";
import Navbar from "./_components/Navbar";
import data from "./_data/data";

// FONTS Start
const josefin = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
});

const notoSerif = Noto_Serif({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
  display: "swap",
});

const josefinFontClassName = josefin.className;
const notoSerifFontClassName = notoSerif.className;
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
  const socials = data.socials;

  return (
    <html lang="en">
      <body className={`main-body ${notoSerifFontClassName} antialiased`}>
        <header className="relative">
          <Navbar socials={socials} />
        </header>
        <main className="bg-primary-950 w-full min-h-screen select-none">
          <LenisProvider>{children}</LenisProvider>
        </main>
        <Analytics />
      </body>
    </html>
  );
}
