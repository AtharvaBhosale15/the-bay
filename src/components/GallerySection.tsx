import React, { useState } from 'react';
import { Image as ImageIcon, Video, Filter, X, Play } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/clubData';
import { GalleryItem } from '../types';

export const GallerySection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const categories = ['All', 'Match Action', 'Celebrations', 'Historical 1958+', 'Junior Academy', 'Community'];

  const filteredItems = GALLERY_ITEMS.filter(
    (item) => selectedCategory === 'All' || item.category === selectedCategory
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-black uppercase tracking-widest">
          <ImageIcon className="w-4 h-4 text-orange-400" />
          Club Archives & Action
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
          Photo & Video <span className="text-orange-500">Gallery</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base font-medium">
          Immerse yourself in BOPISC’s rich history from 1958 to present day. Experience matchday drama, trophy celebrations, and junior coaching camps.
        </p>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-orange-500 text-slate-950 font-black shadow-md'
                : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setActiveItem(item)}
            className="bg-slate-900/90 border border-slate-800 hover:border-orange-500/50 rounded-2xl overflow-hidden transition-all transform hover:-translate-y-1 cursor-pointer group shadow-xl relative"
          >
            <div className="aspect-[4/3] relative overflow-hidden bg-slate-950">
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-orange-400 text-[10px] font-black uppercase border border-orange-500/30">
                {item.category}
              </span>

              {item.type === 'video' && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-orange-500/90 text-slate-950 flex items-center justify-center shadow-2xl">
                    <Play className="w-6 h-6 fill-slate-950 ml-1" />
                  </div>
                </div>
              )}

              <div className="absolute bottom-3 left-3 right-3">
                <h3 className="text-sm font-bold text-white group-hover:text-orange-400 transition-colors line-clamp-1">
                  {item.title}
                </h3>
                <span className="text-[10px] text-slate-400">{item.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-lg">
          <div className="bg-slate-900 border border-orange-500/40 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl relative text-slate-200">
            <button
              onClick={() => setActiveItem(null)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-950 text-slate-300 hover:text-white border border-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/9] relative bg-black flex items-center justify-center">
              <img
                src={activeItem.url}
                alt={activeItem.title}
                className="max-h-full max-w-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="p-6 space-y-2 bg-slate-950">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-orange-400 uppercase">{activeItem.category}</span>
                <span className="text-slate-500">{activeItem.date}</span>
              </div>
              <h3 className="text-lg font-black text-white">{activeItem.title}</h3>
              <p className="text-xs text-slate-300">{activeItem.caption}</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
