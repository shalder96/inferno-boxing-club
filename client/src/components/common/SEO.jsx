import { Helmet } from "react-helmet-async";

import { siteConfig } from "../../config/siteConfig";

const SITE_URL = "https://www.infernoboxingclub.com";

const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;

export default function SEO({
  title,
  description,
  path = "/",
  image = DEFAULT_IMAGE,
  noIndex = false,
}) {
  const siteUrl = siteConfig.siteUrl?.replace(/\/$/, "");
  const canonicalUrl = siteUrl ? `${siteUrl}${path}` : undefined;

  const fullTitle = title
    ? `${title} | ${siteConfig.businessName}`
    : `${siteConfig.businessName} | ${siteConfig.tagline}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>

      <meta name="description" content={description} />

      <meta
        name="robots"
        content={noIndex ? "noindex,nofollow" : "index,follow"}
      />

      <link rel="canonical" href={canonicalUrl} />

      {/* Open Graph */}

      <meta property="og:type" content="website" />

      <meta property="og:title" content={fullTitle} />

      <meta property="og:description" content={description} />

      <meta property="og:url" content={canonicalUrl} />

      <meta property="og:image" content={image} />

      <meta property="og:site_name" content={siteConfig.businessName} />

      {/* Twitter */}

      <meta name="twitter:card" content="summary_large_image" />

      <meta name="twitter:title" content={fullTitle} />

      <meta name="twitter:description" content={description} />

      <meta name="twitter:image" content={image} />
    </Helmet>
  );
}
