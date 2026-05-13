export function StructuredData() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "TransportCompany",
    name: "SVR TRANSPORT",
    alternateName: "SVR Transport Tamil Nadu",
    description:
      "SVR TRANSPORT is Tamil Nadu's trusted transport and logistics company providing 14ft, 17ft, 20ft, 22ft open and container trucks for full load, part load, and express delivery services across India.",
    url: "https://v0-svr-transport-com.vercel.app",
    telephone: "+919384756299",
    email: "svrtansport@gmail.com",
    address: {
      "@type": "PostalAddress",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "11.0168",
      longitude: "77.0245",
    },
    areaServed: [
      {
        "@type": "State",
        name: "Tamil Nadu",
      },
      {
        "@type": "State",
        name: "Karnataka",
      },
      {
        "@type": "Country",
        name: "India",
      },
    ],
    serviceType: [
      "Full Load Transport",
      "Part Load Service",
      "14ft Open Truck",
      "14ft Container Truck",
      "17ft Open Truck",
      "17ft Container Truck",
      "20ft Open Truck",
      "20ft Container Truck",
      "22ft Open Truck",
      "22ft Container Truck",
      "Industrial Goods Transport",
      "Express Delivery",
      "Fleet Management",
    ],
    priceRange: "$$",
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "00:00",
      closes: "23:59",
    },
    sameAs: [],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Transport Services",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Full Load Transport",
            description: "Complete truck booking for full load shipments across India",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Part Load Service",
            description: "Share truck space for smaller shipments at affordable rates",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Express Delivery",
            description: "Fast and urgent delivery services across Tamil Nadu and India",
          },
        },
      ],
    },
  }

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "SVR TRANSPORT",
    url: "https://v0-svr-transport-com.vercel.app",
    logo: "https://v0-svr-transport-com.vercel.app/logo.png",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+919384756299",
      contactType: "customer service",
      availableLanguage: ["English", "Tamil", "Hindi"],
      areaServed: "IN",
    },
  }

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "SVR TRANSPORT",
    alternateName: "SVR Transport",
    url: "https://v0-svr-transport-com.vercel.app",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://v0-svr-transport-com.vercel.app/?search={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://v0-svr-transport-com.vercel.app",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Services",
        item: "https://v0-svr-transport-com.vercel.app/#services",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Upload Load",
        item: "https://v0-svr-transport-com.vercel.app/#booking",
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Contact",
        item: "https://v0-svr-transport-com.vercel.app/#contact",
      },
    ],
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
    </>
  )
}
