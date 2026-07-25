import React, { useState } from 'react';
import { BLOG_POSTS } from '../data/mockData';
import { BlogPost } from '../types';
import { Clock, User, ArrowRight, X, BookOpen, Sparkles } from 'lucide-react';

export const BlogSection: React.FC = () => {
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);

  return (
    <section className="py-16 bg-[#FAFAFA]" id="blog">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center space-y-3 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-[#2E7D32] text-xs font-semibold">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Stories &amp; Guides</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 font-[#Poppins,sans-serif] tracking-tight">
            The GreenLeaf Journal
          </h2>
          <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
            Coffee brewing tips, artisan sourdough secrets, and seasonal recipes straight from our baristas and bakers.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="aspect-[16/10] bg-stone-100 overflow-hidden relative">
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 left-3 bg-stone-900/80 backdrop-blur-sm text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-lg">
                    {post.category}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center gap-3 text-[11px] text-stone-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#2E7D32]" />
                      {post.readTime}
                    </span>
                    <span>•</span>
                    <span>{post.date}</span>
                  </div>

                  <h3 className="font-bold text-lg text-stone-900 group-hover:text-[#2E7D32] transition-colors line-clamp-2">
                    {post.title}
                  </h3>

                  <p className="text-stone-600 text-xs line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center justify-between border-t border-stone-100 mt-4">
                <span className="text-xs font-semibold text-stone-700">{post.author}</span>
                <button
                  onClick={() => setActiveArticle(post)}
                  className="text-xs font-bold text-[#2E7D32] hover:text-[#236328] flex items-center gap-1 group-hover:translate-x-1 transition-transform"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Article Reader Modal */}
        {activeArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-stone-950/70 backdrop-blur-sm animate-fadeIn">
            <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-stone-200 space-y-6 relative">
              <button
                onClick={() => setActiveArticle(null)}
                className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-emerald-100 text-[#2E7D32] text-xs font-bold">
                  {activeArticle.category}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 font-[#Poppins,sans-serif]">
                  {activeArticle.title}
                </h2>
                <div className="flex items-center gap-3 text-xs text-stone-500">
                  <span className="font-bold text-stone-800">{activeArticle.author} ({activeArticle.authorRole})</span>
                  <span>•</span>
                  <span>{activeArticle.date}</span>
                  <span>•</span>
                  <span>{activeArticle.readTime}</span>
                </div>
              </div>

              <div className="aspect-[16/9] bg-stone-100 rounded-2xl overflow-hidden">
                <img
                  src={activeArticle.imageUrl}
                  alt={activeArticle.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-4 text-stone-700 text-sm leading-relaxed border-t border-stone-100 pt-4">
                {activeArticle.content.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                <div className="flex gap-1.5 flex-wrap">
                  {activeArticle.tags.map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded-lg bg-stone-100 text-stone-600 text-[11px]">
                      #{t}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => setActiveArticle(null)}
                  className="px-4 py-2 rounded-xl bg-stone-900 text-white text-xs font-bold hover:bg-stone-800 transition-colors"
                >
                  Close Article
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
