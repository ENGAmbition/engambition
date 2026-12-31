import type { Metadata } from "next";
import { Anybody } from "next/font/google";
import type { ReactNode } from "react";
import { BASE_PATH, SITE_DESCRIPTION, SITE_NAME, SITE_ORIGIN } from "@/config/site";
import "./globals.css";

/*
 * "block" keeps the text hidden until the font is here, so it never shows up in another font first.
 * The space it takes until then comes from "Anybody Stand-in" in globals.css.
 */
const anybody = Anybody({
  subsets: ["latin"],
  axes: ["wdth"],
  display: "block",
  adjustFontFallback: false,
  variable: "--font-anybody",
});

const homeUrl = `${BASE_PATH}/`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: SITE_NAME,
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    url: homeUrl,
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  twitter: { card: "summary_large_image" },
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={anybody.variable}>
      <body className="bg-orange font-sans text-[18px] leading-[1.5] font-medium text-black desk:text-[19px]">
        {children}
      </body>
    </html>
  );
}
