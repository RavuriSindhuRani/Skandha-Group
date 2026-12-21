/**
 * Skandha Group - Technical SEO Configuration & Schema Generator
 * Contains verified business information, route metadata, and JSON-LD Structured Data
 */

export const BASE_URL = 'https://skandhagroups.co.in';
export const PRIMARY_DOMAIN = 'https://skandhagroups.co.in';

/**
 * Normalizes any canonical URL or path according to strict SEO standards:
 * 1. Primary domain https://skandhagroups.co.in
 * 2. Strictly HTTPS protocol
 * 3. Enforces trailing-slash on every route (e.g. /projects/, /blogs/slug/)
 * 4. Strips query parameters (?...) and hash fragments (#...)
 */
export function normalizeCanonicalUrl(urlOrPath) {
  if (!urlOrPath) return `${PRIMARY_DOMAIN}/`;
  try {
    const raw = String(urlOrPath).trim();
    // Resolve against PRIMARY_DOMAIN in case it's a relative path or partial URL
    const parsed = new URL(raw, PRIMARY_DOMAIN);
    let pathname = parsed.pathname || '/';
    // Collapse consecutive slashes
    pathname = pathname.replace(/\/+/g, '/');
    // Ensure trailing slash
    if (!pathname.endsWith('/')) {
      pathname = `${pathname}/`;
    }
    return `${PRIMARY_DOMAIN}${pathname}`;
  } catch (e) {
    let path = String(urlOrPath).replace(/^https?:\/\/[^\/]+/i, '').trim();
    if (!path.startsWith('/')) path = '/' + path;
    if (!path.endsWith('/')) path = path + '/';
    return `${PRIMARY_DOMAIN}${path.replace(/\/+/g, '/')}`;
  }
}

export const BUSINESS_INFO = {
  name: 'Skandha Groups',
  alternateName: [
    'skandhagroups',
    'SkandhaGroups',
    'skandhagroups.co.in',
    'Skandha Group',
    'Skandha Groups Kadthal'
  ],
  legalName: 'Skandha Group Real Estate Developer',
  url: BASE_URL,
  logo: `${BASE_URL}/assets/skandha_logo_official.png`,
  image: `${BASE_URL}/assets/hero_cover.webp`,
  telephone: '+919100031199',
  email: 'contact@skandhagroup.com',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '# 8-7-91/17/1, 4th Floor Bata Building, Beside Naveena Hospital, Main Road, Hastinapuram',
    addressLocality: 'Hyderabad',
    addressRegion: 'Telangana',
    postalCode: '500079',
    addressCountry: 'IN'
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 16.953069,
    longitude: 78.491842
  },
  areaServed: [
    'Kadthal',
    'Sri Sailam Highway',
    'Sagar Highway',
    'Telangana Future City',
    'Hyderabad'
  ],
  sameAs: [
    'https://www.facebook.com/share/1FMmY12zRG/',
    'https://www.instagram.com/_skandhagroups_/',
    'https://www.youtube.com/@SkandhaGroups-hyd'
  ],
  priceRange: '₹₹',
  currenciesAccepted: 'INR',
  paymentAccepted: 'Bank Transfer, Cheque'
};

export const PROJECT_INFO = {
  name: "Brundavanam by Skandha Group",
  projectName: 'Brundavanam',
  description: '10.50 Acre DTCP & TS RERA approved residential open villa plots in Kadthal along Sri Sailam Highway (NH-765) with 40ft and 33ft BT roads, near Telangana Future City.',
  dtcpNumber: 'TLP NO. 87/2024/H',
  reraNumber: 'PO2400009081',
  location: 'Kadthal, Sri Sailam Highway, Hyderabad, Telangana',
  unitsCount: 96,
  extentAcres: 10.50
};

// Route-Specific SEO Metadata Registry
export const PAGE_SEO = {
  home: {
    title: 'Skandha Groups (skandhagroups) | Open Plots in Kadthal & Near Future City',
    description: 'Official website of Skandha Groups (skandhagroups.co.in). Buy DTCP & TS RERA approved open plots in Kadthal, open plots near by Kadthal & open plots near Future City along Srisailam Highway. Kadthal open plots for sale with spot registration.',
    keywords: 'skandhagroups, skandhagroups.co.in, Skandha Groups, Skandha Group, open plots near by kadthal, open plots nearby kadthal, open plots in kadthal, kadthal open plots for sale, srisalay haighyway, srisailam highway, future city, open plots near future city, DTCP approved plots, Srisailam Highway open plots, Sagar Highway plots, residential villa plots Hyderabad, Brundavanam Kadthal, TS RERA approved plots',
    canonical: `${BASE_URL}/`,
    ogImage: `${BASE_URL}/assets/hero_cover.webp`,
    ogType: 'website',
    robots: 'index, follow'
  },
  kadthalPlots: {
    title: 'Open Plots in Kadthal | Kadthal Open Plots for Sale | Open Plots Near Future City | Skandha Groups',
    description: 'Buy DTCP & TS RERA approved open plots in Kadthal, open plots near by Kadthal & open plots near Future City on Srisailam Highway (TLP 87/2024/H | PO2400009081). Kadthal open plots for sale with 100% Vasthu and spot registration.',
    keywords: 'skandhagroups, skandhagroups.co.in, open plots near by kadthal, open plots nearby kadthal, open plots in kadthal, kadthal open plots for sale, future city, open plots near future city, srisalay haighyway, dtcp approved plots in kadthal, kadthal open plots, brundavanam kadthal, residential plots for sale in kadthal hyderabad, gated community villa plots kadthal maisigandi, plots near maisigandi temple kadthal, dtcp and ts rera approved plots kadthal, tlp no 87/2024/h, ts rera po2400009081, 100% vasthu compliant open plots kadthal, spot registration open plots, clear title land kadthal, Skandha Groups, Skandha Group',
    canonical: `${BASE_URL}/kadthal-plots/`,
    ogImage: `${BASE_URL}/assets/about_venture_entrance.webp`,
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Plots in Kadthal', item: `${BASE_URL}/kadthal-plots/` }
    ]
  },
  srisailamHighwayPlots: {
    title: 'Open Plots on Srisailam Highway | Plots Near Future City, Airport, RRR & Kadthal | Skandha Groups',
    description: 'Invest in DTCP approved open plots on Srisailam Highway (NH-765) near Bharat Future City, Shamshabad Airport (RGIA), ORR Exit 14, Tukkuguda, Kandukur, Mucherla Pharma City, RRR, Maisigandi Temple & Kadthal with Skandha Groups. Spot registration & high ROI.',
    keywords: 'skandhagroups, skandhagroups.co.in, srisalay haighyway, srisailam highway open plots, open plots in srisailam highway, open plots near srisailam highway, future city, open plots near future city, open plots near bharat future city, open plots near by kadthal, open plots near kadthal, open plots in kadthal, kadthal open plots for sale, plots near maisigandi temple, open plots near maheshwara maha pyramid, plots near shamshabad airport, open plots near rgia airport, plots near orr exit 14, villa plots near tukkuguda, plots near kandukur, open plots near maheshwaram, open plots near mucherla pharma city, plots near rrr hyderabad kadthal, open plots near regional ring road, open plots near amangal, srisailam highway real estate investment, dtcp approved plots srisailam highway, sresailam high way open plots, future city open plots srisailam highway, open plots near future city hyderabad, land for sale nh 765 hyderabad, Skandha Groups, Skandha Group',
    canonical: `${BASE_URL}/srisailam-highway-plots/`,
    ogImage: `${BASE_URL}/assets/project_hero_bg.webp`,
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Plots on Srisailam Highway', item: `${BASE_URL}/srisailam-highway-plots/` }
    ]
  },
  sagarHighwayPlots: {
    title: 'Plots on Sagar Highway Hyderabad | Open Plots | Skandha Groups',
    description: 'Explore DTCP approved open plots on Sagar Highway (NH-565) connecting Ibrahimpatnam, Yacharam & Kadthal by Skandha Groups. High returns near Telangana Future City.',
    keywords: 'skandhagroups, skandhagroups.co.in, sagar highway open plots, plots on sagar highway hyderabad, dtcp approved ventures sagar highway, kadthal sagar highway link road plots, open plots near sagar highway, residential plots ibrahimpatnam yacharam, Skandha Groups, Skandha Group',
    canonical: `${BASE_URL}/sagar-highway-plots/`,
    ogImage: `${BASE_URL}/assets/about_terrace_garden.webp`,
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Plots on Sagar Highway', item: `${BASE_URL}/sagar-highway-plots/` }
    ]
  },
  about: {
    title: 'About Skandha Groups | Trusted Real Estate Developer Hyderabad',
    description: 'Learn about Skandha Groups (skandhagroups.co.in) — 5+ years of trusted plotted development in Kadthal, Srisailam Highway & Future City corridor with 100% clear titles.',
    keywords: 'skandhagroups, skandhagroups.co.in, skandha groups, skandha group, skanda group, skandha group hyderabad, skandha groups kadthal, trusted real estate developer hyderabad, brundavanam skandha group, dtcp approved plots kadthal',
    canonical: `${BASE_URL}/about/`,
    ogImage: `${BASE_URL}/assets/about_venture_entrance.webp`,
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'About Us', item: `${BASE_URL}/about/` }
    ]
  },
  projects: {
    title: 'Brundavanam Kadthal | Kadthal Open Plots for Sale Near Future City | Skandha Groups',
    description: 'Brundavanam by Skandha Groups: 10.50 Acre DTCP (TLP NO. 87/2024/H) & TS RERA (PO2400009081) approved open plots in Kadthal, open plots near by Kadthal & open plots near Future City on Srisailam Highway.',
    keywords: 'skandhagroups, skandhagroups.co.in, open plots near by kadthal, open plots in kadthal, kadthal open plots for sale, future city, open plots near future city, srisalay haighyway, brundavanam kadthal, dtcp approved plots in kadthal, ts rera po2400009081, tlp no 87/2024/h, 100% vasthu compliant open plots kadthal, spot registration open plots, residential plots for sale in kadthal hyderabad, Skandha Groups, Skandha Group',
    canonical: `${BASE_URL}/projects/`,
    ogImage: `${BASE_URL}/assets/project_hero_bg.webp`,
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Projects', item: `${BASE_URL}/projects/` }
    ]
  },
  gallery: {
    title: 'Project Gallery | Brundavanam Kadthal | Skandha Groups',
    description: 'Browse photos and site development updates of Brundavanam open plots in Kadthal by Skandha Groups, including boulevard roads, parks, and entrance arch.',
    keywords: 'skandhagroups, brundavanam photos, kadthal open plots gallery, srisailam highway plots photos, dtcp approved venture photos, Skandha Groups',
    canonical: `${BASE_URL}/gallery/`,
    ogImage: `${BASE_URL}/assets/gallery_1.webp`,
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Gallery', item: `${BASE_URL}/gallery/` }
    ]
  },
  blogs: {
    title: 'Real Estate Blogs & Market Insights | Skandha Groups Kadthal',
    description: 'Expert research and investment analysis on Srisailam Highway, Sagar Highway, Kadthal open plots, Telangana Future City, and DTCP approvals by Skandha Groups.',
    keywords: 'skandhagroups, skandhagroups.co.in, sresailam high way, sagar highway, kadthal, future city, DTCP approved, Skandha groups, open plots in kadthal, residential villa plots, telangana future city plots, srisailam highway real estate, TS RERA approved open plots, brundavanam kadthal',
    canonical: `${BASE_URL}/blogs/`,
    ogImage: `${BASE_URL}/assets/brundavanam_boulevard.webp`,
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Blogs & Insights', item: `${BASE_URL}/blogs/` }
    ]
  },
  contact: {
    title: 'Contact Skandha Groups | Book Site Visit to Kadthal Plots',
    description: 'Contact Skandha Groups for site visits, plot bookings, and pricing for Brundavanam Kadthal on Srisailam Highway. Office in Hastinapuram, Hyderabad. Call +91 91000 31199.',
    keywords: 'skandhagroups, skandhagroups.co.in, skandha groups contact, book site visit kadthal, plots in kadthal contact, hastinapuram skandha group, srisailam highway plots contact',
    canonical: `${BASE_URL}/contact/`,
    ogImage: `${BASE_URL}/assets/hero_cover.webp`,
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Contact Us', item: `${BASE_URL}/contact/` }
    ]
  },
  plots: {
    title: 'Plot Availability & 2D/3D Master Plan | Kadthal Open Plots for Sale | Skandha Groups',
    description: 'Check live plot availability for open plots in Kadthal, open plots near by Kadthal & open plots near Future City on Srisailam Highway. 2D/3D master plan for Brundavanam DTCP & TS RERA approved plots.',
    keywords: 'skandhagroups, open plots near by kadthal, open plots in kadthal, kadthal open plots for sale, future city, open plots near future city, srisalay haighyway, plot availability kadthal, brundavanam plot dimensions, 2d 3d master plan kadthal, srisailam highway open plots, dtcp approved plots, Skandha Groups',
    canonical: `${BASE_URL}/plots/`,
    ogImage: `${BASE_URL}/assets/brundavanam_boulevard.webp`,
    ogType: 'website',
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Plot Availability', item: `${BASE_URL}/plots/` }
    ]
  },
  admin: {
    title: 'Admin Portal | Skandha Group',
    description: 'Private administrative portal for Skandha Group.',
    canonical: `${BASE_URL}/admin/`,
    ogImage: `${BASE_URL}/assets/skandha_logo_official.png`,
    ogType: 'website',
    robots: 'noindex, nofollow, noarchive'
  }
};

// ==========================================
// Schema.org Generators
// ==========================================

export function getOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['RealEstateAgent', 'Organization'],
    '@id': `${BASE_URL}/#organization`,
    name: BUSINESS_INFO.name,
    legalName: BUSINESS_INFO.legalName,
    alternateName: BUSINESS_INFO.alternateName,
    url: BUSINESS_INFO.url,
    logo: BUSINESS_INFO.logo,
    image: BUSINESS_INFO.image,
    description: 'Skandha Groups (skandhagroups) is Hyderabad trusted plotted developer offering premium DTCP approved open plots in Kadthal along Sri Sailam Highway and Sagar Highway near Telangana Future City.',
    telephone: BUSINESS_INFO.telephone,
    email: BUSINESS_INFO.email,
    address: BUSINESS_INFO.address,
    geo: BUSINESS_INFO.geo,
    areaServed: BUSINESS_INFO.areaServed,
    sameAs: BUSINESS_INFO.sameAs,
    priceRange: BUSINESS_INFO.priceRange
  };
}

export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${BASE_URL}/#website`,
    url: BASE_URL,
    name: BUSINESS_INFO.name,
    alternateName: BUSINESS_INFO.alternateName,
    description: 'Official website of Skandha Groups (skandhagroups) - Premium DTCP Approved Open Plots in Kadthal, Hyderabad',
    publisher: {
      '@id': `${BASE_URL}/#organization`
    },
    inLanguage: 'en-IN'
  };
}

export function getBreadcrumbSchema(items) {
  if (!items || items.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.item
    }))
  };
}

export function getProjectPlaceSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Place',
    '@id': `${BASE_URL}/projects/#brundavanam`,
    name: PROJECT_INFO.name,
    description: PROJECT_INFO.description,
    url: `${BASE_URL}/projects/`,
    image: `${BASE_URL}/assets/project_hero_bg.webp`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Kadthal',
      addressRegion: 'Telangana',
      addressCountry: 'IN'
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 16.953069,
      longitude: 78.491842
    },
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'DTCP Sanction Order',
        value: PROJECT_INFO.dtcpNumber
      },
      {
        '@type': 'PropertyValue',
        name: 'TS RERA Registration',
        value: PROJECT_INFO.reraNumber
      },
      {
        '@type': 'PropertyValue',
        name: 'Project Extent',
        value: '10.50 Acres'
      },
      {
        '@type': 'PropertyValue',
        name: 'Total Open Plots',
        value: '96 Plots'
      }
    ]
  };
}

export function getContactPageSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    '@id': `${BASE_URL}/contact/#webpage`,
    url: `${BASE_URL}/contact/`,
    name: 'Contact Skandha Group',
    description: 'Contact Skandha Group for plot booking inquiries, site visits, and project details in Kadthal.',
    mainEntity: {
      '@id': `${BASE_URL}/#organization`
    }
  };
}

export function getFaqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${BASE_URL}/#faq`,
    mainEntity: [
      {
        '@type': 'Question',
        name: 'Where are Skandha Group open plots located in Kadthal?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Skandha Group open plots are strategically located in Kadthal right on the Sri Sailam Highway (NH 765), with rapid connectivity to Sagar Highway and the upcoming 30,000-acre Telangana Future City.'
        }
      },
      {
        '@type': 'Question',
        name: 'Are the open plots in Kadthal DTCP approved?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Yes, all residential open plots in Kadthal offered by Skandha Group are 100% DTCP approved (Sanction TLP NO. 87/2024/H) and TS RERA registered (PO2400009081) with immediate spot registration and bank loan facility.'
        }
      },
      {
        '@type': 'Question',
        name: 'Why invest in open plots near Telangana Future City on Sri Sailam Highway?',
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'Kadthal on Sri Sailam Highway is directly connected to the prestigious Telangana Future City (Fourth City), the Regional Ring Road (RRR), and Sagar Highway, delivering highest investment appreciation and rapid infrastructure growth.'
        }
      }
    ]
  };
}
