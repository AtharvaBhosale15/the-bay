import React, { useState } from 'react';
import { 
  Instagram, 
  Facebook, 
  Youtube, 
  Send, 
  Sparkles, 
  ExternalLink, 
  Heart, 
  MessageCircle, 
  Share2, 
  Check, 
  Copy, 
  Play, 
  TrendingUp, 
  Radio, 
  Video, 
  Image as ImageIcon 
} from 'lucide-react';

export const SocialMediaSection: React.FC = () => {
  const [copiedHandle, setCopiedHandle] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'reels' | 'highlights' | 'photos'>('all');

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHandle(text);
    setTimeout(() => setCopiedHandle(null), 2500);
  };

  const platforms = [
    {
      id: 'instagram',
      name: 'Instagram',
      handle: '@bopisc_cricket',
      followers: '14.2K Followers',
      status: 'Daily Updates',
      color: 'from-amber-500 via-rose-500 to-purple-600',
      badgeBg: 'bg-rose-500/10 text-rose-400 border-rose-500/30',
      buttonBg: 'bg-gradient-to-r from-amber-500 via-rose-500 to-purple-600 hover:opacity-95 text-white shadow-lg shadow-rose-500/20',
      icon: <Instagram className="w-6 h-6 text-white" />,
      url: 'https://instagram.com',
      description: 'Daily training reels, matchday action shots, player celebrations, and live story updates from Smallbone Park.',
      latestPost: {
        title: '🔥 135km/h Yorker Stumps Flying!',
        type: 'Reel',
        views: '28.4K Views',
        likes: '3.1K'
      }
    },
    {
      id: 'facebook',
      name: 'Facebook',
      handle: '@BOPIndianSportsClub',
      followers: '8.5K Page Likes',
      status: 'Official Club Hub',
      color: 'from-blue-600 to-indigo-700',
      badgeBg: 'bg-blue-500/10 text-blue-400 border-blue-500/30',
      buttonBg: 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20',
      icon: <Facebook className="w-6 h-6 text-white" />,
      url: 'https://facebook.com',
      description: 'Full HD match photo albums, executive announcements, junior academy updates, and community event listings.',
      latestPost: {
        title: '🏏 Premier T20 Victory vs Otumoetai',
        type: 'Photo Album',
        views: '48 Photos',
        likes: '1.2K'
      }
    },
    {
      id: 'youtube',
      name: 'YouTube',
      handle: '@BOPISCTigers',
      followers: '3.4K Subscribers',
      status: 'HD Stream Channel',
      color: 'from-red-600 to-rose-700',
      badgeBg: 'bg-red-500/10 text-red-400 border-red-500/30',
      buttonBg: 'bg-red-600 hover:bg-red-500 text-white shadow-lg shadow-red-600/20',
      icon: <Youtube className="w-6 h-6 text-white" />,
      url: 'https://youtube.com',
      description: 'Full match highlights, player profile interviews, century celebrations, and live-streamed home games.',
      latestPost: {
        title: '▶️ BOPISC vs Cadets CC Match Highlights',
        type: 'Video',
        views: '12.8K Views',
        likes: '980'
      }
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp Channel',
      handle: 'BOPISC Live Score Alerts',
      followers: '1.8K Members',
      status: 'Instant Scores',
      color: 'from-emerald-500 to-teal-700',
      badgeBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
      buttonBg: 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20',
      icon: <Send className="w-6 h-6 text-white" />,
      url: 'https://whatsapp.com',
      description: 'Receive real-time Saturday score alerts, pitch inspection reports, team selections, and rain delay notifications.',
      latestPost: {
        title: '⚡ Saturday 12-Member Squad Confirmed',
        type: 'Broadcast',
        views: '1.8K Delivered',
        likes: '540'
      }
    }
  ];

  const socialFeed = [
    {
      id: 1,
      platform: 'instagram',
      author: 'bopisc_cricket',
      avatar: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=200',
      time: '2 hours ago',
      category: 'reels',
      image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800',
      title: 'Bharat Popli smoking an effortless cover drive for 6 at Smallbone Park! 🏏🔥',
      likes: '1,420',
      comments: '88',
      type: 'Reel 🎥'
    },
    {
      id: 2,
      platform: 'youtube',
      author: 'BOPISCTigers',
      avatar: 'https://images.unsplash.com/photo-1589487391730-58f20eb2c308?auto=format&fit=crop&q=80&w=200',
      time: '1 day ago',
      category: 'highlights',
      image: 'https://images.unsplash.com/photo-1589487391730-58f20eb2c308?auto=format&fit=crop&q=80&w=800',
      title: 'MATCH HIGHLIGHTS: Fast bowling clinic by Gagan Sandhu (5/38)! 💥',
      likes: '2,150',
      comments: '134',
      type: 'HD Video ▶️'
    },
    {
      id: 3,
      platform: 'facebook',
      author: 'BOPIndianSportsClub',
      avatar: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&q=80&w=200',
      time: '2 days ago',
      category: 'photos',
      image: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?auto=format&fit=crop&q=80&w=800',
      title: 'Wicketkeeper Lovely Sandhu with 4 sharp catches behind the stumps! 🧤⚡',
      likes: '940',
      comments: '52',
      type: 'Album 📸'
    },
    {
      id: 4,
      platform: 'instagram',
      author: 'bopisc_cricket',
      avatar: 'https://images.unsplash.com/photo-1593341646782-e0b495cffd6d?auto=format&fit=crop&q=80&w=200',
      time: '3 days ago',
      category: 'reels',
      image: 'https://images.unsplash.com/photo-1593341646782-e0b495cffd6d?auto=format&fit=crop&q=80&w=800',
      title: 'Captain GS Gagan guiding the boys through a high-intensity session 🐅🇳🇿',
      likes: '1,890',
      comments: '102',
      type: 'Reel 🎥'
    }
  ];

  const filteredFeed = activeFilter === 'all' 
    ? socialFeed 
    : socialFeed.filter(item => item.category === activeFilter);

  return (
    <section id="social" className="py-16 sm:py-24 bg-slate-950 text-white relative overflow-hidden">
      {/* Background Decorative Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-orange-500/5 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-rose-500/5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-orange-500/20 via-rose-500/20 to-amber-500/20 border border-orange-500/30 text-orange-400 text-xs font-black uppercase tracking-widest">
            <Radio className="w-3.5 h-3.5 animate-pulse text-orange-400" />
            BOPISC Digital Arena • Follow The Tigers
          </div>

          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white leading-tight">
            Follow <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-400 to-rose-400">BOPISC Online</span>
          </h2>

          <p className="text-slate-300 text-sm sm:text-base font-medium leading-relaxed">
            Stay plugged into Rotorua’s premier cricket franchise! Stream live match highlights, explore full photo galleries, catch viral reels, and receive instant ball-by-ball score updates.
          </p>
        </div>

        {/* 4 Main Platform Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {platforms.map((p) => (
            <div
              key={p.id}
              className="bg-slate-900/90 border border-slate-800 hover:border-slate-700 rounded-3xl p-5 sm:p-6 flex flex-col justify-between space-y-5 transition-all duration-300 hover:-translate-y-1.5 shadow-xl hover:shadow-2xl relative group overflow-hidden"
            >
              {/* Subtle top color gradient bar */}
              <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${p.color}`} />

              <div className="space-y-4">
                {/* Platform Icon & Status Badge */}
                <div className="flex items-center justify-between gap-2">
                  <div className={`p-3 rounded-2xl bg-gradient-to-br ${p.color} shadow-md`}>
                    {p.icon}
                  </div>
                  <span className={`px-2.5 py-1 rounded-full border text-[10px] font-black uppercase tracking-wider ${p.badgeBg}`}>
                    {p.status}
                  </span>
                </div>

                {/* Handle & Title */}
                <div>
                  <h3 className="text-lg font-black text-white uppercase flex items-center gap-1.5">
                    {p.name}
                  </h3>
                  <span className="text-xs font-bold text-orange-400">{p.handle}</span>
                  <div className="text-[11px] font-extrabold text-slate-300 mt-0.5">{p.followers}</div>
                </div>

                {/* Platform Bio */}
                <p className="text-xs text-slate-400 leading-relaxed font-normal">
                  {p.description}
                </p>

                {/* Latest Post Snippet */}
                <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-1">
                  <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest flex items-center justify-between">
                    <span>Recent Upload</span>
                    <span className="text-orange-400 font-bold">{p.latestPost.type}</span>
                  </span>
                  <p className="text-xs font-bold text-white truncate">{p.latestPost.title}</p>
                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-0.5 font-medium">
                    <span>{p.latestPost.views}</span>
                    <span className="flex items-center gap-1 text-rose-400">
                      <Heart className="w-3 h-3 fill-rose-400/20" /> {p.latestPost.likes}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <a
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className={`w-full py-3 px-4 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 ${p.buttonBg} cursor-pointer`}
              >
                <span>Follow on {p.name}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          ))}
        </div>

        {/* Live Social Media Feed Stream */}
        <div className="bg-slate-900/60 border border-slate-800/90 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
          
          {/* Feed Header & Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-5">
            <div>
              <span className="text-[10px] font-black uppercase tracking-widest text-orange-400 inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Live Social Media Wall
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight">
                Latest <span className="text-orange-500">Posts & Highlights</span>
              </h3>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 'all', label: 'All Feeds', icon: <Radio className="w-3.5 h-3.5" /> },
                { id: 'reels', label: 'Reels 🎥', icon: <Video className="w-3.5 h-3.5" /> },
                { id: 'highlights', label: 'Highlights ▶️', icon: <Play className="w-3.5 h-3.5" /> },
                { id: 'photos', label: 'Match Photos 📸', icon: <ImageIcon className="w-3.5 h-3.5" /> }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id as any)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                    activeFilter === tab.id
                      ? 'bg-orange-500 text-slate-950 shadow-md shadow-orange-500/20'
                      : 'bg-slate-800/80 text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Social Feed Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredFeed.map((item) => (
              <div
                key={item.id}
                className="bg-slate-950 border border-slate-800/90 rounded-2xl overflow-hidden group hover:border-orange-500/40 transition-all flex flex-col justify-between shadow-lg"
              >
                {/* Media Image Container */}
                <div className="relative aspect-video sm:aspect-square overflow-hidden bg-slate-900">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-black/40 opacity-80" />

                  {/* Top Author Tag */}
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-full border border-slate-700">
                    <img src={item.avatar} alt={item.author} className="w-4 h-4 rounded-full object-cover" />
                    <span className="text-[10px] font-black text-white">@{item.author}</span>
                  </div>

                  {/* Type Badge */}
                  <div className="absolute top-2.5 right-2.5 bg-orange-500 text-slate-950 px-2 py-0.5 rounded-full font-black text-[9px] uppercase tracking-wider shadow">
                    {item.type}
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <p className="text-xs text-slate-200 font-medium leading-relaxed line-clamp-2">
                    {item.title}
                  </p>

                  <div className="pt-2 border-t border-slate-900 flex items-center justify-between text-[11px] text-slate-400">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center gap-1 text-rose-400 font-extrabold">
                        <Heart className="w-3.5 h-3.5 fill-rose-400/20" /> {item.likes}
                      </span>
                      <span className="flex items-center gap-1 text-slate-400 font-medium">
                        <MessageCircle className="w-3.5 h-3.5" /> {item.comments}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400">{item.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Copy Handle Bar */}
          <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-0.5 text-center sm:text-left">
              <span className="text-xs font-black text-white uppercase tracking-wider flex items-center justify-center sm:justify-start gap-2">
                <TrendingUp className="w-4 h-4 text-orange-400" />
                Tag Us in Your Matchday Photos
              </span>
              <p className="text-xs text-slate-400">
                Use official hashtags: <strong className="text-orange-400">#BOPISCTigers #RotoruaCricket #SmallbonePark</strong>
              </p>
            </div>

            <button
              onClick={() => handleCopy('@bopisc_cricket')}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 border border-slate-700 transition-colors cursor-pointer shrink-0"
            >
              {copiedHandle ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400">Handle Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-orange-400" />
                  <span>Copy Handle @bopisc_cricket</span>
                </>
              )}
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
