import React, { useState } from 'react';
import { Newspaper, Search, Calendar, User, ArrowRight, X, Share2, Facebook, Instagram } from 'lucide-react';
import { NEWS_ARTICLES } from '../data/clubData';
import { NewsArticle } from '../types';

export const NewsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticleModal, setActiveArticleModal] = useState<NewsArticle | null>(null);

  const categories = ['All', 'Match Report', 'Player Feature', 'Club Announcement', 'Community'];

  const filteredArticles = NEWS_ARTICLES.filter((art) => {
    const matchesCat = selectedCategory === 'All' || art.category === selectedCategory;
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          art.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-black uppercase tracking-widest">
          <Newspaper className="w-4 h-4 text-orange-400" />
          BOPISC Tiger Press
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
          News & <span className="text-orange-500">Match Reports</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base font-medium">
          Stay informed with official BOPISC match reports, player interviews, squad announcements, and community updates from Smallbone Park.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-slate-900/90 border border-slate-800 p-4 rounded-2xl">
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search news or match reports..."
            className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-orange-500"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-orange-500 text-slate-950 font-black shadow-md'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {filteredArticles.map((article) => (
          <div
            key={article.id}
            onClick={() => setActiveArticleModal(article)}
            className="bg-slate-900/90 border border-slate-800 hover:border-orange-500/40 rounded-3xl overflow-hidden transition-all transform hover:-translate-y-1 cursor-pointer group shadow-xl flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[16/9] relative overflow-hidden bg-slate-950">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-orange-400 text-[10px] font-black uppercase border border-orange-500/30">
                  {article.category}
                </span>
              </div>

              <div className="p-6 space-y-3">
                <div className="flex items-center gap-3 text-[11px] font-bold text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-orange-400" />
                    {article.date}
                  </span>
                  <span>•</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="text-lg font-black text-white group-hover:text-orange-400 transition-colors leading-snug">
                  {article.title}
                </h3>

                <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed">
                  {article.summary}
                </p>
              </div>
            </div>

            <div className="p-6 pt-0 border-t border-slate-800/80 flex items-center justify-between text-xs font-bold text-orange-400">
              <span>Read Full Article</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

      {/* Article Reader Modal */}
      {activeArticleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
          <div className="bg-slate-900 border border-orange-500/40 rounded-3xl w-full max-w-3xl overflow-hidden shadow-2xl relative my-8 text-slate-200">
            <button
              onClick={() => setActiveArticleModal(null)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-950/80 text-slate-300 hover:text-white border border-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[21/9] relative">
              <img
                src={activeArticleModal.image}
                alt={activeArticleModal.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
            </div>

            <div className="p-6 sm:p-8 space-y-6 max-h-[60vh] overflow-y-auto">
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-xs font-bold text-slate-400">
                  <span className="px-2.5 py-0.5 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30 font-black uppercase">
                    {activeArticleModal.category}
                  </span>
                  <span>{activeArticleModal.date}</span>
                  <span>•</span>
                  <span>By {activeArticleModal.author}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-black text-white uppercase leading-tight">
                  {activeArticleModal.title}
                </h2>
              </div>

              <div className="space-y-4 text-xs sm:text-sm text-slate-300 leading-relaxed font-medium border-t border-slate-800 pt-4">
                {activeArticleModal.content.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs font-bold">
                <span className="text-slate-400">Share this article:</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => alert(`Sharing link copied to clipboard!`)}
                    className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-orange-400 hover:text-white"
                  >
                    <Share2 className="w-4 h-4" />
                  </button>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-slate-950 border border-slate-800 text-orange-400 hover:text-white"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-950 border-t border-slate-800 text-center">
              <button
                onClick={() => setActiveArticleModal(null)}
                className="px-6 py-2 rounded-xl bg-orange-500 text-slate-950 font-black text-xs uppercase"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
