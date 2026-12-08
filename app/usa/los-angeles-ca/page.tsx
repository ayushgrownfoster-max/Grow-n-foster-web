import type { Metadata } from "next";
import LosAngelesLocationPageClient from "@/components/LosAngelesLocationPageClient";

export const metadata: Metadata = {
  title: "Digital Marketing Services in Los Angeles | Grow n Foster",
  description:
    "Partner with Grow n Foster for digital marketing services in Los Angeles. Data-driven strategy, transparent reporting & proven ROI. Book your free audit.",
  keywords: [
    "Digital Marketing Agency Los Angeles",
    "best digital marketing services",
    "digital marketing services company",
    "digital marketing services agency near me",
    "affordable digital marketing services",
    "digital marketing services Los Angeles",
    "digital marketing services cost",
    "digital marketing services pricing",
    "how to choose a digital marketing service",
    "digital marketing services case studies",
    "digital marketing services results",
    "top rated digital marketing services Los Angeles",
  ],
  alternates: {
    canonical: "https://www.grownfoster.com/usa/los-angeles-ca",
  },
  openGraph: {
    title: "Digital Marketing Services in Los Angeles | Grow n Foster",
    description:
      "Partner with Grow n Foster for digital marketing services in Los Angeles. Data-driven strategy, transparent reporting & proven ROI. Book your free audit.",
    url: "https://www.grownfoster.com/usa/los-angeles-ca",
    type: "website",
    siteName: "Grow n Foster",
    images: [
      {
        url: "https://www.grownfoster.com/los-angeles-hero.jpg",
        width: 1200,
        height: 675,
        alt: "Digital Marketing Services in Los Angeles | Grow n Foster",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Services in Los Angeles | Grow n Foster",
    description:
      "Partner with Grow n Foster for digital marketing services in Los Angeles. Data-driven strategy, transparent reporting & proven ROI. Book your free audit.",
    images: ["https://www.grownfoster.com/los-angeles-hero.jpg"],
  },
};

const schemaMarkupData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://www.grownfoster.com/usa/los-angeles-ca/#localbusiness",
      "name": "Grow n Foster — Digital Marketing Agency Los Angeles",
      "url": "https://www.grownfoster.com/usa/los-angeles-ca",
      "image": "https://www.grownfoster.com/los-angeles-hero.jpg",
      "description":
        "Grow 'n' Foster is a digital marketing agency serving Los Angeles businesses with SEO, PPC & paid social management, LinkedIn B2B outreach, content marketing, Next.js web development, and email lifecycle automation.",
      "email": "info@grownfoster.com",
      "telephone": "+91-92026-68977",
      "priceRange": "$$",
      "areaServed": [
        { "@type": "City", "name": "Los Angeles", "containedInPlace": { "@type": "State", "name": "California" } },
        { "@type": "Place", "name": "Downtown LA, California" },
        { "@type": "Place", "name": "Santa Monica, California" },
        { "@type": "Place", "name": "Venice, California" },
        { "@type": "Place", "name": "Culver City, California" },
        { "@type": "Place", "name": "Playa Vista, California" },
        { "@type": "Place", "name": "El Segundo, California" },
        { "@type": "Place", "name": "Hollywood, California" },
        { "@type": "Place", "name": "West Hollywood, California" },
        { "@type": "Place", "name": "Beverly Hills, California" },
        { "@type": "Place", "name": "Burbank, California" },
        { "@type": "Place", "name": "Glendale, California" },
        { "@type": "Place", "name": "Pasadena, California" },
        { "@type": "Place", "name": "Long Beach, California" },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.grownfoster.com/#website",
      "url": "https://www.grownfoster.com/",
      "name": "Grow n Foster",
    },
    {
      "@type": "WebPage",
      "@id": "https://www.grownfoster.com/usa/los-angeles-ca/#webpage",
      "url": "https://www.grownfoster.com/usa/los-angeles-ca",
      "name": "Digital Marketing Services in Los Angeles | Grow n Foster",
      "description":
        "Partner with Grow n Foster for digital marketing services in Los Angeles. Data-driven strategy, transparent reporting & proven ROI. Book your free audit.",
      "isPartOf": { "@id": "https://www.grownfoster.com/#website" },
      "about": { "@id": "https://www.grownfoster.com/usa/los-angeles-ca/#service" },
      "breadcrumb": {
        "@id": "https://www.grownfoster.com/usa/los-angeles-ca/#breadcrumb",
      },
      "inLanguage": "en-US",
    },
    {
      "@type": "Service",
      "@id": "https://www.grownfoster.com/usa/los-angeles-ca/#service",
      "name": "Digital Marketing Services in Los Angeles",
      "serviceType": "Digital Marketing",
      "description":
        "Integrated digital marketing services in Los Angeles including SEO, Google & Meta PPC management, LinkedIn outreach & B2B lead generation, content marketing, Next.js web design & development, and email automation.",
      "provider": { "@id": "https://www.grownfoster.com/usa/los-angeles-ca/#localbusiness" },
      "areaServed": {
        "@type": "AdministrativeArea",
        "name": "Los Angeles County, California",
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Los Angeles Digital Marketing Services",
        "itemListElement": [
          {
            "@type": "Offer",
            "itemOffered": { "@type": "Service", "name": "SEO Services in Los Angeles" },
          },
          {
            "@type": "Offer",
            "itemOffered": { "@type": "Service", "name": "PPC & Paid Social Management (Google, Meta & LinkedIn)" },
          },
          {
            "@type": "Offer",
            "itemOffered": { "@type": "Service", "name": "LinkedIn Outreach & B2B Lead Generation" },
          },
          {
            "@type": "Offer",
            "itemOffered": { "@type": "Service", "name": "Content Marketing & SEO Copywriting" },
          },
          {
            "@type": "Offer",
            "itemOffered": { "@type": "Service", "name": "Web Design & Development" },
          },
          {
            "@type": "Offer",
            "itemOffered": { "@type": "Service", "name": "Email Marketing & Lifecycle Automation" },
          },
        ],
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.grownfoster.com/usa/los-angeles-ca/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.grownfoster.com/",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "USA",
          "item": "https://www.grownfoster.com/locations/usa",
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Los Angeles, CA",
          "item": "https://www.grownfoster.com/usa/los-angeles-ca",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.grownfoster.com/usa/los-angeles-ca/#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How much does digital marketing services cost in Los Angeles?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Most Los Angeles businesses spend between $1,500 and $10,000 per month on digital marketing, depending on the channels and competitiveness of their industry. SEO retainers often start around $1,500, paid media management around $1,000 plus ad spend, and web projects from $5,000. Grow 'n' Foster offers flexible monthly retainers and custom packages scoped around your target ROI.",
          },
        },
        {
          "@type": "Question",
          "name": "How long does it take to see results from digital marketing services?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Paid ads and LinkedIn outreach can generate leads within the first 2 to 4 weeks. SEO improvements typically lift impressions in 4 to 6 weeks, with meaningful ranking and lead growth between months 3 and 6. We often combine channels so you have pipeline now while SEO compounds.",
          },
        },
        {
          "@type": "Question",
          "name": "What makes Grow n Foster different from other digital marketing services providers in Los Angeles?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "We act as an embedded growth partner rather than a siloed vendor. Web development, SEO, content, paid media and B2B outreach sit under one roof, so there is no handoff friction. You get senior specialists, a live reporting dashboard and a focus on qualified pipeline and revenue.",
          },
        },
        {
          "@type": "Question",
          "name": "Do you offer digital marketing services near me in Los Angeles?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We serve businesses across Los Angeles County and work with clients remotely, so you get the same service whether you are in Santa Monica, Downtown LA, Burbank or Pasadena. We also build local SEO and Google Business Profile strategies for neighborhood-level visibility.",
          },
        },
        {
          "@type": "Question",
          "name": "Do you work with local LA businesses and national companies?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Both. We run hyper-local SEO and Google Business Profile strategies for businesses serving LA neighborhoods, and national B2B and SaaS growth campaigns for companies headquartered in Southern California.",
          },
        },
        {
          "@type": "Question",
          "name": "Which digital marketing service should I start with?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "It depends on your goal. If you need leads quickly, start with paid ads or LinkedIn outreach. If you want lasting, lower-cost growth, start with SEO and content. Your free audit will recommend the best starting point for your budget and stage.",
          },
        },
      ],
    },
  ],
};

export default function LosAngelesDigitalMarketingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkupData) }}
      />
      <LosAngelesLocationPageClient />
    </>
  );
}
