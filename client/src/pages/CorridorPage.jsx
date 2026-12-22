import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  ShieldCheck,
  MapPin,
  CheckCircle2,
  Calendar,
  ArrowRight,
  Phone,
  Clock,
  Layers,
  ChevronDown,
  Sparkles,
  ExternalLink,
  Trees
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import EnquiryModal from '../components/EnquiryModal';
import { submitLead, trackActivityEvent } from '../api/client';
import { CORRIDOR_DATA } from '../data/corridorData';

export default function CorridorPage({ slug, settings }) {
  const data = CORRIDOR_DATA[slug];

  // Form states for in-page site visit booking
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' });
  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  if (!data) {
    return <Navigate to="/" replace />;
  }

  const phone = (settings && settings.whatsappNumber) || '919100031199';
  const displayPhone = '+91 91000 31199';

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setFormError('Please provide your name and phone number.');
      return;
    }
    setFormLoading(true);
    setFormError('');
    try {
      await submitLead({
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        source: `corridor_${slug}`,
        notes: `Interested in ${data.primaryKeyword} (${data.title})`
      });
      trackActivityEvent('lead_generated', null, {
        corridor: slug,
        page: window.location.pathname
      });
      setFormSuccess(true);
      setFormData({ name: '', phone: '', email: '' });
    } catch (err) {
      setFormError('Failed to submit. Please call us directly at ' + displayPhone);
    } finally {
      setFormLoading(false);
    }
  };

  // Structured Data Schemas (RealEstateListing + LocalBusiness + Place + BreadcrumbList + FAQPage)
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'RealEstateListing',
      '@id': `https://skandhagroups.co.in/${data.slug}/#listing`,
      name: `${data.heroTitle} — Brundavanam by Skandha Groups`,
      description: data.metaDescription,
      url: `https://skandhagroups.co.in/${data.slug}/`,
      datePosted: '2026-11-01',
      image: `https://skandhagroups.co.in${data.heroImage}`,
      offeredBy: {
        '@type': 'LocalBusiness',
        name: 'Skandha Groups',
        telephone: '+919100031199',
        email: 'contact@skandhagroup.com',
        url: 'https://skandhagroups.co.in/',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '# 8-7-91/17/1, 4th Floor Bata Building, Beside Naveena Hospital, Main Road, Hastinapuram',
          addressLocality: 'Hyderabad',
          addressRegion: 'Telangana',
          postalCode: '500079',
          addressCountry: 'IN'
        }
      },
      additionalProperty: [
        { '@type': 'PropertyValue', name: 'DTCP Sanction Order', value: 'TLP NO. 87/2024/H' },
        { '@type': 'PropertyValue', name: 'TS RERA Registration', value: 'PO2400009081' }
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Place',
      name: data.primaryKeyword,
      description: data.metaDescription,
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
      }
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://skandhagroups.co.in/'
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: data.heroTitle,
          item: `https://skandhagroups.co.in/${data.slug}/`
        }
      ]
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: data.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a
        }
      }))
    }
  ];

  // Sister corridors for cross-linking
  const sisterCorridors = Object.values(CORRIDOR_DATA).filter((c) => c.slug !== slug);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* 1. SEO Head Injection */}
      <SEOHead
        title={data.title}
        description={data.metaDescription}
        keywords={data.keywords}
        canonical={`https://skandhagroups.co.in/${data.slug}/`}
        ogImage={`https://skandhagroups.co.in${data.heroImage}`}
        ogType="website"
        schema={schemas}
      />

      {/* 2. Hero Section */}
      <section className="relative bg-[#071326] text-white overflow-hidden py-16 sm:py-24 border-b border-[#0d223f]">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25 mix-blend-luminosity pointer-events-none"
          style={{ backgroundImage: `url('${data.heroImage}')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071326] via-[#071326]/90 to-transparent" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs font-medium text-slate-300 mb-6" aria-label="Breadcrumb">
            <Link to="/" className="hover:text-brand-orange transition-colors">Home</Link>
            <span>/</span>
            <span className="text-brand-orange">{data.heroTitle}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Copy (7 cols) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-orange/20 border border-brand-orange/40 text-brand-orange text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{data.heroBadge}</span>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
                {data.heroTitle}
              </h1>

              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                {data.heroSubtitle}
              </p>

              {/* Stat Chips */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                {data.stats.map((s, idx) => (
                  <div key={idx} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-3">
                    <p className="text-[11px] uppercase tracking-wider text-slate-300">{s.label}</p>
                    <p className="text-sm sm:text-base font-bold text-white mt-1">{s.value}</p>
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-4">
                <a
                  href={`tel:${phone}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-brand-orange hover:bg-brand-orange-dark text-white font-bold text-sm transition-all shadow-lg shadow-orange-500/25 active:scale-95"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {displayPhone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-white/10 hover:bg-white/20 text-white font-semibold text-sm border border-white/20 transition-all active:scale-95"
                >
                  <Calendar className="w-4 h-4 text-brand-orange" />
                  <span>Book Free Site Visit</span>
                </button>
                <Link
                  to="/plots"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-200 hover:text-brand-orange transition-colors"
                >
                  <span>Interactive Plot Map</span>
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Quick Inquiry Card on Hero Right (5 cols) */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-xl shadow-2xl p-6 sm:p-8 text-slate-900 border border-slate-100">
                <div className="border-b border-slate-100 pb-4 mb-5">
                  <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">Instant Consultation</span>
                  <h2 className="text-xl font-bold font-serif text-slate-900 mt-1">Book a Site Visit</h2>
                  <p className="text-xs text-slate-500 mt-0.5">Explore {data.primaryKeyword} with complimentary cab pickup & drop.</p>
                </div>

                {formSuccess ? (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-5 text-center space-y-2">
                    <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                    <h3 className="font-bold text-emerald-900 text-sm">Site Visit Request Received!</h3>
                    <p className="text-xs text-emerald-700">Our senior property consultant will call you shortly to confirm your preferred schedule.</p>
                  </div>
                ) : (
                  <form onSubmit={handleFormSubmit} className="space-y-4">
                    {formError && (
                      <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded p-2">
                        {formError}
                      </div>
                    )}
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Your name"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-brand-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="10-digit mobile number"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-brand-orange"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Email (Optional)</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="yourname@gmail.com"
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm focus:outline-none focus:border-brand-orange"
                      />
                    </div>
                    <button
                      type="submit"
                      disabled={formLoading}
                      className="w-full py-3 rounded-lg bg-brand-orange hover:bg-brand-orange-dark text-white font-bold text-sm tracking-wide transition-all shadow-md active:scale-98 disabled:opacity-50"
                    >
                      {formLoading ? 'Submitting...' : 'Schedule Site Visit Now'}
                    </button>
                    <p className="text-[11px] text-slate-400 text-center">
                      100% Privacy Guaranteed. No spam. Direct developer communication.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Strategic Overview Section */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">Strategic Location Advantage</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 leading-snug">
              {data.overview.heading}
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed text-sm sm:text-base">
              {data.overview.paragraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <Link
                to="/project"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold transition-colors"
              >
                <span>View Brundavanam Layout Details</span>
                <ArrowRight className="w-4 h-4 text-brand-orange" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-white border border-slate-300 hover:border-brand-orange text-slate-700 text-sm font-semibold transition-colors"
              >
                <span>Contact Office in Hastinapuram</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200">
              <img
                src={data.heroImage}
                alt={data.primaryKeyword}
                width="600"
                height="450"
                className="w-full h-80 sm:h-96 object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-6">
                <div className="text-white space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-brand-orange text-[11px] font-bold uppercase tracking-wide">
                    DTCP TLP 87/2024/H
                  </div>
                  <h3 className="font-serif text-lg font-bold">Brundavanam Venture</h3>
                  <p className="text-xs text-slate-200">Premium gated layout with 40ft &amp; 33ft BT roads in Kadthal corridor.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Core Features Grid */}
      <section className="bg-white py-16 sm:py-20 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">Layout Infrastructure</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Engineered for Quality, Security &amp; Long-Term Capital Growth
            </h2>
            <p className="text-sm text-slate-500 mt-2">
              Every plotted layout by Skandha Groups conforms to strict DTCP sanctioned norms and 100% Vasthu compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {data.keyFeatures.map((feat, idx) => (
              <div
                key={idx}
                className="bg-slate-50 rounded-xl p-6 border border-slate-200/80 hover:border-brand-orange/50 transition-all hover:shadow-md space-y-3"
              >
                <div className="w-10 h-10 rounded-lg bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-slate-900 text-base">{feat.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Connectivity & Proximity Table */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#071326] text-white rounded-2xl p-8 sm:p-12 shadow-xl border border-[#0d223f]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">Rapid Commuting</span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Transit Times to Major Hubs
              </h2>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Positioned in South Hyderabad’s prime arterial network, offering signal-free access to Outer Ring Road, Airport, IT and industrial corridors.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-brand-orange hover:bg-brand-orange-dark text-white font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Request Route Map &amp; Brochure</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {data.connectivity.map((c, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3.5 rounded-lg bg-white/5 border border-white/10"
                  >
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-brand-orange shrink-0" />
                      <span className="text-xs sm:text-sm font-medium text-slate-200">{c.landmark}</span>
                    </div>
                    <span className="text-xs font-bold text-brand-orange shrink-0 ml-2">{c.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Frequently Asked Questions (Accordion) */}
      <section className="bg-white py-16 sm:py-20 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">Frequently Asked Questions</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              Frequently Asked Questions About {data.primaryKeyword}
            </h2>
          </div>

          <div className="space-y-3">
            {data.faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="border border-slate-200 rounded-lg overflow-hidden transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between p-4 sm:p-5 text-left bg-slate-50 hover:bg-slate-100/80 transition-colors"
                  >
                    <span className="font-semibold text-slate-900 text-sm sm:text-base pr-4">{faq.q}</span>
                    <ChevronDown className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-brand-orange' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="p-4 sm:p-5 bg-white text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-200">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Sister Corridor Internal Linking (SEO Topical Cluster) */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">Explore Other Growth Corridors</span>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900 mt-1">
            More Plotted Land Opportunities by Skandha Groups
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sisterCorridors.map((sister) => (
            <Link
              key={sister.slug}
              to={`/${sister.slug}`}
              className="group bg-white rounded-xl p-6 border border-slate-200 hover:border-brand-orange transition-all hover:shadow-md flex items-center justify-between"
            >
              <div className="space-y-1 pr-4">
                <span className="text-[11px] font-bold text-brand-orange uppercase tracking-wider">{sister.heroBadge}</span>
                <h3 className="font-bold text-slate-900 group-hover:text-brand-orange transition-colors text-base sm:text-lg">
                  {sister.primaryKeyword}
                </h3>
                <p className="text-xs text-slate-500 line-clamp-1">{sister.metaDescription}</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-100 group-hover:bg-brand-orange group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                <ArrowRight className="w-4 h-4" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Modal */}
      {isModalOpen && (
        <EnquiryModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          defaultNotes={`Inquiry from ${data.primaryKeyword} landing page`}
        />
      )}
    </div>
  );
}
