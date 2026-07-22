import React, { useState } from 'react';
import { ShoppingBag, Star, Check, Plus, ShoppingCart, Filter, ArrowRight, Lock, ShieldCheck, AlertTriangle, LogIn, UserCheck, Flag } from 'lucide-react';
import { MERCHANDISE_DATA } from '../data/clubData';
import { MerchandiseItem, CartItem, MemberUser } from '../types';

interface ShopSectionProps {
  cartItems: CartItem[];
  onAddToCart: (item: MerchandiseItem, size: string) => void;
  onOpenCart: () => void;
  currentUser?: MemberUser | null;
  onOpenAuth?: () => void;
}

export const ShopSection: React.FC<ShopSectionProps> = ({
  cartItems,
  onAddToCart,
  onOpenCart,
  currentUser = null,
  onOpenAuth = () => {}
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedSizes, setSelectedSizes] = useState<{ [itemId: string]: string }>({});

  const categories = ['All', 'Jerseys', 'Hoodies', 'Caps', 'Training Gear', 'Equipment'];

  const isEligibleToShop = currentUser && (currentUser.nzStatus === 'NZ Citizen' || currentUser.nzStatus === 'NZ Resident');

  const filteredItems = MERCHANDISE_DATA.filter(
    (item) => selectedCategory === 'All' || item.category === selectedCategory
  );

  const handleSizeSelect = (itemId: string, size: string) => {
    setSelectedSizes({ ...selectedSizes, [itemId]: size });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-black uppercase tracking-widest">
          <ShoppingBag className="w-4 h-4 text-orange-400" />
          Official BOPISC Apparel Store
        </span>
        <h1 className="text-3xl sm:text-5xl font-black text-white uppercase tracking-tight">
          Club <span className="text-orange-500">Shop</span>
        </h1>
        <p className="text-slate-300 text-sm sm:text-base font-medium">
          Wear the flame orange and black with pride! High-performance playing kits, heavyweight winter hoodies, snapback caps, and pro gear with fast NZ-wide delivery.
        </p>
      </div>

      {/* ACCESS CONTROL BARRIER 1: NOT LOGGED IN */}
      {!currentUser && (
        <div className="bg-slate-900 border-2 border-orange-500/40 rounded-3xl p-8 sm:p-12 text-center space-y-6 max-w-2xl mx-auto shadow-2xl relative overflow-hidden">
          <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-orange-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="w-16 h-16 rounded-2xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400 mx-auto">
            <Lock className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[11px] font-black uppercase tracking-wider">
              🇳🇿 Member Security Protocol Required
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
              Member Login Required To Shop
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-lg mx-auto">
              Under Bay of Plenty Indian Sports Club (BOPISC) gear distribution security policy, official merchandise purchasing is strictly restricted to verified <strong>New Zealand Citizens and NZ Residents</strong>.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-slate-400 space-y-1">
            <p className="font-bold text-slate-200">🔑 How to access the shop:</p>
            <p>1. Log in with your registered member username/email and password.</p>
            <p>2. If you are a new member, complete registration with your NZ Residency / Citizenship verification.</p>
            <p>3. Your login credentials will be automatically dispatched to your email address.</p>
          </div>

          <button
            onClick={onOpenAuth}
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-orange-500/20 transition-all cursor-pointer flex items-center justify-center gap-2 mx-auto"
          >
            <LogIn className="w-4 h-4" />
            <span>Log In or Register as NZ Member</span>
          </button>
        </div>
      )}

      {/* ACCESS CONTROL BARRIER 2: LOGGED IN BUT NOT NZ RESIDENT / CITIZEN */}
      {currentUser && !isEligibleToShop && (
        <div className="bg-slate-900 border-2 border-amber-500/40 rounded-3xl p-8 sm:p-10 text-center space-y-6 max-w-2xl mx-auto shadow-2xl">
          <div className="w-16 h-16 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 mx-auto">
            <AlertTriangle className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[11px] font-black uppercase tracking-wider">
              Current Status: {currentUser.nzStatus}
            </span>
            <h2 className="text-2xl font-black text-white uppercase tracking-tight">
              NZ Residency / Citizenship Required
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-lg mx-auto">
              Your logged-in member account status is currently listed as <strong>{currentUser.nzStatus}</strong>. Official merchandise ordering is strictly restricted to verified <strong>New Zealand Citizens and NZ Residents</strong>.
            </p>
          </div>

          <button
            onClick={onOpenAuth}
            className="px-6 py-3 rounded-xl bg-amber-500 text-slate-950 font-black text-xs uppercase tracking-wider hover:bg-amber-400 transition-all cursor-pointer"
          >
            Update NZ Identity Verification
          </button>
        </div>
      )}

      {/* UNLOCKED FULL SHOP FOR ELIGIBLE NZ RESIDENTS / CITIZENS */}
      {currentUser && isEligibleToShop && (
        <>
          {/* NZ Verified Member Status Bar */}
          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-bold shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="text-emerald-400 font-black uppercase block tracking-wider text-[11px]">
                  🇳🇿 Official Shopping Unlocked
                </span>
                <span className="text-slate-200 font-bold">
                  Logged in as {currentUser.fullName} ({currentUser.nzStatus} • ID: {currentUser.nzIdNumber})
                </span>
              </div>
            </div>

            <button
              onClick={onOpenCart}
              className="px-4 py-2 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs uppercase tracking-wider hover:bg-emerald-400 transition-all cursor-pointer shrink-0"
            >
              View Member Cart ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})
            </button>
          </div>

          {/* Category Filter Tabs */}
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

          {/* Catalog Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => {
              const currentSize = selectedSizes[item.id] || item.sizes[0];

              return (
                <div
                  key={item.id}
                  className="bg-slate-900/90 border border-slate-800 hover:border-orange-500/40 rounded-3xl overflow-hidden transition-all shadow-xl flex flex-col justify-between group"
                >
                  <div>
                    {/* Product Image */}
                    <div className="aspect-square relative overflow-hidden bg-slate-950">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />

                      {item.badge && (
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-orange-500 text-slate-950 text-[10px] font-black uppercase tracking-wider shadow">
                          {item.badge}
                        </span>
                      )}
                    </div>

                    {/* Info */}
                    <div className="p-6 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-black uppercase text-orange-400 bg-orange-500/10 px-2.5 py-0.5 rounded border border-orange-500/20">
                          {item.category}
                        </span>
                        <div className="flex items-center gap-1 text-xs font-bold text-amber-400">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          <span>{item.rating}</span>
                          <span className="text-slate-500">({item.reviewsCount})</span>
                        </div>
                      </div>

                      <h3 className="text-lg font-black text-white group-hover:text-orange-400 transition-colors">
                        {item.name}
                      </h3>

                      <p className="text-xs text-slate-400 line-clamp-2">
                        {item.description}
                      </p>

                      <div className="flex items-baseline gap-2 pt-1">
                        <span className="text-2xl font-black text-white">${item.price}</span>
                        <span className="text-xs text-slate-400 font-bold">NZD</span>
                        {item.originalPrice && (
                          <span className="text-xs text-slate-500 line-through">${item.originalPrice}</span>
                        )}
                      </div>

                      {/* Size Selector */}
                      <div className="space-y-1.5 pt-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase block">Select Size:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {item.sizes.map((sz) => (
                            <button
                              key={sz}
                              type="button"
                              onClick={() => handleSizeSelect(item.id, sz)}
                              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                                currentSize === sz
                                  ? 'bg-orange-500 text-slate-950 font-black'
                                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                              }`}
                            >
                              {sz}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Add to Cart CTA */}
                  <div className="p-6 pt-0">
                    <button
                      onClick={() => onAddToCart(item, currentSize)}
                      className="w-full py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-slate-950 font-black text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Add to Cart (${item.price} NZD)</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

    </div>
  );
};

