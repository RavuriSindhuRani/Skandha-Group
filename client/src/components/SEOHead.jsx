import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { normalizeCanonicalUrl } from '../utils/seoData';

/**
 * Route aliases and legacy redirects to ensure canonical URLs
 * strictly match the final redirected URL with trailing slashes.
 */
const ROUTE_CANONICAL_REDIRECTS = {
  '/project': '/projects/',
  '/brundavanam': '/projects/',
  '/blog': '/blogs/',
  '/kadthal-open-plots': '/kadthal-plots/',
  '/srisailam-highway-ventures': '/srisailam-highway-plots/',
  '/sagar-highway-projects': '/sagar-highway-plots/',
  '/blogs/sagar-highway-open-plots-growth': '/blogs/srisailam-highway-real-estate-investment/',
  '/blogs/dtcp-approved-plots-telangana-guide': '/blogs/kadthal-residential-open-plots-guide/',
  '/blogs/skandha-group-brundavanam-real-estate-vision': '/blogs/kadthal-residential-open-plots-guide/'
};

/**
 * SEOHead - Reusable Client-Side Technical SEO Manager
 * Dynamically updates document.title, canonical link, meta tags, and JSON-LD schemas on client navigation.
 * Strictly guarantees:
 * 1. Trailing slash on all canonical URLs.
 * 2. Primary HTTPS domain https://skandhagroups.co.in.
 * 3. Canonical matches final redirected URL.
 * 4. Zero duplicate canonical tags.
 */
export default function SEOHead({
  title,
  description,
  keywords,
  canonical,
  ogImage = 'https://skandhagroups.co.in/assets/hero_cover.webp',
  ogType = 'website',
  robots = 'index, follow',
  schema = null
}) {
  const location = useLocation();

  useEffect(() => {
    // 1. Update Title
    if (title) {
      document.title = title;
    }

    // Helper: update or create meta tag by attribute selector
    const setMeta = (attr, attrValue, content) => {
      if (!content) return;
      let el = document.querySelector(`meta[${attr}="${attrValue}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, attrValue);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    // 2. Standard Meta Tags
    setMeta('name', 'description', description);
    if (keywords) {
      setMeta('name', 'keywords', keywords);
    }
    setMeta('name', 'robots', robots);

    // 3. Strict Canonical URL Handling (Trailing Slash + HTTPS + No Duplicates)
    const cleanPath = (location.pathname || '/').replace(/\/+$/, '') || '/';
    const redirectedPath = ROUTE_CANONICAL_REDIRECTS[cleanPath];
    const targetCanonical = normalizeCanonicalUrl(canonical || redirectedPath || location.pathname);

    // Avoid duplicate canonical tags: retain exactly one, remove any extras
    const canonicalTags = document.querySelectorAll('link[rel="canonical"]');
    let canonicalLink = null;
    if (canonicalTags.length > 0) {
      canonicalLink = canonicalTags[0];
      for (let i = 1; i < canonicalTags.length; i++) {
        canonicalTags[i].remove();
      }
    } else {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', targetCanonical);

    // 4. Open Graph Meta Tags
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', targetCanonical);
    setMeta('property', 'og:image', ogImage);
    setMeta('property', 'og:type', ogType);
    setMeta('property', 'og:site_name', 'Skandha Groups (skandhagroups)');
    setMeta('property', 'og:locale', 'en_IN');

    // 5. Twitter Card Meta Tags
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', ogImage);
    setMeta('name', 'twitter:url', targetCanonical);

    // 6. JSON-LD Structured Data Schema Injection
    const SCRIPT_ID = 'skandha-schema-jsonld';
    let scriptTag = document.getElementById(SCRIPT_ID);

    if (schema) {
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.id = SCRIPT_ID;
        scriptTag.type = 'application/ld+json';
        document.head.appendChild(scriptTag);
      }

      const schemaData = Array.isArray(schema)
        ? { '@context': 'https://schema.org', '@graph': schema.filter(Boolean) }
        : schema;

      scriptTag.textContent = JSON.stringify(schemaData);
    } else if (scriptTag && robots.includes('noindex')) {
      // Remove public schema on admin/protected routes
      scriptTag.remove();
    }
  }, [title, description, keywords, canonical, ogImage, ogType, robots, schema, location.pathname]);

  return null;
}
