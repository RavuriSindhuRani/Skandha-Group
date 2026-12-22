import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Calendar,
  Clock,
  User,
  ArrowLeft,
  Share2,
  Check,
  BookmarkCheck,
  ChevronDown,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { getBlogBySlug, getRelatedBlogs } from '../data/blogsData';
import BlogCard from '../components/BlogCard';

export default function BlogDetailPage({ settings }) {
  const { slug } = useParams();
  const navigate = useNavigate();
  const blog = getBlogBySlug(slug);

  const [copied, setCopied] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // Scroll to top on slug change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Reading progress tracker
  useEffect(() => {
    const handleScroll = () => {
      const el = document.documentElement;
      const totalHeight = el.scrollHeight - el.clientHeight;
      if (totalHeight > 0) {
        const currentProgress = (el.scrollTop / totalHeight) * 100;
        setScrollProgress(Math.min(100, Math.max(0, currentProgress)));
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!blog) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-20 text-center">
        <span className="text-brand-orange text-5xl font-serif mb-4">404</span>
        <h1 className="text-2xl sm:text-3xl font-bold font-serif text-slate-900 mb-3">
          Article Not Found
        </h1>
        <p className="text-slate-600 max-w-md mb-8">
          The requested real estate article or research brief may have moved or been updated.
        </p>
        <Link
          to="/blogs"
          className="inline-flex items-center gap-2 px-6 py-3 bg-brand-orange hover:bg-brand-orange-dark text-white text-sm font-semibold rounded-md shadow-md transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Blogs</span>
        </Link>
      </div>
    );
  }

  const relatedBlogs = getRelatedBlogs(blog.slug, 2);
  const currentUrl = typeof window !== 'undefined' ? window.location.href : `https://skandhagroups.co.in/blogs/${blog.slug}`;

  const handleCopyLink = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(currentUrl).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      });
    }
  };

  // Structured Data for Google (BlogPosting + BreadcrumbList + FAQPage)
  const articleSchema = {
    '@type': 'BlogPosting',
    '@id': `https://skandhagroups.co.in/blogs/${blog.slug}/#article`,
    headline: blog.title,
    description: blog.excerpt,
    datePublished: blog.dateIso,
    dateModified: blog.dateIso,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://skandhagroups.co.in/blogs/${blog.slug}/`
    },
    author: {
      '@type': 'Organization',
      name: 'Skandha Group',
      url: 'https://skandhagroups.co.in/'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Skandha Group',
      logo: {
        '@type': 'ImageObject',
        url: 'https://skandhagroups.co.in/assets/skandha_logo_official.png'
      }
    },
    image: [blog.ogImage]
  };

  const breadcrumbSchema = {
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
        name: 'Blogs',
        item: 'https://skandhagroups.co.in/blogs/'
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: blog.title,
        item: `https://skandhagroups.co.in/blogs/${blog.slug}/`
      }
    ]
  };

  const faqSchema = blog.faqs && blog.faqs.length > 0 ? {
    '@type': 'FAQPage',
    mainEntity: blog.faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  } : null;

  const combinedSchema = [articleSchema, breadcrumbSchema, faqSchema].filter(Boolean);

  // Markdown-like parser for content sections
  const renderFormattedContent = (rawText) => {
    const lines = rawText.trim().split('\n');
    const elements = [];
    let inTable = false;
    let tableRows = [];

    const flushTable = (key) => {
      if (tableRows.length > 0) {
        const headerRow = tableRows[0];
        const bodyRows = tableRows.slice(2); // Skip separator row
        elements.push(
          <div key={`table-${key}`} className="overflow-x-auto my-8 border border-slate-200 rounded-xl shadow-sm">
            <table className="w-full text-left text-sm text-slate-700 divide-y divide-slate-200">
              <thead className="bg-slate-50 text-xs uppercase font-bold text-slate-900 tracking-wider">
                <tr>
                  {headerRow.map((cell, cIdx) => (
                    <th key={cIdx} className="px-4 sm:px-6 py-3.5">
                      {cell.trim()}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {bodyRows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-slate-50/80 transition-colors">
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className="px-4 sm:px-6 py-3.5 font-medium">
                        {cell.trim()}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
        tableRows = [];
        inTable = false;
      }
    };

    lines.forEach((line, idx) => {
      const trimmed = line.trim();

      // Table line detection: starts and ends with |
      if (trimmed.startsWith('|') && trimmed.endsWith('|')) {
        inTable = true;
        const cells = trimmed.split('|').slice(1, -1);
        tableRows.push(cells);
        return;
      } else if (inTable) {
        flushTable(idx);
      }

      if (!trimmed) {
        return;
      }

      // H2 Heading
      if (trimmed.startsWith('## ')) {
        elements.push(
          <h2
            key={idx}
            className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-10 mb-4 pt-4 border-t border-slate-100 flex items-center gap-3"
          >
            <span className="w-2 h-7 bg-brand-orange rounded-full shrink-0" />
            <span>{trimmed.replace('## ', '')}</span>
          </h2>
        );
        return;
      }

      // H3 Heading
      if (trimmed.startsWith('### ')) {
        elements.push(
          <h3
            key={idx}
            className="font-serif text-xl sm:text-2xl font-bold text-slate-800 mt-6 mb-3"
          >
            {trimmed.replace('### ', '')}
          </h3>
        );
        return;
      }

      // Horizontal Rule
      if (trimmed === '---') {
        elements.push(
          <div key={idx} className="my-8 flex items-center justify-center gap-2">
            <span className="w-12 h-0.5 bg-brand-orange/40 rounded-full" />
            <span className="w-2.5 h-2.5 rounded-full bg-brand-orange" />
            <span className="w-12 h-0.5 bg-brand-orange/40 rounded-full" />
          </div>
        );
        return;
      }

      // Bullet points
      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
        const text = trimmed.substring(2);
        elements.push(
          <li key={idx} className="flex items-start gap-2.5 text-slate-700 leading-relaxed my-2 text-base">
            <span className="w-2 h-2 rounded-full bg-brand-orange mt-2 shrink-0" />
            <span>{parseInlineFormatting(text)}</span>
          </li>
        );
        return;
      }

      // Numbered list
      if (/^\d+\.\s/.test(trimmed)) {
        const num = trimmed.match(/^(\d+)\.\s/)[1];
        const text = trimmed.replace(/^\d+\.\s/, '');
        elements.push(
          <li key={idx} className="flex items-start gap-3 text-slate-700 leading-relaxed my-2.5 text-base">
            <span className="w-6 h-6 rounded-full bg-orange-100 text-brand-orange font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
              {num}
            </span>
            <span>{parseInlineFormatting(text)}</span>
          </li>
        );
        return;
      }

      // Standard Paragraph
      elements.push(
        <p key={idx} className="text-slate-700 leading-relaxed text-base sm:text-lg my-4">
          {parseInlineFormatting(trimmed)}
        </p>
      );
    });

    if (inTable) {
      flushTable('end');
    }

    return elements;
  };

  // Helper: Simple bold formatter for **text**
  const parseInlineFormatting = (text) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, pIdx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={pIdx} className="font-semibold text-slate-900">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  };

  return (
    <>
      <SEOHead
        title={`${blog.title} | Skandha Group Real Estate Blog`}
        description={blog.metaDescription || blog.excerpt}
        keywords={blog.keywords}
        canonical={`https://skandhagroups.co.in/blogs/${blog.slug}/`}
        ogImage={blog.ogImage}
        ogType="article"
        schema={combinedSchema}
      />

      {/* Reading Progress Indicator */}
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-brand-orange to-amber-500 z-50 transition-all duration-100 ease-out"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <article className="min-h-screen bg-slate-50/50 pb-20">
        {/* Top Header Bar */}
        <section className="bg-[#00040a] text-white pt-10 pb-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-radial-gradient from-brand-orange/10 via-transparent to-transparent opacity-40 pointer-events-none" />

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            {/* Breadcrumb Navigation */}
            <nav className="flex items-center gap-2 text-xs text-slate-400 mb-6 flex-wrap" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link to="/blogs" className="hover:text-white transition-colors">
                Blogs &amp; Insights
              </Link>
              <span>/</span>
              <span className="text-brand-orange truncate max-w-xs sm:max-w-md">
                {blog.category}
              </span>
            </nav>

            {/* Category Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-brand-orange text-white shadow-lg mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{blog.category}</span>
            </div>

            {/* Article Headline */}
            <h1 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
              {blog.title}
            </h1>

            {/* Subtitle */}
            {blog.subtitle && (
              <p className="mt-4 text-base sm:text-xl text-slate-300 leading-relaxed font-light">
                {blog.subtitle}
              </p>
            )}

            {/* Author & Publishing Metadata */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-8 pt-6 border-t border-white/10 text-xs sm:text-sm text-slate-300">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-brand-orange/20 border border-brand-orange flex items-center justify-center text-brand-orange font-bold text-xs">
                  SG
                </div>
                <div>
                  <p className="font-semibold text-white">{blog.author}</p>
                  <p className="text-[11px] text-slate-400">{blog.authorRole}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 text-slate-300">
                <Calendar className="w-4 h-4 text-brand-orange" />
                <span>{blog.publishedDate}</span>
              </div>

              <div className="flex items-center gap-2 text-slate-300">
                <Clock className="w-4 h-4 text-brand-orange" />
                <span>{blog.readTime}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Cover Image */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
          <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900 aspect-[16/9]">
            <img
              src={blog.coverImage}
              alt={blog.title}
              width="1200"
              height="675"
              loading="eager"
              fetchPriority="high"
              decoding="sync"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Main Content Body */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
          <div className="bg-white rounded-2xl p-6 sm:p-10 lg:p-12 shadow-sm border border-slate-200/80">
            {/* Key Highlights Callout Box */}
            {blog.highlights && blog.highlights.length > 0 && (
              <div className="bg-gradient-to-br from-orange-50/80 to-amber-50/60 border border-orange-200/70 rounded-2xl p-5 sm:p-7 mb-10 shadow-sm">
                <div className="flex items-center gap-2.5 mb-3 text-brand-orange font-serif font-bold text-lg">
                  <BookmarkCheck className="w-5 h-5 text-brand-orange" />
                  <span>Executive Takeaways</span>
                </div>
                <ul className="space-y-2.5">
                  {blog.highlights.map((item, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2.5 text-sm sm:text-base text-slate-800">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-orange mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Formatted Article Body */}
            <div className="prose prose-slate max-w-none">
              {renderFormattedContent(blog.content)}
            </div>

            {/* Social Share & Action Bar */}
            <div className="mt-12 pt-8 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <Share2 className="w-4 h-4 text-brand-orange" />
                <span>Share this Research:</span>
              </div>

              <div className="flex items-center gap-2">
                {/* WhatsApp Share */}
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`${blog.title} - Read more at: ${currentUrl}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-lg bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
                  title="Share on WhatsApp"
                >
                  WhatsApp
                </a>

                {/* Facebook Share */}
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-lg bg-[#1877F2] hover:bg-[#1466d3] text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
                  title="Share on Facebook"
                >
                  Facebook
                </a>

                {/* Twitter / X Share */}
                <a
                  href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(blog.title)}&url=${encodeURIComponent(currentUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-lg bg-black hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-sm"
                  title="Share on X"
                >
                  X
                </a>

                {/* Copy Link Button */}
                <button
                  onClick={handleCopyLink}
                  className="px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  title="Copy Article URL"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span className="text-emerald-700">Copied!</span>
                    </>
                  ) : (
                    <>
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Pillar Page Topic-Cluster Internal Links */}
            <div className="mt-10 p-5 sm:p-6 bg-orange-50/70 border border-orange-200 rounded-xl">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-orange mb-2">
                Explore Sanctioned Open Plots
              </p>
              <p className="text-sm text-slate-700 leading-relaxed">
                Looking for clear-title land in South Hyderabad? Explore our{' '}
                <Link to="/open-plots-near-future-city" className="text-brand-orange font-semibold hover:underline">
                  DTCP-approved open plots near Future City
                </Link>
                , check{' '}
                <Link to="/open-plots-in-kadthal" className="text-brand-orange font-semibold hover:underline">
                  open plots in Kadthal
                </Link>
                , compare{' '}
                <Link to="/plots-on-srisailam-highway" className="text-brand-orange font-semibold hover:underline">
                  plots on Srisailam Highway (NH-765)
                </Link>
                , or view the{' '}
                <Link to="/brundavanam-kadthal" className="text-brand-orange font-semibold hover:underline">
                  Brundavanam venture in Kadthal
                </Link>
                {' '}(DTCP TLP NO. 87/2024/H | TS RERA PO2400009081).
              </p>
            </div>

            {/* Interactive FAQs Accordion (If Present) */}
            {blog.faqs && blog.faqs.length > 0 && (
              <div className="mt-14 pt-8 border-t border-slate-200">
                <div className="flex items-center gap-2 mb-6">
                  <ShieldCheck className="w-5 h-5 text-brand-orange" />
                  <h3 className="font-serif text-2xl font-bold text-slate-900">
                    Frequently Asked Questions
                  </h3>
                </div>

                <div className="space-y-3">
                  {blog.faqs.map((faq, fIdx) => {
                    const isOpen = openFaqIndex === fIdx;
                    return (
                      <div
                        key={fIdx}
                        className="border border-slate-200 rounded-xl overflow-hidden transition-all duration-200"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(isOpen ? -1 : fIdx)}
                          className="w-full text-left px-5 py-4 bg-slate-50 hover:bg-orange-50/50 flex items-center justify-between gap-4 transition-colors font-serif font-bold text-slate-900 text-base"
                        >
                          <span>{faq.question}</span>
                          <ChevronDown
                            className={`w-5 h-5 text-brand-orange shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-5 py-4 bg-white text-slate-700 text-sm leading-relaxed border-t border-slate-100">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Articles Section */}
        {relatedBlogs.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-12 border-t border-slate-200">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-orange">
                  Expand Your Knowledge
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
                  Related Real Estate Articles
                </h2>
              </div>

              <Link
                to="/blogs"
                className="hidden sm:inline-flex items-center gap-1.5 text-sm font-bold text-brand-orange hover:text-brand-orange-dark transition-colors"
              >
                <span>View All Articles</span>
                <span>→</span>
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {relatedBlogs.map(rBlog => (
                <BlogCard key={rBlog.id} blog={rBlog} />
              ))}
            </div>

            <div className="mt-8 text-center sm:hidden">
              <Link
                to="/blogs"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-orange hover:text-brand-orange-dark transition-colors"
              >
                <span>View All Articles</span>
                <span>→</span>
              </Link>
            </div>
          </section>
        )}
      </article>
    </>
  );
}
