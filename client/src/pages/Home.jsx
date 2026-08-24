import { Helmet } from "react-helmet-async";

import Hero from "../components/home/Hero";
import TrustStrip from "../components/home/TrustStrip";
import WhyInferno from "../components/home/WhyInferno";
import Programs from "../components/home/Programs";
import SessionSection from "../components/home/SessionSection";
import CoachesPreview from "../components/home/CoachesPreview";
import GalleryPreview from "../components/home/GalleryPreview";
import Testimonials from "../components/home/Testimonials";
import Location from "../components/home/Location";
import FAQPreview from "../components/home/FAQPreview";
import FinalCta from "../components/home/FinalCta";

import { siteConfig } from "../config/siteConfig";
import SEO from "../components/common/Seo";

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SportsActivityLocation",

    "@id": "https://www.infernoboxingclub.in/#boxing-club",

    name: siteConfig.businessName,

    alternateName: "Inferno Boxing Club Hoodi Whitefield",

    description:
      "Inferno Boxing Club is a boxing gym in Hoodi, Whitefield, Bengaluru offering boxing training for beginners, intermediate and advanced learners.",

    url: "https://www.infernoboxingclub.in/",

    telephone: siteConfig.phoneDisplay,

    image: ["https://www.infernoboxingclub.in/images/hero-group-ring.webp"],

    address: {
      "@type": "PostalAddress",

      streetAddress:
        "3rd Floor, 10/1 B, ITPL Main Rd, Above The Detailing Mafia, next to Sundaram Motors",

      addressLocality: "Hoodi, Whitefield",

      addressRegion: "Karnataka",

      postalCode: "560048",

      addressCountry: "IN",
    },

    areaServed: [
      {
        "@type": "Place",
        name: "Hoodi",
      },
      {
        "@type": "Place",
        name: "Whitefield",
      },
      {
        "@type": "Place",
        name: "ITPL",
      },
      {
        "@type": "Place",
        name: "Kundalahalli",
      },
      {
        "@type": "Place",
        name: "Brookefield",
      },
      {
        "@type": "Place",
        name: "Mahadevapura",
      },
    ],

    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: siteConfig.rating.value,
      reviewCount: siteConfig.rating.count,
      bestRating: "5",
      worstRating: "1",
    },

    openingHoursSpecification: siteConfig.hours.flatMap(({ day, slots }) => {
      return slots.map((slot) => {
        const [open, close] = slot.replace(/\s/g, "").split("–");

        const normalizeTime = (time) => {
          const match = time.match(/^(\d+):(\d+)(AM|PM)$/i);

          if (!match) return time;

          let hour = Number(match[1]);
          const minute = match[2];
          const period = match[3].toUpperCase();

          if (period === "PM" && hour !== 12) {
            hour += 12;
          }

          if (period === "AM" && hour === 12) {
            hour = 0;
          }

          return `${String(hour).padStart(2, "0")}:${minute}`;
        };

        return {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: day,
          opens: normalizeTime(open),
          closes: normalizeTime(close),
        };
      });
    }),
  };

  return (
    <>
      <SEO
        title="Boxing Classes in Whitefield, Bengaluru"
        description="Inferno Boxing Club offers boxing training in Hoodi, Whitefield, Bengaluru for beginners and experienced boxers."
        path="/"
      />
      <Helmet>
        <title>
          Inferno Boxing Club | Boxing Classes in Whitefield & Hoodi, Bengaluru
        </title>

        <meta
          name="description"
          content="Train at Inferno Boxing Club in Hoodi, Whitefield, Bengaluru. Boxing classes for beginners, intermediate and advanced learners, with morning and evening sessions throughout the week."
        />

        <meta
          name="keywords"
          content="boxing classes Whitefield, boxing gym Whitefield, boxing classes Hoodi, boxing gym Hoodi, boxing classes near ITPL, boxing training Bangalore, boxing gym Bangalore, boxing classes near me, Inferno Boxing Club"
        />

        <link rel="canonical" href="https://www.infernoboxingclub.in/" />

        <meta
          property="og:title"
          content="Inferno Boxing Club | Boxing Classes in Whitefield"
        />

        <meta
          property="og:description"
          content="Boxing training for beginners, intermediate and advanced learners in Hoodi, Whitefield, Bengaluru."
        />

        <meta property="og:type" content="website" />

        <meta property="og:url" content="https://www.infernoboxingclub.in/" />

        <meta
          property="og:image"
          content="https://www.infernoboxingclub.in/images/hero-group-ring.webp"
        />

        <meta property="og:locale" content="en_IN" />

        <meta name="twitter:card" content="summary_large_image" />

        <meta name="twitter:title" content="Inferno Boxing Club | Whitefield" />

        <meta
          name="twitter:description"
          content="Boxing classes and training in Hoodi, Whitefield, Bengaluru."
        />

        <meta
          name="twitter:image"
          content="https://www.infernoboxingclub.in/images/hero-group-ring.webp"
        />

        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      {/* =========================================================
          01 — HERO
      ========================================================= */}

      <Hero />

      {/* =========================================================
          02 — TRUST
      ========================================================= */}

      <TrustStrip />

      {/* =========================================================
          03 — ABOUT / WHY INFERNO
      ========================================================= */}

      <WhyInferno />

      {/* =========================================================
          04 — PROGRAMS
      ========================================================= */}

      <Programs />

      {/* =========================================================
          05 - SESSION SECTION
      ========================================================= */}

      <SessionSection />

      {/* =========================================================
          06 — COACHING TEAM
      ========================================================= */}

      <CoachesPreview />

      {/* =========================================================
          08 — GALLERY
      ========================================================= */}

      <GalleryPreview />

      {/* =========================================================
          07 — REVIEWS
      ========================================================= */}

      <Testimonials />

      {/* =========================================================
          09 — LOCATION
      ========================================================= */}

      <Location />

      {/* =========================================================
          10 — FAQ
      ========================================================= */}

      <FAQPreview />

      {/* =========================================================
          11 — FINAL CONVERSION CTA
      ========================================================= */}

      <FinalCta />
    </>
  );
}
