import React, { useState, useEffect } from 'react';
import {
  Navbar,
  LiveScoreTicker,
  HeroSection,
  NextMatchCountdown,
  WeatherWidget,
  AboutSection,
  TeamsSection,
  PlayersSection,
  FixturesResultsSection,
  SponsorsSection,
  FundraisingSection,
  MembershipSection,
  ShopSection,
  NewsSection,
  GallerySection,
  ContactSection,
  SocialMediaSection,
  Footer,
  AiChatAssistant,
  AdminDashboardModal,
  MemberAuthModal,
  SponsorLogosBanner,
  MatchPreviewModal
} from './components';
import { TabType, MerchandiseItem, CartItem, MemberUser, Fixture } from './types';
import { X, ShoppingBag, Trash2, ArrowRight, ShieldCheck, CheckCircle2, Users, Award, Heart, Calendar, Trophy } from 'lucide-react';
import { MERCHANDISE_DATA, CLUB_DETAILS, FEATURED_NEWS, SPONSOR_LOGOS, PLAYERS_DATA, NEWS_ARTICLES, FIXTURES_DATA } from './data/clubData';

export function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [selectedPreviewFixture, setSelectedPreviewFixture] = useState<Fixture | null>(null);
  const [cartCheckoutSuccess, setCartCheckoutSuccess] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);

  const handleOpenMatchPreview = (fixtureId?: string) => {
    const targetId = fixtureId || 'fix-1';
    const found = FIXTURES_DATA.find((f) => f.id === targetId) || FIXTURES_DATA[0];
    if (found) {
      setSelectedPreviewFixture(found);
    }
  };

  // Active Member User state
  const [currentUser, setCurrentUser] = useState<MemberUser | null>(() => {
    try {
      const stored = localStorage.getItem('bopisc_current_user');
      return stored ? JSON.parse(stored) : null;
    } catch (e) {
      return null;
    }
  });

  const handleLoginSuccess = (user: MemberUser) => {
    setCurrentUser(user);
    try {
      localStorage.setItem('bopisc_current_user', JSON.stringify(user));
    } catch (e) {}
  };

  const handleLogout = () => {
    setCurrentUser(null);
    try {
      localStorage.removeItem('bopisc_current_user');
    } catch (e) {}
  };


  // Cart operations
  const handleAddToCart = (item: MerchandiseItem, size: string) => {
    const existingIndex = cartItems.findIndex(
      (c) => c.item.id === item.id && c.selectedSize === size
    );

    if (existingIndex > -1) {
      const updated = [...cartItems];
      updated[existingIndex].quantity += 1;
      setCartItems(updated);
    } else {
      setCartItems([...cartItems, { item, selectedSize: size, quantity: 1 }]);
    }
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (index: number, newQty: number) => {
    if (newQty <= 0) {
      setCartItems(cartItems.filter((_, i) => i !== index));
    } else {
      const updated = [...cartItems];
      updated[index].quantity = newQty;
      setCartItems(updated);
    }
  };

  const handleRemoveFromCart = (index: number) => {
    setCartItems(cartItems.filter((_, i) => i !== index));
  };

  const cartTotal = (cartItems || []).reduce((acc, c) => acc + (c?.item?.price || 0) * (c?.quantity || 1), 0);

  const handleCartCheckout = () => {
    if (cartItems.length === 0) return;
    setCartCheckoutSuccess(true);
    setTimeout(() => {
      setCartItems([]);
      setCartCheckoutSuccess(false);
      setIsCartOpen(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-orange-500 selection:text-slate-950 flex flex-col justify-between relative overflow-x-hidden">
      
      {/* Fixed Sticky Header Navigation */}
      <div>
        <LiveScoreTicker onNavigate={setActiveTab} />
        <Navbar
          activeTab={activeTab}
          onNavigate={setActiveTab}
          cartItems={cartItems}
          onOpenCart={() => setIsCartOpen(true)}
          onOpenAdmin={() => setIsAdminOpen(true)}
          isDarkMode={isDarkMode}
          onToggleTheme={() => setIsDarkMode(!isDarkMode)}
          currentUser={currentUser}
          onOpenAuth={() => setIsAuthOpen(true)}
          onLogout={handleLogout}
        />
      </div>

      {/* Main Dynamic View Content */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <div className="space-y-12 sm:space-y-16 pb-16">
            <HeroSection
              onNavigate={setActiveTab}
              onOpenPreview={handleOpenMatchPreview}
              featuredPlayers={PLAYERS_DATA.filter((p) => p.isFeatured)}
              latestNews={NEWS_ARTICLES}
              upcomingFixtures={FIXTURES_DATA.filter((f) => f.status === 'Upcoming')}
            />

            {/* Featured Club Highlights Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="text-center space-y-2">
                <span className="text-xs font-black uppercase tracking-widest text-orange-400">Rotorua Cricket Franchise</span>
                <h2 className="text-2xl sm:text-4xl font-black text-white uppercase tracking-tight break-words">Why Support BOPISC?</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                <div className="bg-slate-900/90 border border-slate-800 hover:border-orange-500/40 rounded-3xl p-5 sm:p-8 space-y-4 shadow-xl max-w-full min-w-0">
                  <div className="px-3.5 py-1.5 rounded-xl bg-orange-500/10 border border-orange-500/30 inline-flex items-center gap-2 text-orange-400 text-xs sm:text-sm font-black tracking-wider uppercase shrink-0">
                    <Calendar className="w-4 h-4 shrink-0" />
                    <span>Estd 1958</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-white uppercase break-words">Rich 68-Year Heritage</h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    Founded in 1958, BOPISC has spent nearly seven decades developing talented cricketers and connecting Rotorua’s vibrant community at Smallbone Park.
                  </p>
                  <button
                    onClick={() => setActiveTab('about')}
                    className="text-xs font-bold text-orange-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    Read Our History <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="bg-slate-900/90 border border-slate-800 hover:border-orange-500/40 rounded-3xl p-5 sm:p-8 space-y-4 shadow-xl max-w-full min-w-0">
                  <div className="px-3.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 inline-flex items-center gap-2 text-amber-400 text-xs sm:text-sm font-black tracking-wider uppercase shrink-0">
                    <Trophy className="w-4 h-4 shrink-0" />
                    <span>BOPCA Grade</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-white uppercase break-words">Premier Grade Titles</h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    Competing in the top-tier Bay of Plenty Cricket Association Premier Grade alongside First-Class representative coaches and players.
                  </p>
                  <button
                    onClick={() => setActiveTab('teams')}
                    className="text-xs font-bold text-orange-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    View Premier Squad <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="bg-slate-900/90 border border-slate-800 hover:border-orange-500/40 rounded-3xl p-5 sm:p-8 space-y-4 shadow-xl max-w-full min-w-0">
                  <div className="px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 inline-flex items-center gap-2 text-emerald-400 text-xs sm:text-sm font-black tracking-wider uppercase shrink-0">
                    <Users className="w-4 h-4 shrink-0" />
                    <span>BOPISC Youth</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-white uppercase break-words">Junior & Youth Academy</h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    Grassroots coaching clinics, equipment grants, and representative pathways for young Rotorua boys and girls from age 5 to 19.
                  </p>
                  <button
                    onClick={() => setActiveTab('membership')}
                    className="text-xs font-bold text-orange-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    Register Junior <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Featured Press Snippet */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="bg-slate-900/90 border border-orange-500/30 rounded-3xl p-8 sm:p-12 space-y-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="space-y-2 text-center md:text-left">
                    <span className="px-3 py-1 rounded-full bg-orange-500/20 text-orange-400 text-[10px] font-black uppercase tracking-wider">
                      Latest Match Headline
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-white uppercase">
                      {FEATURED_NEWS.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 max-w-2xl">
                      {FEATURED_NEWS.summary}
                    </p>
                  </div>

                  <button
                    onClick={() => setActiveTab('news')}
                    className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-slate-950 font-black text-xs uppercase tracking-wider transition-colors shrink-0 cursor-pointer shadow-lg"
                  >
                    Read Match Report
                  </button>
                </div>
              </div>
            </div>

            {/* Social Media Showcase */}
            <SocialMediaSection />

            {/* Principal Sponsor Logos Banner */}
            <SponsorLogosBanner onNavigate={setActiveTab} />


          </div>
        )}

        {activeTab === 'about' && <AboutSection />}
        {activeTab === 'teams' && <TeamsSection onNavigate={setActiveTab} />}
        {activeTab === 'players' && <PlayersSection />}
        {activeTab === 'fixtures' && (
          <FixturesResultsSection
            onOpenPreview={(fixture) => setSelectedPreviewFixture(fixture)}
            initialPreviewFixture={selectedPreviewFixture}
          />
        )}
        {activeTab === 'sponsors' && <SponsorsSection />}
        {activeTab === 'fundraising' && <FundraisingSection />}
        {activeTab === 'membership' && <MembershipSection />}
        {activeTab === 'shop' && (
          <ShopSection
            cartItems={cartItems}
            onAddToCart={handleAddToCart}
            onOpenCart={() => setIsCartOpen(true)}
            currentUser={currentUser}
            onOpenAuth={() => setIsAuthOpen(true)}
          />
        )}
        {activeTab === 'news' && <NewsSection />}
        {activeTab === 'gallery' && <GallerySection />}
        {activeTab === 'social' && <SocialMediaSection />}
        {activeTab === 'contact' && <ContactSection />}
      </main>

      {/* Footer */}
      <Footer onNavigate={setActiveTab} />

      {/* Floating AI Chatbot */}
      <AiChatAssistant />

      {/* Admin Dashboard Portal Modal */}
      <AdminDashboardModal
        isOpen={isAdminOpen}
        onClose={() => setIsAdminOpen(false)}
      />

      {/* Member Security Authentication Modal */}
      <MemberAuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        currentUser={currentUser}
        onLoginSuccess={handleLoginSuccess}
        onLogout={handleLogout}
      />


      {/* SLIDE-OVER SHOPPING CART DRAWER */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/80 backdrop-blur-md">
          <div className="w-full max-w-md bg-slate-900 border-l border-slate-800 h-full flex flex-col justify-between p-6 shadow-2xl relative text-slate-200">
            
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-orange-400" />
                <h3 className="text-lg font-black text-white uppercase">Your Club Shop Cart</h3>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-1.5 rounded-full bg-slate-950 text-slate-400 hover:text-white border border-slate-800 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              {cartItems.length === 0 ? (
                <div className="text-center py-16 space-y-3">
                  <ShoppingBag className="w-12 h-12 text-slate-600 mx-auto" />
                  <p className="text-xs text-slate-400">Your club shop cart is currently empty.</p>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      setActiveTab('shop');
                    }}
                    className="px-4 py-2 rounded-xl bg-orange-500 text-slate-950 font-bold text-xs uppercase"
                  >
                    Browse Club Apparel
                  </button>
                </div>
              ) : (
                cartItems.map((cartItem, idx) => (
                  <div
                    key={`${cartItem.item.id}-${cartItem.selectedSize}`}
                    className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-3 text-xs"
                  >
                    <img
                      src={cartItem.item.image}
                      alt={cartItem.item.name}
                      className="w-14 h-14 rounded-xl object-cover border border-slate-800"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 space-y-1">
                      <h4 className="font-bold text-white leading-tight">{cartItem.item.name}</h4>
                      <div className="text-[10px] text-slate-400 flex items-center gap-2">
                        <span>Size: <strong className="text-orange-400">{cartItem.selectedSize}</strong></span>
                        <span>•</span>
                        <span>${cartItem.item.price} NZD</span>
                      </div>
                      <div className="flex items-center gap-2 pt-1">
                        <button
                          onClick={() => handleUpdateQuantity(idx, cartItem.quantity - 1)}
                          className="w-5 h-5 rounded bg-slate-900 border border-slate-800 text-white font-bold flex items-center justify-center cursor-pointer"
                        >
                          -
                        </button>
                        <span className="font-bold text-white px-1">{cartItem.quantity}</span>
                        <button
                          onClick={() => handleUpdateQuantity(idx, cartItem.quantity + 1)}
                          className="w-5 h-5 rounded bg-slate-900 border border-slate-800 text-white font-bold flex items-center justify-center cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => handleRemoveFromCart(idx)}
                      className="p-1.5 text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Cart Footer */}
            {cartItems.length > 0 && (
              <div className="pt-4 border-t border-slate-800 space-y-4">
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between text-slate-400">
                    <span>Subtotal:</span>
                    <span>${cartTotal} NZD</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>Shipping (NZ-Wide):</span>
                    <span className="text-emerald-400 font-bold">FREE</span>
                  </div>
                  <div className="flex justify-between text-base font-black text-white pt-2 border-t border-slate-800">
                    <span>Total Amount:</span>
                    <span className="text-orange-400">${cartTotal} NZD</span>
                  </div>
                </div>

                {cartCheckoutSuccess ? (
                  <div className="p-4 rounded-xl bg-emerald-500 text-slate-950 font-black text-xs uppercase tracking-wider text-center space-y-1">
                    <CheckCircle2 className="w-6 h-6 mx-auto" />
                    <p>Order Placed Successfully!</p>
                  </div>
                ) : (
                  <button
                    onClick={handleCartCheckout}
                    className="w-full py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-slate-950 font-black text-xs uppercase tracking-wider transition-colors shadow-lg cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Checkout (${cartTotal} NZD)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}

          </div>
        </div>
      )}

      {/* Global Match Preview & 12-Member Squad Modal */}
      <MatchPreviewModal
        fixture={selectedPreviewFixture}
        isOpen={!!selectedPreviewFixture}
        onClose={() => setSelectedPreviewFixture(null)}
      />

    </div>
  );
}
export default App;
