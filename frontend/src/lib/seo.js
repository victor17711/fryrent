import { useEffect } from "react";

const SITE_URL = "https://fryrent.md";
const SITE_NAME = "FRYRENT";
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;
const SEO_TAG = "data-seo-managed";

/** Internal: upsert a meta tag and tag it so we can update or strip it cleanly. */
function setMeta({ name, property, content }) {
  if (content === undefined || content === null || content === "") return;
  let selector;
  if (name) selector = `meta[name="${name}"]`;
  else if (property) selector = `meta[property="${property}"]`;
  else return;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("meta");
    if (name) el.setAttribute("name", name);
    if (property) el.setAttribute("property", property);
    el.setAttribute(SEO_TAG, "1");
    document.head.appendChild(el);
  }
  el.setAttribute("content", String(content));
}

function setLink({ rel, href, hreflang }) {
  if (!href) return;
  const selectorParts = [`link[rel="${rel}"]`];
  if (hreflang) selectorParts.push(`[hreflang="${hreflang}"]`);
  const selector = selectorParts.join("");
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    if (hreflang) el.setAttribute("hreflang", hreflang);
    el.setAttribute(SEO_TAG, "1");
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function setJSONLD(id, data) {
  if (!data) return;
  let el = document.getElementById(id);
  if (!el) {
    el = document.createElement("script");
    el.id = id;
    el.type = "application/ld+json";
    el.setAttribute(SEO_TAG, "1");
    document.head.appendChild(el);
  }
  el.textContent = JSON.stringify(Array.isArray(data) ? data : [data]);
}

function removeManaged(prefix = "seo-jsonld-") {
  document
    .querySelectorAll(`script[type="application/ld+json"][id^="${prefix}"][${SEO_TAG}]`)
    .forEach((n) => n.remove());
}

/**
 * Hook that sets head meta tags for the current page.
 *
 * @param {object} cfg
 * @param {string} cfg.title           - Page title (without site suffix)
 * @param {string} cfg.description     - Meta description (max ~160 chars)
 * @param {string} [cfg.keywords]      - Optional keyword list
 * @param {string} [cfg.path]          - Current path (used for canonical & OG url)
 * @param {string} [cfg.image]         - OG/Twitter image full URL
 * @param {string} [cfg.lang]          - "ro" or "en"
 * @param {("website"|"article"|"product"|"profile")} [cfg.ogType]
 * @param {boolean} [cfg.noindex]      - Set robots noindex,nofollow
 * @param {object|Array<object>} [cfg.jsonLd] - One or more JSON-LD schemas
 */
export function useSEO({
  title,
  description,
  keywords,
  path,
  image = DEFAULT_OG_IMAGE,
  lang = "ro",
  ogType = "website",
  noindex = false,
  jsonLd,
} = {}) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${SITE_NAME}`
      : `${SITE_NAME} — Chirie auto în Moldova`;
    document.title = fullTitle;

    // <html lang>
    if (document.documentElement.getAttribute("lang") !== lang) {
      document.documentElement.setAttribute("lang", lang);
    }

    const currentPath =
      path || (typeof window !== "undefined" ? window.location.pathname + window.location.search : "/");
    const canonical = `${SITE_URL}${currentPath.startsWith("/") ? "" : "/"}${currentPath}`;

    setMeta({ name: "description", content: description });
    setMeta({ name: "keywords", content: keywords });
    setMeta({
      name: "robots",
      content: noindex
        ? "noindex, nofollow"
        : "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
    });

    setLink({ rel: "canonical", href: canonical });

    // Open Graph
    setMeta({ property: "og:type", content: ogType });
    setMeta({ property: "og:url", content: canonical });
    setMeta({ property: "og:title", content: title || SITE_NAME });
    setMeta({ property: "og:description", content: description });
    setMeta({ property: "og:image", content: image });
    setMeta({ property: "og:site_name", content: SITE_NAME });
    setMeta({ property: "og:locale", content: lang === "en" ? "en_US" : "ro_RO" });

    // Twitter
    setMeta({ name: "twitter:card", content: "summary_large_image" });
    setMeta({ name: "twitter:title", content: title || SITE_NAME });
    setMeta({ name: "twitter:description", content: description });
    setMeta({ name: "twitter:image", content: image });

    // hreflang
    setLink({ rel: "alternate", href: canonical, hreflang: lang === "en" ? "en" : "ro-MD" });
    setLink({ rel: "alternate", href: canonical, hreflang: "x-default" });

    // JSON-LD: remove previously managed nodes then add fresh
    removeManaged("seo-jsonld-");
    if (jsonLd) {
      const arr = Array.isArray(jsonLd) ? jsonLd : [jsonLd];
      arr.forEach((node, i) => setJSONLD(`seo-jsonld-${i}`, node));
    }
  }, [title, description, keywords, path, image, lang, ogType, noindex, JSON.stringify(jsonLd)]);
}

/* ------------------------- Builders for JSON-LD ------------------------- */

export function breadcrumbLd(items) {
  // items: [{name, url}, ...]
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.url.startsWith("http") ? it.url : `${SITE_URL}${it.url}`,
    })),
  };
}

export function carProductLd({
  name,
  description,
  image,
  brand,
  model,
  year,
  pricePerDay,
  url,
  ratingValue,
  reviewCount,
}) {
  const out = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    image: Array.isArray(image) ? image : [image].filter(Boolean),
    brand: { "@type": "Brand", name: brand },
    model,
    productionDate: year ? String(year) : undefined,
    category: "Car rental",
    url: url?.startsWith("http") ? url : `${SITE_URL}${url || "/"}`,
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      price: pricePerDay,
      availability: "https://schema.org/InStock",
      url: url?.startsWith("http") ? url : `${SITE_URL}${url || "/"}`,
      priceValidUntil: new Date(new Date().getFullYear() + 1, 11, 31)
        .toISOString()
        .slice(0, 10),
    },
  };
  if (ratingValue && reviewCount) {
    out.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: Number(ratingValue),
      reviewCount: Number(reviewCount),
    };
  }
  return out;
}

export function vehicleLd({
  name,
  description,
  image,
  brand,
  model,
  year,
  fuelType,
  vehicleTransmission,
  seatingCapacity,
  bodyType,
  url,
  pricePerDay,
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Vehicle",
    name,
    description,
    image: Array.isArray(image) ? image : [image].filter(Boolean),
    brand: { "@type": "Brand", name: brand },
    model,
    vehicleModelDate: year ? String(year) : undefined,
    fuelType,
    vehicleTransmission,
    seatingCapacity,
    bodyType,
    url: url?.startsWith("http") ? url : `${SITE_URL}${url || "/"}`,
    offers: {
      "@type": "Offer",
      priceCurrency: "EUR",
      price: pricePerDay,
      availability: "https://schema.org/InStock",
    },
  };
}

export function localBusinessLd({
  name,
  description,
  image,
  url,
  phone,
  email,
  city,
  address,
  ratingValue,
  reviewCount,
}) {
  const out = {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    name,
    description,
    image,
    url: url?.startsWith("http") ? url : `${SITE_URL}${url || "/"}`,
    telephone: phone,
    email,
    address: {
      "@type": "PostalAddress",
      streetAddress: address,
      addressLocality: city,
      addressCountry: "MD",
    },
    areaServed: "MD",
  };
  if (ratingValue && reviewCount) {
    out.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: Number(ratingValue),
      reviewCount: Number(reviewCount),
    };
  }
  return out;
}

export function itemListLd(items) {
  // items: [{name, url}]
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: it.url.startsWith("http") ? it.url : `${SITE_URL}${it.url}`,
      name: it.name,
    })),
  };
}

export function faqLd(qa) {
  // qa: [{q, a}]
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: qa.map((x) => ({
      "@type": "Question",
      name: x.q,
      acceptedAnswer: { "@type": "Answer", text: x.a },
    })),
  };
}

export { SITE_URL, SITE_NAME };
