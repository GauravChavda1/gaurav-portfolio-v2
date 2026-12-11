import type { Metadata } from "next";
import Script from "next/script";
import { DM_Sans, Syne } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gauravchavda.in"),
  icons: {
    icon: { url: "/favicon.png", type: "image/png", sizes: "256x256" },
  },
  title: "Gaurav Chavda | Flutter Developer in Ahmedabad | Android & iOS Apps",

  description:
    "Flutter Developer in Ahmedabad with 4+ years of experience building Android and iOS apps with Flutter, Firebase, REST APIs, WebSockets, MVVM, and BLoC.",

  keywords: [
    "Gaurav Chavda",
    "Flutter Developer",
    "Flutter Developer Ahmedabad",
    "Dart Developer",
    "Mobile App Developer",
    "Firebase",
    "MVVM",
    "BLoC",
    "Flutter freelancer India",
    "Cross-platform mobile developer",
  ],

  authors: [
    {
      name: "Gaurav Chavda",
      url: "https://gauravchavda.in",
    },
  ],

  creator: "Gaurav Chavda",

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  alternates: {
    canonical: "https://gauravchavda.in",
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://gauravchavda.in",
    title: "Gaurav Chavda | Flutter Developer in Ahmedabad",
    description:
      "Flutter Developer in Ahmedabad with 4+ years of experience building high-performance Android and iOS apps with Flutter, Dart, Firebase, and modern architecture.",
    siteName: "Gaurav Chavda Portfolio",

    images: [
      {
        url: "https://gauravchavda.in/preview.png",
        width: 1200,
        height: 630,
        alt: "Gaurav Chavda - Flutter Developer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Gaurav Chavda | Flutter Developer in Ahmedabad",
    description:
      "Flutter Developer in Ahmedabad with 4+ years of experience building production Android and iOS applications.",
    images: ["https://gauravchavda.in/preview.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${syne.variable}`}>
      <body>
        {children}
        <Script
          src="https://chatbot.tdtech.in/embedjs/LYZAFZVDgIkappc_9694Jw/embed.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
