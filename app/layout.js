import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://www.hotelomdivine.in"),
  title: "Hotel Om Divine, Vrindavan | AC Rooms Near Priyakant Ju Temple – Book Direct & Save",
  description:
    "Hotel Om Divine is a clean, family-friendly budget hotel in Vrindavan on Gopalgarh Road, near Priyakant Ju Temple (Lotus Temple), Prem Mandir and Banke Bihari Temple. AC rooms, free Wi-Fi, free parking, 24×7 front desk. Book direct on WhatsApp or call +91 81910 10541 for the best rate.",
  keywords: [
    "Hotel Om Divine",
    "hotel om divine vrindavan",
    "hotels near Prem Mandir",
    "hotels near Priyakant Ju Temple",
    "budget hotel vrindavan",
    "vrindavan hotel booking",
    "ac rooms vrindavan",
    "gopalgarh road hotel",
    "vrindavan family room hotel",
    "hotels near banke bihari temple",
  ],
  authors: [{ name: "Hotel Om Divine" }],
  openGraph: {
    title: "Hotel Om Divine, Vrindavan – Stay in the Heart of the Dham",
    description:
      "Clean AC rooms with free Wi-Fi & free parking, walking distance from Priyakant Ju Temple and a short drive from Prem Mandir & Banke Bihari Temple. Book direct: +91 81910 10541.",
    type: "website",
    locale: "en_IN",
    siteName: "Hotel Om Divine",
    images: [
      {
        url: "/images/hero-prem-mandir.jpg",
        width: 1280,
        height: 720,
        alt: "Illuminated temple in Vrindavan at night, near Hotel Om Divine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hotel Om Divine, Vrindavan",
    description:
      "Clean AC rooms near Priyakant Ju Temple & Prem Mandir, Vrindavan. Book direct on WhatsApp: +91 81910 10541.",
    images: ["/images/hero-prem-mandir.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport = {
  themeColor: "#c2410c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@500;600;700;800&family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
