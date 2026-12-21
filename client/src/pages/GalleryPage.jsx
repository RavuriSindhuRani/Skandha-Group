import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Lightbox from '../components/Lightbox';
import { Maximize2 } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { PAGE_SEO, getBreadcrumbSchema } from '../utils/seoData';

const BRUNDAVANAM_GALLERY_PHOTOS = [
  {
    _id: 'brundavanam-site-1',
    imageUrl: '/assets/gallery_1.webp',
    title: 'DTCP Approved Open Plots in Kadthal – Brundavanam Grand Entrance Arch'
  },
  {
    _id: 'brundavanam-site-2',
    imageUrl: '/assets/gallery_2.webp',
    title: '40-Foot Blacktop Boulevard Road Network at Brundavanam Kadthal'
  },
  {
    _id: 'brundavanam-site-3',
    imageUrl: '/assets/gallery_3.webp',
    title: 'Central Landscaped Park (Ac. 0.758) at Brundavanam Srisailam Highway'
  },
  {
    _id: 'brundavanam-site-4',
    imageUrl: '/assets/gallery_4.webp',
    title: 'Demarcated Open Villa Plots with Boundary Pegs in Kadthal'
  },
  {
    _id: 'brundavanam-site-5',
    imageUrl: '/assets/gallery_5.webp',
    title: 'Underground Drainage & Concealed Utility Network at Kadthal Venture'
  },
  {
    _id: 'brundavanam-site-6',
    imageUrl: '/assets/gallery_6.webp',
    title: 'Aerial Master Plan Layout of 96 Residential Plots in Kadthal'
  },
  {
    _id: 'brundavanam-site-7',
    imageUrl: '/assets/gallery_7.webp',
    title: 'Scenic Greenery & Avenue Plantation along Kadthal Sri Sailam Corridor'
  },
  {
    _id: 'brundavanam-site-8',
    imageUrl: '/assets/gallery_8.webp',
    title: 'Overhead Water Reservoir Tank & Pipelines to Each Plot in Kadthal'
  },
  {
    _id: 'brundavanam-site-9',
    imageUrl: '/assets/gallery_9.webp',
    title: 'Gated Estate Security Fencing & Internal Layout at Kadthal Venture'
  }
];

export default function GalleryPage() {
  const [items] = useState(BRUNDAVANAM_GALLERY_PHOTOS);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-20 space-y-10">
      {/* Page-Specific Technical SEO & Schema Injection */}
      <SEOHead
        title={PAGE_SEO.gallery.title}
        description={PAGE_SEO.gallery.description}
        canonical={PAGE_SEO.gallery.canonical}
        ogImage={PAGE_SEO.gallery.ogImage}
        ogType="website"
        robots="index, follow"
        schema={[
          getBreadcrumbSchema(PAGE_SEO.gallery.breadcrumbs)
        ]}
      />

      {/* Brundavanam Gallery Header */}
      <div className="text-center space-y-3 pb-2 max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-extrabold uppercase tracking-widest text-brand-orange bg-orange-50 px-3.5 py-1.5 rounded-full border border-orange-200">
          <span>ON-SITE SITE DEVELOPMENT UPDATES</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight">
          Explore Skandha Group Real Estate Projects Gallery
        </h1>

        <div className="w-32 h-[2px] bg-brand-orange mx-auto" />

        <p className="text-xs sm:text-sm text-slate-600 max-w-3xl mx-auto leading-relaxed pt-1">
          Browse authentic on-site photos, infrastructure progress, and sanctioned layout features of Skandha Group&apos;s flagship project <Link to="/projects" className="text-brand-orange font-semibold hover:underline">Brundavanam</Link>. Situated in Kadthal directly along Sri Sailam Highway (NH 765) near Telangana Future City, this 10.50-acre gated plotted development features DTCP approved open plots (TLP NO. 87/2024/H) with 40&apos; &amp; 33&apos; BT roads, lush parks, and instant spot registrations.
        </p>
      </div>

      {/* Gallery Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {items.map((item, idx) => (
          <div
            key={item._id || idx}
            onClick={() => setLightboxIndex(idx)}
            className="group relative cursor-pointer overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-950 shadow-sm hover:shadow-2xl hover:border-brand-orange/50 transition-all duration-300 aspect-[4/3] flex items-center justify-center"
          >
            <img
              src={item.imageUrl}
              alt={item.title || `Site Development Photo ${idx + 1} - Brundavanam Kadthal`}
              width="400"
              height="300"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
              loading="lazy"
              decoding="async"
            />
            {/* Meaningful Caption & Hover Enlarge Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 pointer-events-none">
              <p className="text-xs font-semibold text-white leading-tight drop-shadow-md mb-2">
                {item.title}
              </p>
              <span className="text-[11px] font-bold text-white bg-brand-orange/95 px-3 py-1.5 rounded-lg inline-flex items-center gap-1.5 w-fit shadow-md">
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Enlarge Photo</span>
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Full-Screen High-Resolution Lightbox Modal */}
      <Lightbox
        items={items}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={() => setLightboxIndex(prev => (prev > 0 ? prev - 1 : items.length - 1))}
        onNext={() => setLightboxIndex(prev => (prev < items.length - 1 ? prev + 1 : 0))}
      />
    </div>
  );
}
