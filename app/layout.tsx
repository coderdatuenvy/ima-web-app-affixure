import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Affixure — India's Influencer Marketing Agency",
  description:
    "Affixure connects Indian brands with authentic creators. Vetted talent, contracts handled, 100% ASCI-compliant campaigns. Launch your campaign today.",
  keywords: [
    "influencer marketing agency India",
    "creator management India",
    "brand influencer campaigns",
    "Instagram influencer agency India",
    "YouTube creator agency",
    "IMA India",
    "ASCI compliant campaigns",
  ],
  openGraph: {
    title: "Affixure — India's Influencer Marketing Agency",
    description:
      "Vetted creators. Handled contracts. 100% ASCI-compliant campaigns.",
    type: "website",
    locale: "en_IN",
    siteName: "Affixure",
  },
  twitter: {
    card: "summary_large_image",
    title: "Affixure — India's Influencer Marketing Agency",
    description: "Vetted creators. Handled contracts. 100% ASCI-compliant.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="font-sans antialiased bg-bg-base text-text-primary">
        {children}
      </body>
    </html>
  );
}
