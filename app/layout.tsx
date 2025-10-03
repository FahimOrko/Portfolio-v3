import type { Metadata } from "next";
import { Josefin_Sans, Noto_Serif } from "next/font/google";
import "./globals.css";
import LenisProvider from "./_components/_ui/LenisProvider";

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
  return (
    <html lang="en">
      <body className={`main-body ${notoSerifFontClassName} antialiased`}>
        <main className="bg-primary-950 w-full min-h-screen">
          <LenisProvider>{children}</LenisProvider>
        </main>
      </body>
    </html>
  );
}
