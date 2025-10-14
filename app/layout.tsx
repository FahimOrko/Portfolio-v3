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
  title: "Fahim Abrar Orko | Full Stack Developer Portfolio",
  description:
    "Explore the portfolio of Fahim Abrar Orko — a Finland-based full-stack developer and IT student skilled in React, Next.js, and Node.js. Passionate about building fast, reliable, and meaningful digital experiences.",
  keywords: [
    "Fahim Orko",
    "Fahim Abrar Orko",
    "Full Stack Developer",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "JavaScript",
    "TypeScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Portfolio",
    "Software Developer Finland",
  ],
  authors: [{ name: "Fahim Abrar Orko", url: "https://github.com/FahimOrko" }],
  creator: "Fahim Abrar Orko",
  publisher: "Fahim Abrar Orko",
  openGraph: {
    title: "Fahim Abrar Orko | Full Stack Developer",
    description:
      "Portfolio of Fahim Abrar Orko — showcasing full-stack development projects built with modern web technologies like React, Next.js, and Node.js.",
    url: "https://portfolio-v3-two-peach.vercel.app/",
    siteName: "Fahim Orko Portfolio",
    images: [
      {
        url: "/profile-pic-footer.svg", // Replace with your actual OG image
        width: 1200,
        height: 630,
        alt: "Fahim Abrar Orko Portfolio Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fahim Abrar Orko | Full Stack Developer Portfolio",
    description:
      "Hi, I'm Fahim Orko — a full-stack developer passionate about building fast, clean, and intuitive web experiences.",
    creator: "https://www.linkedin.com/in/fahim-abrar-orko-2a211524a/",
    images: ["/profile-pic-footer.svg"],
  },
  metadataBase: new URL("https://portfolio-v3-two-peach.vercel.app"),
  alternates: {
    canonical: "https://portfolio-v3-two-peach.vercel.app/",
  },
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
