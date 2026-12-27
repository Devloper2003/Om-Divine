import Main from "@/components/Main";

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: "Hotel Om Divine",
    alternateName: "Om Divine Hotel",
    description:
      "Clean, family-friendly budget hotel in Vrindavan with AC rooms, free Wi-Fi and free private parking, near Priyakant Ju Temple (Lotus Temple) on Gopalgarh Road.",
    url: "https://www.hotelomdivine.in",
    telephone: "+91-8191010541",
    email: "omdivinehotel@gmail.com",
    priceRange: "₹1,499 - ₹2,499",
    checkinTime: "12:00",
    checkoutTime: "11:00",
    numberOfRooms: 11,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.7",
      bestRating: "5",
      ratingCount: "152",
    },
    currenciesAccepted: "INR",
    paymentAccepted: "Cash, UPI, Card",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Near Priyakant Ju Temple (Lotus Temple), Gopalgarh Road",
      addressLocality: "Vrindavan",
      addressRegion: "Uttar Pradesh",
      postalCode: "281121",
      addressCountry: "IN",
    },
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "Free Wi-Fi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Air Conditioning", value: true },
      { "@type": "LocationFeatureSpecification", name: "Free Private Parking", value: true },
      { "@type": "LocationFeatureSpecification", name: "24-hour Front Desk", value: true },
      { "@type": "LocationFeatureSpecification", name: "Room Service", value: true },
      { "@type": "LocationFeatureSpecification", name: "Family Rooms", value: true },
    ],
    hasMap:
      "https://www.google.com/maps/search/?api=1&query=Hotel+Om+Divine+Gopalgarh+Road+Vrindavan",
    image: "https://www.hotelomdivine.in/images/hero-prem-mandir.jpg",
    sameAs: ["https://www.instagram.com/omdivinehotel"],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Main />
    </>
  );
}
