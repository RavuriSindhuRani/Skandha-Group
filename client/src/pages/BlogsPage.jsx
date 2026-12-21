import React, { useState, useMemo } from 'react';
import {
  Search,
  Sparkles,
  BookOpen,
  Filter
} from 'lucide-react';
import SEOHead from '../components/SEOHead';
import { BLOGS_DATA, getAllCategories } from '../data/blogsData';
import BlogCard from '../components/BlogCard';

export default function BlogsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Topics');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = useMemo(() => getAllCategories(), []);

  // Filtered blogs based on search query and category tab
  const filteredBlogs = useMemo(() => {
    return BLOGS_DATA.filter((blog) => {
      const matchesCategory =
        selectedCategory === 'All Topics' || blog.category === selectedCategory;

      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase().trim();
      const inTitle = blog.title.toLowerCase().includes(q);
      const inExcerpt = blog.excerpt.toLowerCase().includes(q);
      const inTags = blog.tags?.some(tag => tag.toLowerCase().includes(q));
      const inCategory = blog.category.toLowerCase().includes(q);

      return inTitle || inExcerpt || inTags || inCategory;
    });
  }, [selectedCategory, searchQuery]);

  // Structured Data Schema for Blogs Index Page (CollectionPage + BreadcrumbList)
  const collectionSchema = {
    '@type': 'CollectionPage',
    '@id': 'https://skandhagroups.co.in/blogs/#webpage',
    url: 'https://skandhagroups.co.in/blogs/',
    name: 'Real Estate Blogs & Market Insights | Skandha Group',
    description: 'Expert real estate guides, market trends, and investment analysis on Srisailam Highway, Kadthal open plots, Telangana Future City, and DTCP approvals.',
    publisher: {
      '@type': 'Organization',
      name: 'Skandha Group',
      url: 'https://skandhagroups.co.in/',
      logo: 'https://skandhagroups.co.in/assets/skandha_logo_official.png'
    },
    hasPart: BLOGS_DATA.map(blog => ({
      '@type': 'BlogPosting',
      headline: blog.title,
      url: `https://skandhagroups.co.in/blogs/${blog.slug}/`,
      datePublished: blog.dateIso,
      image: blog.ogImage
    }))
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
        name: 'Blogs & Insights',
        item: 'https://skandhagroups.co.in/blogs/'
      }
    ]
  };

  return (
    <>
      <SEOHead
        title="Real Estate Blogs & Market Insights | Skandha Group Kadthal"
        description="Read comprehensive real estate research on Srisailam Highway (NH-765), Kadthal DTCP approved open plots, and Telangana Future City growth by Skandha Group."
        keywords="sresailam high way, kadthal, future city, DTCP approved, Skandha groups, open plots in kadthal, residential villa plots, telangana future city plots, srisailam highway real estate, TS RERA approved open plots, brundavanam kadthal"
        canonical="https://skandhagroups.co.in/blogs/"
        ogImage="https://skandhagroups.co.in/assets/brundavanam_boulevard.webp"
        ogType="website"
        schema={[collectionSchema, breadcrumbSchema]}
      />

      <div className="min-h-screen bg-slate-50/60 pb-20">
        {/* Luxury Hero Banner */}
        <section className="bg-[#00040a] text-white pt-16 pb-20 relative overflow-hidden">
          {/* Subtle Ambient Glows */}
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-brand-orange/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-72 h-72 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            {/* Header Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-brand-orange border border-white/15 backdrop-blur-md mb-5 shadow-lg">
              <Sparkles className="w-3.5 h-3.5 text-brand-orange" />
              <span>Real Estate Knowledge &amp; Research Desk</span>
            </div>

            {/* H1 Heading */}
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight max-w-4xl mx-auto">
              Hyderabad Real Estate Insights &amp; Investment Guides
            </h1>

            {/* Subheading */}
            <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed font-light">
              Deep, factual analysis on Srisailam Highway (NH-765), Kadthal residential open plots, Telangana Future City mega development, and DTCP &amp; TS RERA approvals.
            </p>

            {/* Search Input Bar */}
            <div className="mt-8 max-w-2xl mx-auto">
              <div className="relative flex items-center">
                <Search className="w-5 h-5 text-slate-400 absolute left-4 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search articles by location, highway, DTCP rules, Future City..."
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-slate-400 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-brand-orange focus:border-transparent backdrop-blur-md transition-all shadow-inner"
                  aria-label="Search real estate articles"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3.5 text-xs text-slate-400 hover:text-white px-2 py-1 rounded bg-white/10 transition-colors"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            {/* Quick Stat Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto mt-12 pt-8 border-t border-white/10 text-center">
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-brand-orange">NH-765</p>
                <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">Srisailam Highway</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-brand-orange">~30,000 Ac</p>
                <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">Telangana Future City</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-brand-orange">100%</p>
                <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">DTCP &amp; TS RERA</p>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-bold text-brand-orange">Kadthal</p>
                <p className="text-xs text-slate-400 mt-1 uppercase tracking-wider">High Growth Hub</p>
              </div>
            </div>
          </div>
        </section>

        {/* Category Filter Tabs */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 relative z-20">
          <div className="bg-white rounded-2xl p-2.5 sm:p-3 shadow-md border border-slate-200/80 flex items-center justify-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 pl-3 pr-2 hidden sm:inline-flex items-center gap-1.5 shrink-0">
              <Filter className="w-3.5 h-3.5 text-brand-orange" />
              <span>Topics:</span>
            </span>

            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap transition-all duration-200 ${
                    isActive
                      ? 'bg-brand-orange text-white shadow-md'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </section>

        {/* Articles Grid Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-6 bg-brand-orange rounded-full" />
              <h2 className="font-serif text-xl sm:text-2xl font-bold text-slate-900">
                {selectedCategory === 'All Topics' ? 'Featured Real Estate Guides' : `${selectedCategory} Guides`}
              </h2>
            </div>

            <span className="text-xs sm:text-sm text-slate-500 font-medium">
              Showing {filteredBlogs.length} {filteredBlogs.length === 1 ? 'article' : 'articles'}
            </span>
          </div>

          {filteredBlogs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {filteredBlogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 shadow-sm max-w-xl mx-auto my-12">
              <BookOpen className="w-12 h-12 text-brand-orange mx-auto mb-4 opacity-75" />
              <h3 className="font-serif text-xl font-bold text-slate-900 mb-2">
                No matching articles found
              </h3>
              <p className="text-sm text-slate-600 mb-6">
                We couldn&apos;t find any articles matching &quot;{searchQuery}&quot; in {selectedCategory}. Try searching for &quot;Srisailam&quot;, &quot;Kadthal&quot;, &quot;DTCP&quot;, or &quot;Future City&quot;.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All Topics');
                }}
                className="px-5 py-2.5 rounded-lg bg-brand-orange text-white text-xs font-bold uppercase tracking-wider hover:bg-brand-orange-dark transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </section>
      </div>
    </>
  );
}
