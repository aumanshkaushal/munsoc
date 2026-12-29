import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Courier_Prime, Geist, Geist_Mono, Newsreader } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-newsreader",
});

const courierPrime = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-courier-prime",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://munsoc.opensourcenitj.com"),

  title: {
    default: "MUNSoC NITJ ",
    template: "%s | MUNSoC NITJ",
  },

  description:
    "Official Model United Nations Society of Dr. B.R. Ambedkar National Institute of Technology Jalandhar. Promoting diplomacy, public speaking, international relations, negotiation, leadership, and global awareness through conferences, debates, and simulations.",

  keywords: [
    "MUNSoC",
    "MUNSoC NITJ",
    "Model United Nations",
    "NIT Jalandhar",
    "NITJ",
    "MUN Society",
    "MUN Conference",
    "United Nations Simulation",
    "Diplomacy",
    "International Relations",
    "Public Speaking",
    "Debate Society",
    "Student Leadership",
    "Youth Diplomacy",
    "Committee Simulation",
    "UN Debate",
    "NIT Jalandhar Clubs",
    "NITJ Student Society",
    "MUN Punjab",
    "College MUN India",
    "Best MUN Society",
    "Student Diplomacy",
    "Negotiation Skills",
    "Global Affairs",
    "Policy Debate",
    "Academic Society",
    "Model UN India",
  ],

  applicationName: "MUNSoC NITJ",

  authors: [
    {
      name: "MUNSoC NITJ",
      url: "https://munsoc.opensourcenitj.com",
    },
  ],

  creator: "MUNSoC NITJ",
  publisher: "MUNSoC NITJ",

  category: "education",

  alternates: {
    canonical: "https://munsoc.opensourcenitj.com",
  },

  icons: {
    icon: [
      {
        url: "/favicon.ico",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: [
      {
        url: "/apple-icon.png",
        sizes: "180x180",
      },
    ],
    shortcut: ["/favicon.ico"],
  },

  manifest: "/manifest.webmanifest",

  openGraph: {
    type: "website",
    locale: "en_IN",

    url: "https://munsoc.opensourcenitj.com",

    siteName: "MUNSoC NITJ",

    title: "MUNSoC NITJ",

    description:
      "Empowering future diplomats, leaders, and changemakers through Model United Nations conferences, debates, negotiations, and global engagement at NIT Jalandhar.",

    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "MUNSoC NITJ",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: "MUNSoC NITJ",

    description: "Official Model United Nations Society of NIT Jalandhar.",

    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,

    nocache: false,

    googleBot: {
      index: true,
      follow: true,

      "max-image-preview": "large",
      "max-video-preview": -1,
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#050505",
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "MUNSoC NITJ",
  alternateName: "Model United Nations Society NIT Jalandhar",
  url: "https://munsoc.opensourcenitj.com",
  logo: "https://munsoc.opensourcenitj.com/icon-512.png",
  description: "Official Model United Nations Society of NIT Jalandhar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${newsreader.variable} ${courierPrime.variable} bg-background`}
    >
      <body className="antialiased">
        {children}
        <script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
