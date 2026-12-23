import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const BASE_URL = 'https://skandhagroups.co.in';

const SPA_ROUTES = [
  'kadthal-plots',
  'srisailam-highway-plots',
  'sagar-highway-plots',
  'open-plots-in-kadthal',
  'open-plots-near-future-city',
  'plots-on-srisailam-highway',
  'dtcp-approved-plots-hyderabad',
  'brundavanam-kadthal',
  'plots',
  'project',
  'projects',
  'gallery',
  'about',
  'contact',
  'blogs',
  'blogs/plots-near-regional-ring-road-kadthal',
  'blogs/dtcp-approved-plots-in-kadthal',
  'blogs/future-city-open-plots',
  'blogs/open-plots-near-future-city',
  'blogs/kadthal-open-plots-for-sale',
  'blogs/telangana-future-city-plots',
  'blogs/srisailam-highway-open-plots',
  'blogs/open-plots-in-kadthal',
  'admin',
  'admin/login',
  'admin/plots',
  'admin/bookings',
  'admin/leads',
  'admin/analytics',
  'admin/settings',
  'admin/gallery',
  'admin/audit'
];

const STATIC_SEO_CONFIG = {
  'kadthal-plots': {
    title: 'Open Plots in Kadthal | Kadthal Open Plots for Sale | Open Plots Near Future City | Skandha Groups',
    description: 'Buy DTCP & TS RERA approved open plots in Kadthal, open plots near by Kadthal & open plots near Future City on Srisailam Highway (TLP 87/2024/H | PO2400009081). Kadthal open plots for sale with 100% Vasthu and spot registration.',
    keywords: 'skandhagroups, skandhagroups.co.in, open plots near by kadthal, open plots nearby kadthal, open plots in kadthal, kadthal open plots for sale, future city, open plots near future city, srisalay haighyway, dtcp approved plots in kadthal, kadthal open plots, brundavanam kadthal, residential plots for sale in kadthal hyderabad, gated community villa plots kadthal maisigandi, plots near maisigandi temple kadthal, dtcp and ts rera approved plots kadthal, tlp no 87/2024/h, ts rera po2400009081, 100% vasthu compliant open plots kadthal, spot registration open plots, clear title land kadthal, Skandha Groups, Skandha Group',
    canonical: `${BASE_URL}/kadthal-plots/`,
    ogImage: `${BASE_URL}/assets/about_venture_entrance.webp`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Plots in Kadthal', item: `${BASE_URL}/kadthal-plots/` }
    ]
  },
  'srisailam-highway-plots': {
    title: 'Open Plots on Srisailam Highway | Plots Near Future City, Airport, RRR & Kadthal | Skandha Groups',
    description: 'Invest in DTCP approved open plots on Srisailam Highway (NH-765) near Bharat Future City, Shamshabad Airport (RGIA), ORR Exit 14, Tukkuguda, Kandukur, Mucherla Pharma City, RRR, Maisigandi Temple & Kadthal with Skandha Groups. Spot registration & high ROI.',
    keywords: 'skandhagroups, skandhagroups.co.in, srisalay haighyway, srisailam highway open plots, open plots in srisailam highway, open plots near srisailam highway, future city, open plots near future city, open plots near bharat future city, open plots near by kadthal, open plots near kadthal, open plots in kadthal, kadthal open plots for sale, plots near maisigandi temple, open plots near maheshwara maha pyramid, plots near shamshabad airport, open plots near rgia airport, plots near orr exit 14, villa plots near tukkuguda, plots near kandukur, open plots near maheshwaram, open plots near mucherla pharma city, plots near rrr hyderabad kadthal, open plots near regional ring road, open plots near amangal, srisailam highway real estate investment, dtcp approved plots srisailam highway, sresailam high way open plots, future city open plots srisailam highway, open plots near future city hyderabad, land for sale nh 765 hyderabad, Skandha Groups, Skandha Group',
    canonical: `${BASE_URL}/srisailam-highway-plots/`,
    ogImage: `${BASE_URL}/assets/project_hero_bg.webp`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Plots on Srisailam Highway', item: `${BASE_URL}/srisailam-highway-plots/` }
    ]
  },
  'sagar-highway-plots': {
    title: 'Plots on Sagar Highway Hyderabad | Open Plots | Skandha Groups',
    description: 'Explore DTCP approved open plots on Sagar Highway (NH-565) connecting Ibrahimpatnam, Yacharam & Kadthal by Skandha Groups. High returns near Telangana Future City.',
    keywords: 'skandhagroups, skandhagroups.co.in, sagar highway open plots, plots on sagar highway hyderabad, dtcp approved ventures sagar highway, kadthal sagar highway link road plots, open plots near sagar highway, residential plots ibrahimpatnam yacharam, Skandha Groups, Skandha Group',
    canonical: `${BASE_URL}/sagar-highway-plots/`,
    ogImage: `${BASE_URL}/assets/about_terrace_garden.webp`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Plots on Sagar Highway', item: `${BASE_URL}/sagar-highway-plots/` }
    ]
  },
  'open-plots-in-kadthal': {
    title: 'Open Plots in Kadthal | Kadthal Open Plots for Sale | Skandha Groups',
    description: 'Buy DTCP & TS RERA approved open plots in Kadthal on Srisailam Highway, near Future City. Spot registration and bank loan available. Skandha Groups.',
    keywords: 'skandhagroups, skandhagroups.co.in, open plots in kadthal, open plots near by kadthal, kadthal open plots for sale, villa plots in kadthal, dtcp approved plots in kadthal, brundavanam kadthal, srisailam highway open plots, Skandha Groups',
    canonical: `${BASE_URL}/open-plots-in-kadthal/`,
    ogImage: `${BASE_URL}/assets/about_venture_entrance.webp`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Open Plots in Kadthal', item: `${BASE_URL}/open-plots-in-kadthal/` }
    ]
  },
  'open-plots-near-future-city': {
    title: 'Open Plots Near Future City Hyderabad | DTCP & RERA Approved | Skandha Groups',
    description: 'Explore DTCP & TS RERA approved open plots near Bharat Future City Hyderabad at Brundavanam, Kadthal on Srisailam Highway. Spot registration & bank loans.',
    keywords: 'skandhagroups, skandhagroups.co.in, open plots near future city, future city open plots, bharat future city plots, open plots near bharat future city, kadthal open plots, srisailam highway open plots, dtcp approved plots in kadthal, Skandha Groups',
    canonical: `${BASE_URL}/open-plots-near-future-city/`,
    ogImage: `${BASE_URL}/assets/brundavanam_boulevard.webp`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Open Plots Near Future City', item: `${BASE_URL}/open-plots-near-future-city/` }
    ]
  },
  'plots-on-srisailam-highway': {
    title: 'Plots on Srisailam Highway (NH-765) | DTCP & RERA Approved | Skandha Groups',
    description: 'DTCP & TS RERA approved open plots on Srisailam Highway (NH-765) at Kadthal near Maisigandi Temple, RRR & Future City. Instant spot registration by Skandha Groups.',
    keywords: 'skandhagroups, skandhagroups.co.in, plots on srisailam highway, srisailam highway open plots, open plots in srisailam highway, plots near Regional Ring Road, open plots in kadthal, open plots near future city, dtcp approved plots srisailam highway, Skandha Groups',
    canonical: `${BASE_URL}/plots-on-srisailam-highway/`,
    ogImage: `${BASE_URL}/assets/project_hero_bg.webp`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Plots on Srisailam Highway', item: `${BASE_URL}/plots-on-srisailam-highway/` }
    ]
  },
  'dtcp-approved-plots-hyderabad': {
    title: 'DTCP Approved Plots Hyderabad | TS RERA Registered Kadthal | Skandha Groups',
    description: '100% DTCP (TLP NO. 87/2024/H) & TS RERA (PO2400009081) approved open plots in South Hyderabad (Kadthal, Srisailam Highway). Clear title, spot registration & bank loans.',
    keywords: 'skandhagroups, skandhagroups.co.in, dtcp approved plots hyderabad, dtcp approved plots in kadthal, ts rera approved plots hyderabad, villa plots in kadthal, open plots in kadthal, srisailam highway open plots, open plots near future city, Skandha Groups',
    canonical: `${BASE_URL}/dtcp-approved-plots-hyderabad/`,
    ogImage: `${BASE_URL}/assets/brundavanam_maisigandi_temple.webp`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'DTCP Approved Plots Hyderabad', item: `${BASE_URL}/dtcp-approved-plots-hyderabad/` }
    ]
  },
  'brundavanam-kadthal': {
    title: 'Brundavanam Kadthal | DTCP & TS RERA Approved Open Plots | Skandha Groups',
    description: 'Brundavanam by Skandha Groups: 10.50 Acre DTCP (TLP NO. 87/2024/H) & TS RERA (PO2400009081) approved residential open plots in Kadthal on Srisailam Highway near Future City.',
    keywords: 'skandhagroups, skandhagroups.co.in, brundavanam kadthal, open plots in kadthal, kadthal open plots for sale, open plots near future city, dtcp approved plots in kadthal, ts rera po2400009081, tlp no 87/2024/h, Skandha Groups',
    canonical: `${BASE_URL}/brundavanam-kadthal/`,
    ogImage: `${BASE_URL}/assets/project_hero_bg.webp`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Brundavanam Kadthal', item: `${BASE_URL}/brundavanam-kadthal/` }
    ]
  },
  about: {
    title: 'About Skandha Groups | Trusted Real Estate Developer Hyderabad',
    description: 'Learn about Skandha Groups (skandhagroups.co.in) — 5+ years of trusted plotted development in Kadthal, Srisailam Highway & Future City corridor with 100% clear titles.',
    keywords: 'skandhagroups, skandhagroups.co.in, skandha groups, skandha group, skanda group, skandha group hyderabad, skandha groups kadthal, trusted real estate developer hyderabad, brundavanam skandha group, dtcp approved plots kadthal',
    canonical: `${BASE_URL}/about/`,
    ogImage: `${BASE_URL}/assets/about_venture_entrance.webp`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'About Us', item: `${BASE_URL}/about/` }
    ]
  },
  project: {
    title: 'Brundavanam Kadthal | Kadthal Open Plots for Sale Near Future City | Skandha Groups',
    description: 'Brundavanam by Skandha Groups: 10.50 Acre DTCP (TLP NO. 87/2024/H) & TS RERA (PO2400009081) approved open plots in Kadthal, open plots near by Kadthal & open plots near Future City on Srisailam Highway.',
    keywords: 'skandhagroups, skandhagroups.co.in, open plots near by kadthal, open plots in kadthal, kadthal open plots for sale, future city, open plots near future city, srisalay haighyway, brundavanam kadthal, dtcp approved plots in kadthal, ts rera po2400009081, tlp no 87/2024/h, 100% vasthu compliant open plots kadthal, spot registration open plots, residential plots for sale in kadthal hyderabad, Skandha Groups, Skandha Group',
    canonical: `${BASE_URL}/projects/`,
    ogImage: `${BASE_URL}/assets/project_hero_bg.webp`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Projects', item: `${BASE_URL}/projects/` }
    ]
  },
  projects: {
    title: 'Brundavanam Kadthal | Kadthal Open Plots for Sale Near Future City | Skandha Groups',
    description: 'Brundavanam by Skandha Groups: 10.50 Acre DTCP (TLP NO. 87/2024/H) & TS RERA (PO2400009081) approved open plots in Kadthal, open plots near by Kadthal & open plots near Future City on Srisailam Highway.',
    keywords: 'skandhagroups, skandhagroups.co.in, open plots near by kadthal, open plots in kadthal, kadthal open plots for sale, future city, open plots near future city, srisalay haighyway, brundavanam kadthal, dtcp approved plots in kadthal, ts rera po2400009081, tlp no 87/2024/h, 100% vasthu compliant open plots kadthal, spot registration open plots, residential plots for sale in kadthal hyderabad, Skandha Groups, Skandha Group',
    canonical: `${BASE_URL}/projects/`,
    ogImage: `${BASE_URL}/assets/project_hero_bg.webp`,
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
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Gallery', item: `${BASE_URL}/gallery/` }
    ]
  },
  contact: {
    title: 'Contact Skandha Groups | Book Site Visit to Kadthal Plots',
    description: 'Contact Skandha Groups for site visits, plot bookings, and pricing for Brundavanam Kadthal on Srisailam Highway. Office in Hastinapuram, Hyderabad. Call +91 91000 31199.',
    keywords: 'skandhagroups, skandhagroups.co.in, skandha groups contact, book site visit kadthal, plots in kadthal contact, hastinapuram skandha group, srisailam highway plots contact',
    canonical: `${BASE_URL}/contact/`,
    ogImage: `${BASE_URL}/assets/hero_cover.webp`,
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
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Plot Availability', item: `${BASE_URL}/plots/` }
    ]
  },
  blogs: {
    title: 'Real Estate Blogs & Market Insights | Skandha Group Kadthal',
    description: 'Expert research and investment analysis on Srisailam Highway, Sagar Highway, Kadthal open plots, Telangana Future City, and DTCP approvals by Skandha Group.',
    keywords: 'sresailam high way, sagar highway, kadthal, future city, DTCP approved, Skandha groups, open plots in kadthal, residential villa plots, telangana future city plots, srisailam highway real estate, TS RERA approved open plots, brundavanam kadthal',
    canonical: `${BASE_URL}/blogs/`,
    ogImage: `${BASE_URL}/assets/brundavanam_boulevard.webp`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Blogs & Insights', item: `${BASE_URL}/blogs/` }
    ]
  },
  'blogs/plots-near-regional-ring-road-kadthal': {
    title: 'Plots Near Regional Ring Road | Kadthal & Srisailam Highway Growth | Skandha Groups',
    description: 'Explore plots near Regional Ring Road (RRR) in Kadthal on Srisailam Highway. Learn how RRR, Shamshabad Airport & Bharat Future City drive demand for DTCP approved villa plots at Brundavanam.',
    keywords: 'skandhagroups, skandhagroups.co.in, plots near regional ring road, rrr hyderabad plots, kadthal plots price, villa plots in kadthal, open plots near shamshabad airport, open plots in kadthal, srisailam highway open plots, dtcp approved plots in kadthal, brundavanam kadthal, skandha groups',
    canonical: `${BASE_URL}/blogs/plots-near-regional-ring-road-kadthal/`,
    ogImage: `${BASE_URL}/assets/route_map.webp`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Blogs', item: `${BASE_URL}/blogs/` },
      { name: 'Plots Near Regional Ring Road', item: `${BASE_URL}/blogs/plots-near-regional-ring-road-kadthal/` }
    ]
  },
  'blogs/dtcp-approved-plots-in-kadthal': {
    title: 'DTCP Approved Plots in Kadthal | Spot Registration & RERA Guide | Skandha Groups',
    description: 'Buyer guide to DTCP approved plots in Kadthal (TLP No. 87/2024/H) and TS RERA (PO2400009081). Verify clear title, spot registration, and bank loan eligibility at Brundavanam.',
    keywords: 'skandhagroups, skandhagroups.co.in, dtcp approved plots in kadthal, ts rera approved plots kadthal, open plots in kadthal, kadthal open plots for sale, spot registration open plots kadthal, 100% vasthu compliant open plots, tlp no 87/2024/h, po2400009081, brundavanam kadthal, skandha groups',
    canonical: `${BASE_URL}/blogs/dtcp-approved-plots-in-kadthal/`,
    ogImage: `${BASE_URL}/assets/about_venture_entrance.webp`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Blogs', item: `${BASE_URL}/blogs/` },
      { name: 'DTCP Approved Plots in Kadthal', item: `${BASE_URL}/blogs/dtcp-approved-plots-in-kadthal/` }
    ]
  },
  'blogs/future-city-open-plots': {
    title: 'Future City Open Plots | Invest Telangana Global Summit ₹9.70 Lakh Crore | Skandha Groups',
    description: 'Invest Telangana Global Summit 2026 at Bharat Future City concluded with ₹9.70 lakh crore commitments across 304 agreements and ~3.1 lakh jobs. See the full breakdown & Kadthal plots impact.',
    keywords: 'skandhagroups, skandhagroups.co.in, Invest Telangana Global Summit 2026, 9.70 lakh crore investment telangana, 9.7 trillion telangana summit, Bharat Future City, 3.1 lakh jobs telangana, Sreekaram program telangana, Data Centres 4.30 lakh crore telangana, kadthal open plots, srisailam highway open plots, dtcp approved plots kadthal, brundavanam kadthal, skandha groups',
    canonical: `${BASE_URL}/blogs/future-city-open-plots/`,
    ogImage: `${BASE_URL}/assets/bharat_future_city_summit_venue.jpg`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Blogs', item: `${BASE_URL}/blogs/` },
      { name: 'Global Summit 2026 Wrap-Up: ₹9.70L Cr', item: `${BASE_URL}/blogs/future-city-open-plots/` }
    ]
  },
  'blogs/open-plots-near-future-city': {
    title: 'Open Plots Near Future City | Bharat Future City Summit Day 1 | Skandha Groups',
    description: 'Day 1 of Invest Telangana Global Summit 2026 at Bharat Future City: "Pledge and Plot" theme, 13 new policies, 4,000 delegates, $3 trillion 2047 roadmap, and impact on DTCP open plots in Kadthal.',
    keywords: 'skandhagroups, skandhagroups.co.in, Bharat Future City, Invest Telangana Global Summit 2026, Pledge and Plot, From Pledge to Product, Future City Hyderabad open plots, Telangana 2047 3 trillion economy, 13 new state policies telangana, kadthal open plots, srisailam highway open plots, dtcp approved plots kadthal, brundavanam kadthal, skandha groups',
    canonical: `${BASE_URL}/blogs/open-plots-near-future-city/`,
    ogImage: `${BASE_URL}/assets/telangana_future_city_master_plan.jpg`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Blogs', item: `${BASE_URL}/blogs/` },
      { name: 'Bharat Future City Summit Day 1', item: `${BASE_URL}/blogs/open-plots-near-future-city/` }
    ]
  },
  'blogs/kadthal-open-plots-for-sale': {
    title: 'Kadthal Open Plots for Sale | Telangana Rising Global Summit 2026 | Skandha Groups',
    description: 'Telangana Rising Global Summit 2026 at Bharat Future City across 500 acres. 50 global companies, and major real estate appreciation for DTCP plots in Kadthal on Srisailam Highway.',
    keywords: 'skandhagroups, skandhagroups.co.in, Telangana Rising Global Summit 2026, Bharat Future City, Invest Telangana, Telangana Future City Global Summit, future city open plots, srisailam highway open plots, kadthal open plots, dtcp approved plots kadthal, brundavanam kadthal, skandha groups',
    canonical: `${BASE_URL}/blogs/kadthal-open-plots-for-sale/`,
    ogImage: `${BASE_URL}/assets/telangana_rising_global_summit_2026.jpg`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Blogs', item: `${BASE_URL}/blogs/` },
      { name: 'Telangana Rising Global Summit 2026', item: `${BASE_URL}/blogs/kadthal-open-plots-for-sale/` }
    ]
  },
  'blogs/srisailam-highway-open-plots': {
    title: 'Srisailam Highway Open Plots | Plots Near Regional Ring Road & Airport | Skandha Groups',
    description: 'Discover why Srisailam Highway (NH-765) connecting Shamshabad Airport, Kadthal & Telangana Future City is Hyderabad’s premier plotted corridor. High ROI DTCP plots.',
    keywords: 'skandhagroups, skandhagroups.co.in, srisailam highway open plots, open plots in srisailam highway, srisailam highway real estate investment, dtcp approved plots srisailam highway, plots near shamshabad airport, plots near rrr hyderabad kadthal, sresailam high way open plots, future city open plots srisailam highway, open plots near future city hyderabad, Skandha Groups, Skandha Group, brundavanam kadthal',
    canonical: `${BASE_URL}/blogs/srisailam-highway-open-plots/`,
    ogImage: `${BASE_URL}/assets/brundavanam_boulevard.webp`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Blogs', item: `${BASE_URL}/blogs/` },
      { name: 'Srisailam Highway', item: `${BASE_URL}/blogs/srisailam-highway-open-plots/` }
    ]
  },
  'blogs/telangana-future-city-plots': {
    title: 'Telangana Future City Plots | 1.80 Lakh Acre Master Plan (Kadthal) | Skandha Groups',
    description: 'Singapore DP Architects finalizes 1.80 lakh acre master plan for Telangana Future City across 71 villages. Discover the massive real estate appreciation in Kadthal on Srisailam Highway with DTCP approved open plots by Skandha Groups.',
    keywords: 'skandhagroups, skandhagroups.co.in, telangana future city kadthal impact, telangana future city master plan skandha, dp architects singapore future city hyderabad, future city development authority kadthal, open plots near future city hyderabad, future city open plots srisailam highway, telangana future city 1.80 lakh acres master plan, open plots in srisailam highway, sresailam high way, kadthal open plots, open plots in kadthal, DTCP approved plots Kadthal, Skandha Group, Skandha Groups, Brundavanam Kadthal, TS RERA approved plots, plots near shamshabad airport, 4000 acres life sciences hub, 2477 acres residential zone',
    canonical: `${BASE_URL}/blogs/telangana-future-city-plots/`,
    ogImage: `${BASE_URL}/assets/telangana_future_city_master_plan.jpg`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Blogs', item: `${BASE_URL}/blogs/` },
      { name: 'Future City Master Plan', item: `${BASE_URL}/blogs/telangana-future-city-plots/` }
    ]
  },
  'blogs/open-plots-in-kadthal': {
    title: 'Open Plots in Kadthal | Open Plots Near By Kadthal (DTCP Approved) | Skandha Groups',
    description: 'Buy DTCP & TS RERA approved open plots in Kadthal, Hyderabad. Discover Kadthal open plots for sale near Maisigandi Temple on Srisailam Highway, DTCP approvals, and plot prices at Brundavanam by Skandha Groups.',
    keywords: 'skandhagroups, skandhagroups.co.in, open plots in kadthal, open plots near by kadthal, kadthal open plots for sale, dtcp approved plots in kadthal, kadthal open plots, brundavanam kadthal, residential plots for sale in kadthal hyderabad, gated community villa plots kadthal maisigandi, plots near maisigandi temple kadthal, open plots near future city, srisailam highway open plots, tlp no 87/2024/h, ts rera po2400009081, 100% vasthu compliant open plots kadthal, spot registration open plots, Skandha Groups, Skandha Group',
    canonical: `${BASE_URL}/blogs/open-plots-in-kadthal/`,
    ogImage: `${BASE_URL}/assets/brundavanam_maisigandi_temple.webp`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Blogs', item: `${BASE_URL}/blogs/` },
      { name: 'Open Plots in Kadthal Guide', item: `${BASE_URL}/blogs/open-plots-in-kadthal/` }
    ]
  },
  'blogs/dtcp-approved-plots-telangana-guide': {
    title: 'DTCP vs Non-Approved Layouts: Buyer’s Guide to Safe Plot Investment | Skandha Group',
    description: 'Essential legal guide on DTCP and TS RERA approved open plots in Telangana. Understand 15% mortgage release rules, road width requirements, and spot registration.',
    keywords: 'dtcp approved, DTCP approved plots, dtcp approved open plots in kadthal, TS RERA approved plots, TLP NO 87/2024/H, PO2400009081, safe plot investment telangana, spot registration plots, clear title plots hyderabad, 15 percent mortgage plot rules, Skandha groups',
    canonical: `${BASE_URL}/blogs/open-plots-in-kadthal/`,
    ogImage: `${BASE_URL}/assets/about_venture_entrance.webp`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Blogs', item: `${BASE_URL}/blogs/` },
      { name: 'DTCP Guide', item: `${BASE_URL}/blogs/open-plots-in-kadthal/` }
    ]
  },
  'blogs/skandha-group-brundavanam-real-estate-vision': {
    title: 'Building Trust in Real Estate: Skandha Group Commitment in Kadthal | Skandha Group',
    description: 'Learn how Skandha Group sets the benchmark with 100% legal clarity, interactive digital plot viewer, and the flagship Brundavanam gated community in Kadthal.',
    keywords: 'skandha groups, skanda group, skandha group hyderabad, skandha group kadthal, brundavanam skandha group, real estate developers in kadthal, trusted plot builders hyderabad, hastinapuram skandha group, gated community plots kadthal, DTCP approved open plots',
    canonical: `${BASE_URL}/blogs/open-plots-in-kadthal/`,
    ogImage: `${BASE_URL}/assets/about_crest_bg.webp`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Blogs', item: `${BASE_URL}/blogs/` },
      { name: 'Skandha Group', item: `${BASE_URL}/blogs/open-plots-in-kadthal/` }
    ]
  },
  'blogs/sagar-highway-open-plots-growth': {
    title: 'Real Estate Boom Along Sagar Highway: Hub for Plotted Growth | Skandha Group',
    description: 'Discover the real estate potential along Nagarjuna Sagar Highway (NH-565), its link roads to Srisailam Highway & Kadthal, and high-return open plot opportunities.',
    keywords: 'sagar highway, nagarjuna sagar highway, sagar highway open plots, open plots near sagar highway, NH-565 plots, ibrahimpatnam open plots, kadthal sagar highway link road, affordable open plots hyderabad, east hyderabad real estate, Skandha groups',
    canonical: `${BASE_URL}/blogs/srisailam-highway-open-plots/`,
    ogImage: `${BASE_URL}/assets/route_map.webp`,
    robots: 'index, follow',
    breadcrumbs: [
      { name: 'Home', item: `${BASE_URL}/` },
      { name: 'Blogs', item: `${BASE_URL}/blogs/` },
      { name: 'Sagar Highway', item: `${BASE_URL}/blogs/srisailam-highway-open-plots/` }
    ]
  }
};

function generateRouteHtml(templateHtml, route, config) {
  let html = templateHtml;

  if (route.startsWith('admin')) {
    html = html.replace(/<title>.*?<\/title>/i, '<title>Admin Portal | Skandha Group</title>');
    html = html.replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i, '<meta name="robots" content="noindex, nofollow, noarchive" />');
    html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/gi, `<link rel="canonical" href="${BASE_URL}/${route}/" />`);
    html = html.replace(/<script\s+id="skandha-schema-jsonld"[^>]*>[\s\S]*?<\/script>/i, '');
    return html;
  }

  if (config) {
    // 1. Title
    html = html.replace(/<title>.*?<\/title>/i, `<title>${config.title}</title>`);

    // 2. Description
    html = html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i, `<meta name="description" content="${config.description}" />`);

    // 2b. Keywords
    if (config.keywords) {
      html = html.replace(/<meta\s+name="keywords"\s+content="[^"]*"\s*\/?>/i, `<meta name="keywords" content="${config.keywords}" />`);
    }

    // 3. Canonical (Enforces Trailing Slash + Prevents Duplicates)
    html = html.replace(/<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/gi, `<link rel="canonical" href="${config.canonical}" />`);

    // 4. Robots
    html = html.replace(/<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i, `<meta name="robots" content="${config.robots || 'index, follow'}" />`);

    // 5. Open Graph
    html = html.replace(/<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:title" content="${config.title}" />`);
    html = html.replace(/<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:description" content="${config.description}" />`);
    html = html.replace(/<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/gi, `<meta property="og:url" content="${config.canonical}" />`);
    html = html.replace(/<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i, `<meta property="og:image" content="${config.ogImage}" />`);
    html = html.replace(/<meta\s+property="og:site_name"\s+content="[^"]*"\s*\/?>/i, '<meta property="og:site_name" content="Skandha Groups (skandhagroups)" />');

    // 6. Twitter
    html = html.replace(/<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:title" content="${config.title}" />`);
    html = html.replace(/<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:description" content="${config.description}" />`);
    html = html.replace(/<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i, `<meta name="twitter:image" content="${config.ogImage}" />`);
    html = html.replace(/<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/?>/gi, `<meta name="twitter:url" content="${config.canonical}" />`);

    // 7. Route-Specific Schema Graph
    const schemaGraph = [
      {
        '@type': ['RealEstateAgent', 'Organization'],
        '@id': `${BASE_URL}/#organization`,
        name: 'Skandha Groups',
        legalName: 'Skandha Group Real Estate Developer',
        alternateName: [
          'skandhagroups',
          'SkandhaGroups',
          'skandhagroups.co.in',
          'Skandha Group',
          'Skandha Groups Kadthal'
        ],
        url: BASE_URL,
        logo: `${BASE_URL}/assets/skandha_logo_official.png`,
        image: `${BASE_URL}/assets/hero_cover.webp`,
        description: 'Skandha Groups (skandhagroups) is Hyderabad trusted plotted developer offering premium DTCP approved open plots in Kadthal along Sri Sailam Highway and Sagar Highway near Telangana Future City.',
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
        ]
      },
      {
        '@type': 'WebSite',
        '@id': `${BASE_URL}/#website`,
        url: BASE_URL,
        name: 'Skandha Groups',
        alternateName: [
          'skandhagroups',
          'SkandhaGroups',
          'skandhagroups.co.in',
          'Skandha Group',
          'Skandha Groups Kadthal'
        ],
        description: 'Official website of Skandha Groups (skandhagroups) - Premium DTCP Approved Open Plots in Kadthal, Hyderabad',
        publisher: {
          '@id': `${BASE_URL}/#organization`
        },
        inLanguage: 'en-IN'
      }
    ];

    if (config.breadcrumbs && config.breadcrumbs.length > 0) {
      schemaGraph.push({
        '@type': 'BreadcrumbList',
        itemListElement: config.breadcrumbs.map((b, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: b.name,
          item: b.item
        }))
      });
    }

    if (route === 'project' || route === 'projects') {
      schemaGraph.push({
        '@type': 'Place',
        '@id': `${BASE_URL}/projects#brundavanam`,
        name: 'Brundavanam by Skandha Group',
        description: '10.50 Acre DTCP & TS RERA approved residential open villa plots in Kadthal along Sri Sailam Highway (NH-765) with 40ft and 33ft BT roads, near Telangana Future City.',
        url: `${BASE_URL}/projects`,
        image: `${BASE_URL}/assets/project_hero_bg.webp`,
        additionalProperty: [
          {
            '@type': 'PropertyValue',
            name: 'DTCP Sanction Order',
            value: 'TLP NO. 87/2024/H'
          },
          {
            '@type': 'PropertyValue',
            name: 'TS RERA Registration',
            value: 'PO2400009081'
          }
        ]
      });
    }

    if (route === 'contact') {
      schemaGraph.push({
        '@type': 'ContactPage',
        '@id': `${BASE_URL}/contact#webpage`,
        url: `${BASE_URL}/contact`,
        name: 'Contact Skandha Group',
        description: 'Contact Skandha Group for plot booking inquiries, site visits, and project details in Kadthal.',
        mainEntity: {
          '@id': `${BASE_URL}/#organization`
        }
      });
    }

    if (route === 'kadthal-plots') {
      schemaGraph.push({
        '@type': 'FAQPage',
        '@id': `${BASE_URL}/kadthal-plots#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Are the open plots in Kadthal DTCP and TS RERA approved?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes, our flagship Kadthal venture, Brundavanam by Skandha Groups, holds valid DTCP sanction TLP No. 87/2024/H and TS RERA registration PO2400009081, ensuring complete regulatory compliance with spot registration.'
            }
          },
          {
            '@type': 'Question',
            name: 'What is the DTCP layout permit number for Brundavanam Kadthal?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Brundavanam by Skandha Groups carries approved DTCP Sanction TLP NO. 87/2024/H and TS RERA PO2400009081 with 40-foot and 33-foot BT roads and 100% Vasthu design.'
            }
          },
          {
            '@type': 'Question',
            name: 'How does Telangana Future City impact open plots in Kadthal?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Kadthal is located just 15 to 20 minutes from the 1.80 lakh acre Telangana Future City core designed by Singapore DP Architects, driving massive capital appreciation along the Srisailam Highway.'
            }
          },
          {
            '@type': 'Question',
            name: 'Where can I buy gated community villa plots near Maisigandi Temple in Kadthal?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Skandha Groups Brundavanam plotted venture is located just 2 minutes from Maisigandi Maisamma Temple on Srisailam Highway, featuring spot registration, avenue trees, and children park.'
            }
          }
        ]
      });
    }

    if (route === 'srisailam-highway-plots') {
      schemaGraph.push({
        '@type': 'FAQPage',
        '@id': `${BASE_URL}/srisailam-highway-plots#faq`,
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Why should I invest in DTCP approved open plots on Srisailam Highway?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Srisailam Highway (NH-765) is South Hyderabad fastest-growing economic corridor connecting Shamshabad Airport, Aerospace SEZs, and Telangana Future City with 25% to 35% projected annual ROI.'
            }
          },
          {
            '@type': 'Question',
            name: 'How far is Kadthal on Srisailam Highway from Rajiv Gandhi International Airport and RRR?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Kadthal is situated 25 to 30 minutes from RGIA Airport Shamshabad via 4-lane signal-free NH-765 and connects directly to the upcoming Regional Ring Road (RRR) intersection.'
            }
          }
        ]
      });
    }

    if (route === 'blogs') {
      schemaGraph.push({
        '@type': 'CollectionPage',
        '@id': `${BASE_URL}/blogs/#webpage`,
        url: `${BASE_URL}/blogs/`,
        name: 'Real Estate Blogs & Market Insights | Skandha Group',
        description: 'Comprehensive research and analysis on Srisailam Highway, Sagar Highway, Kadthal open plots, Telangana Future City, and DTCP approvals by Skandha Group.'
      });
    }

    if (route.startsWith('blogs/')) {
      schemaGraph.push({
        '@type': 'BlogPosting',
        '@id': `${BASE_URL}/${route}/#article`,
        url: `${BASE_URL}/${route}/`,
        headline: config.title,
        description: config.description,
        image: config.ogImage,
        author: {
          '@type': 'Organization',
          name: 'Skandha Group',
          url: `${BASE_URL}/`
        },
        publisher: {
          '@type': 'Organization',
          name: 'Skandha Group',
          logo: {
            '@type': 'ImageObject',
            url: `${BASE_URL}/assets/skandha_logo_official.png`
          }
        }
      });
    }

    const schemaJson = JSON.stringify({ '@context': 'https://schema.org', '@graph': schemaGraph }, null, 2);
    html = html.replace(/<script\s+id="skandha-schema-jsonld"[^>]*>[\s\S]*?<\/script>/i, `<script id="skandha-schema-jsonld" type="application/ld+json">\n${schemaJson}\n    </script>`);
  }

  return html;
}

function spaFallbackPlugin() {
  return {
    name: 'spa-fallback-generator',
    transformIndexHtml(html) {
      const gscToken = process.env.VITE_GSC_VERIFICATION || '';
      if (gscToken && gscToken.trim()) {
        return html.replace('<!-- %GSC_VERIFICATION_META% -->', `<meta name="google-site-verification" content="${gscToken.trim()}" />`);
      }
      return html.replace('<!-- %GSC_VERIFICATION_META% -->', '');
    },
    closeBundle() {
      const clientDist = path.resolve(__dirname, 'dist');
      const rootDist = path.resolve(__dirname, '../dist');

      if (!fs.existsSync(clientDist)) return;

      const indexPath = path.join(clientDist, 'index.html');
      if (fs.existsSync(indexPath)) {
        const baseHtml = fs.readFileSync(indexPath, 'utf-8');

        // 1. Generate 404.html fallback
        fs.copyFileSync(indexPath, path.join(clientDist, '404.html'));

        // 2. Generate customized static route index.html entries with unique SEO metadata
        for (const route of SPA_ROUTES) {
          const routeDir = path.join(clientDist, route);
          fs.mkdirSync(routeDir, { recursive: true });
          const routeHtml = generateRouteHtml(baseHtml, route, STATIC_SEO_CONFIG[route]);
          fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf-8');
        }
      }

      // 3. Keep fallback aliases for stale browser caches and CDN fallbacks
      const assetsDir = path.join(clientDist, 'assets');
      if (fs.existsSync(assetsDir)) {
        const jsFiles = fs.readdirSync(assetsDir).filter(f => f.startsWith('index-') && f.endsWith('.js'));
        if (jsFiles.length > 0) {
          const primaryJs = jsFiles[0];
          fs.copyFileSync(path.join(assetsDir, primaryJs), path.join(assetsDir, 'index.js'));
          const legacyHashes = [
            'CCBEigMv', 'CNLEkpvW', 'DSmZYo3L', 'CAjn7XgV', 'CuXVL47i',
            'DnMYMjVh', 'DWITts5n', 'Bt_J8-yb', 'CaktRxwE',
            'CayEv3ld', 'CdreyRzx', 'CSawY9_H', 'B_rC3Qaa', 'xtqlYRNn',
            'socn1bQz', 'oXh9TeoX', 'NFkrZg_E', 'kPnp6_34', 'DzHvNs81',
            'DttC5tDB', 'dobv-cJ-', 'Cx2KKVk7', 'CTWyxgkm', 'Ct11A9ly',
            'CM9lGP06', 'CADMRwOb', 'C23o8Euh', 'C0siNuOm', 'BPUSLZWY',
            'BOP0G6E2', 'BNlgCITG', 'BIwxIlhd', 'BCN0f8IJ', 'B4atAs52',
            'B1SeSEz8', 'AUDPwTrG', '2V6AuZ1t'
          ];
          for (const h of legacyHashes) {
            try {
              fs.copyFileSync(path.join(assetsDir, primaryJs), path.join(assetsDir, `index-${h}.js`));
            } catch (e) {}
          }
        }

        const cssFiles = fs.readdirSync(assetsDir).filter(f => f.startsWith('index-') && f.endsWith('.css'));
        if (cssFiles.length > 0) {
          const primaryCss = cssFiles[0];
          fs.copyFileSync(path.join(assetsDir, primaryCss), path.join(assetsDir, 'index.css'));
          const legacyCssHashes = ['G0w90iKv', 'JEFSNizT', 'D8BRNJYJ', 'DFyBHu7O', 'dNF_dLdd', 'C-1j9F-f', 'C-iG3vW2', 'DFuY1sN6', 'B8uWf7eL'];
          for (const ch of legacyCssHashes) {
            try {
              fs.copyFileSync(path.join(assetsDir, primaryCss), path.join(assetsDir, `index-${ch}.css`));
            } catch (e) {}
          }
        }
      }

      // 4. Explicitly guarantee large media (skanda-group.mp4) is copied to client/dist
      const clientPublic = path.resolve(__dirname, 'public');
      const videoSrc = path.join(clientPublic, 'assets', 'skanda-group.mp4');
      if (fs.existsSync(videoSrc)) {
        try {
          const clientVideoDest = path.join(clientDist, 'assets', 'skanda-group.mp4');
          if (!fs.existsSync(clientVideoDest)) {
            fs.copyFileSync(videoSrc, clientVideoDest);
          }
        } catch (e) {
          console.warn('[spaFallbackPlugin] Notice on client video copy:', e.message);
        }
      }

      // 5. Synchronize all generated files to root dist directory (for Hostinger package-dist.ps1)
      try {
        fs.cpSync(clientDist, rootDist, { recursive: true });
        if (fs.existsSync(path.join(clientPublic, '.htaccess'))) {
          fs.copyFileSync(path.join(clientPublic, '.htaccess'), path.join(rootDist, '.htaccess'));
        }
        if (fs.existsSync(path.join(clientPublic, 'api'))) {
          fs.cpSync(path.join(clientPublic, 'api'), path.join(rootDist, 'api'), { recursive: true });
        }
        if (fs.existsSync(videoSrc)) {
          const rootVideoDest = path.join(rootDist, 'assets', 'skanda-group.mp4');
          if (!fs.existsSync(rootVideoDest)) {
            fs.copyFileSync(videoSrc, rootVideoDest);
          }
        }
      } catch (err) {
        console.warn('[spaFallbackPlugin] Notice on sync:', err.message);
      }

      // 5. Purge dynamic runtime databases from dist outputs so manual uploads NEVER overwrite live server bookings/leads
      // Note: plots_data.json is PRESERVED as it is the canonical 96-plot venture layout seed dataset
      const dataFilesToStrip = [
        'plots_overrides.json',
        'plots_backup.json',
        'leads_data.json',
        'analytics_data.json',
        'sessions_data.json',
        'skandha_inventory.db',
        'skandha_inventory.db-journal',
        'skandha_inventory.db-wal',
        'skandha_inventory.db-shm'
      ];
      for (const targetDir of [path.join(clientDist, 'api'), path.join(rootDist, 'api')]) {
        if (fs.existsSync(targetDir)) {
          for (const file of dataFilesToStrip) {
            const fp = path.join(targetDir, file);
            if (fs.existsSync(fp)) {
              try { fs.unlinkSync(fp); } catch (e) {}
            }
          }
        }
      }

      console.log(`[spaFallbackPlugin] Generated 404.html, asset aliases, synchronized dist, and injected SEO metadata for: ${SPA_ROUTES.join(', ')}`);
    }
  };
}

export default defineConfig({
  plugins: [react(), spaFallbackPlugin()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-three': ['three', '@react-three/fiber', '@react-three/drei'],
          'vendor-leaflet': ['leaflet'],
          'vendor-icons': ['lucide-react']
        }
      }
    }
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true
      }
    }
  }
});
