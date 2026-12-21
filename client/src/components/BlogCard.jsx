import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Calendar, ArrowRight, User } from 'lucide-react';

export default function BlogCard({ blog, featured = false }) {
  if (!blog) return null;

  return (
    <article
      className={`group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col hover:-translate-y-1.5 ${
        featured ? 'lg:col-span-2 lg:grid lg:grid-cols-12 lg:items-center' : ''
      }`}
    >
      {/* Thumbnail Container */}
      <div
        className={`relative overflow-hidden bg-slate-900 ${
          featured ? 'lg:col-span-6 h-64 sm:h-80 lg:h-full' : 'h-52 sm:h-56'
        }`}
      >
        <img
          src={blog.coverImage}
          alt={blog.title}
          width="600"
          height="340"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

        {/* Category Pill Over Image */}
        <div className="absolute top-3.5 left-3.5">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase bg-brand-orange text-white shadow-md">
            {blog.category}
          </span>
        </div>

        {/* Reading Time Tag */}
        <div className="absolute bottom-3.5 right-3.5">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-black/60 backdrop-blur-md text-white border border-white/20">
            <Clock className="w-3.5 h-3.5 text-brand-orange" />
            <span>{blog.readTime}</span>
          </span>
        </div>
      </div>

      {/* Content Container */}
      <div
        className={`p-5 sm:p-6 flex flex-col justify-between flex-1 ${
          featured ? 'lg:col-span-6 lg:p-8' : ''
        }`}
      >
        <div>
          {/* Metadata Row: Date & Author */}
          <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-brand-orange" />
              <span>{blog.publishedDate}</span>
            </span>
            <span className="w-1 h-1 rounded-full bg-slate-300" />
            <span className="inline-flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-slate-400" />
              <span>{blog.author}</span>
            </span>
          </div>

          {/* Title */}
          <h3
            className={`font-serif font-bold text-slate-900 group-hover:text-brand-orange transition-colors duration-200 line-clamp-2 ${
              featured ? 'text-xl sm:text-2xl lg:text-3xl leading-snug' : 'text-lg sm:text-xl leading-snug'
            }`}
          >
            <Link to={`/blogs/${blog.slug}`}>
              {blog.title}
            </Link>
          </h3>

          {/* Excerpt */}
          <p className="mt-3 text-sm text-slate-600 line-clamp-3 leading-relaxed">
            {blog.excerpt}
          </p>

          {/* Tags */}
          {blog.tags && blog.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-4">
              {blog.tags.slice(0, 3).map((tag, idx) => (
                <span
                  key={idx}
                  className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-100 text-slate-600 hover:bg-orange-50 hover:text-brand-orange transition-colors"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Read More Button */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
          <Link
            to={`/blogs/${blog.slug}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-brand-orange group-hover:text-brand-orange-dark transition-colors"
          >
            <span>Read Full Article</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
          </Link>

          <span className="text-xs text-slate-400">
            Verified Insights
          </span>
        </div>
      </div>
    </article>
  );
}
