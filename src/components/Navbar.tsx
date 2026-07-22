import React, { useState } from 'react';
import {
  Menu,
  X,
  ShoppingBag,
  Shield,
  Heart,
  Users,
  Trophy,
  Calendar,
  Newspaper,
  PhoneCall,
  Image as ImageIcon,
  Award,
  Sparkles,
  Lock,
  UserCheck,
  LogIn,
  LogOut,
  ChevronDown,
  Radio
} from 'lucide-react';
import { BopiscLogo } from './BopiscLogo';
import { TabType, CartItem, MemberUser } from '../types';

interface NavbarProps {
  activeTab: TabType;
  onNavigate?: (tab: TabType) => void;
  setActiveTab?: (tab: TabType) => void;
  cartItems?: CartItem[];
  cartCount?: number;
  onOpenCart: () => void;
  onOpenAdmin?: () => void;
  isDarkMode?: boolean;
  onToggleTheme?: () => void;
  currentUser?: MemberUser | null;
  onOpenAuth?: () => void;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  onNavigate,
  setActiveTab,
  cartItems,
  cartCount: passedCartCount,
  onOpenCart,
  onOpenAdmin,
  isDarkMode = true,
  onToggleTheme = () => {},
  currentUser = null,
  onOpenAuth = () => {},
  onLogout = () => {}
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [memberMenuOpen, setMemberMenuOpen] = useState(false);

  const navHandler = onNavigate || setActiveTab || (() => {});

  const cartCount = Array.isArray(cartItems)
    ? cartItems.reduce((acc, item) => acc + (item?.quantity || 0), 0)
    : (passedCartCount ?? 0);

  const navLinks: { id: TabType; label: string; icon: React.ReactNode; badge?: string }[] = [
    { id: 'home', label: 'Home', icon: <Trophy className="w-4 h-4" /> },
    { id: 'about', label: 'About Us', icon: <Award className="w-4 h-4" /> },
    { id: 'teams', label: 'Our Teams', icon: <Users className="w-4 h-4" /> },
    { id: 'players', label: 'Player Profiles', icon: <Sparkles className="w-4 h-4" /> },
    { id: 'fixtures', label: 'Fixtures & Results', icon: <Calendar className="w-4 h-4" /> },
    { id: 'sponsors', label: 'Sponsor Us', icon: <Shield className="w-4 h-4" />, badge: 'HOT' },
    { id: 'fundraising', label: 'Fundraising', icon: <Heart className="w-4 h-4" />, badge: 'GOAL 73%' },
    { id: 'membership', label: 'Membership', icon: <Users className="w-4 h-4" /> },
    { id: 'shop', label: 'Club Shop', icon: <ShoppingBag className="w-4 h-4" /> },
    { id: 'news', label: 'News', icon: <Newspaper className="w-4 h-4" /> },
    { id: 'gallery', label: 'Gallery', icon: <ImageIcon className="w-4 h-4" /> },
    { id: 'social', label: 'Follow Us', icon: <Radio className="w-4 h-4 text-orange-400" />, badge: 'LIVE' },
    { id: 'contact', label: 'Contact', icon: <PhoneCall className="w-4 h-4" /> },
    { id: 'admin', label: 'Admin', icon: <Lock className="w-4 h-4" /> }
  ];

  const handleNavClick = (tab: TabType) => {
    if (tab === 'admin' && onOpenAdmin) {
      onOpenAdmin();
    } else {
      navHandler(tab);
    }
    setMobileMenuOpen(false);
  };

  return (
    <header 
      className="sticky top-0 z-50 w-full backdrop-blur-xl bg-slate-950/90 border-b border-orange-500/20 transition-all shadow-2xl"
      style={{ fontFamily: 'Arial, Helvetica, sans-serif' }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ROW 1: Brand Logo, Title & Header Actions */}
        <div className="flex items-center justify-between py-3">
          
          {/* Official Brand Logo & Club Title */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2 sm:gap-3 text-left group cursor-pointer focus:outline-none shrink min-w-0 py-1 mr-1 sm:mr-3 lg:mr-4 transition-transform hover:scale-[1.01]"
          >
            <BopiscLogo size="sm" showSubtitle={false} />
            <div className="flex flex-col justify-center min-w-0">
              <span className="block text-[11px] sm:text-sm lg:text-base font-black tracking-tight text-white group-hover:text-orange-400 transition-colors uppercase leading-tight">
                <span className="hidden sm:inline">Bay of Plenty </span>
                <span className="sm:hidden block text-[9px] text-slate-300 font-bold tracking-wider leading-none">Bay of Plenty</span>
                <span className="text-orange-500">Indian Sports Club</span>
              </span>
              <span className="block text-[8px] sm:text-[9px] font-bold text-slate-400 uppercase tracking-wider sm:tracking-widest mt-0.5 whitespace-nowrap">
                Rotorua, NZ • Estd. 1958
              </span>
            </div>
          </button>

          {/* Right Header Member Portal Actions */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            
            {currentUser ? (
              <div className="relative">
                <button
                  onClick={() => setMemberMenuOpen(!memberMenuOpen)}
                  className="flex items-center gap-1.5 px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 font-bold text-[11px] sm:text-xs transition-all cursor-pointer shadow-sm shrink-0"
                >
                  <UserCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
                  <span className="hidden sm:inline font-black uppercase tracking-wider text-[11px]">
                    🇳🇿 {currentUser.fullName.split(' ')[0]}
                  </span>
                  <span className="text-[9px] sm:text-[10px] bg-emerald-500 text-slate-950 px-1.5 py-0.2 rounded font-black uppercase">
                    {currentUser.nzStatus === 'NZ Citizen' || currentUser.nzStatus === 'NZ Resident' ? 'NZ' : 'Vis'}
                  </span>
                  <ChevronDown className="w-3 h-3 text-slate-400 shrink-0" />
                </button>

                {/* Member Dropdown Drawer */}
                {memberMenuOpen && (
                  <div className="absolute right-0 mt-2 w-60 sm:w-64 bg-slate-900 border border-slate-800 rounded-2xl p-2 shadow-2xl z-50 space-y-1">
                    <div className="p-3 bg-slate-950 rounded-xl space-y-1">
                      <p className="text-xs font-black text-white uppercase truncate">{currentUser.fullName}</p>
                      <p className="text-[10px] text-slate-400 font-mono truncate">ID: {currentUser.id}</p>
                      <span className="inline-block text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 truncate">
                        Legal Status: {currentUser.nzStatus}
                      </span>
                    </div>

                    {/* Member Shopping Cart */}
                    <button
                      onClick={() => {
                        setMemberMenuOpen(false);
                        onOpenCart();
                      }}
                      className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-slate-800 text-xs text-slate-200 font-bold cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <ShoppingBag className="w-4 h-4 text-orange-400" />
                        My Member Cart
                      </span>
                      {cartCount > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-orange-500 text-slate-950 text-[10px] font-black">
                          {cartCount}
                        </span>
                      )}
                    </button>

                    {/* Profile & Security */}
                    <button
                      onClick={() => {
                        setMemberMenuOpen(false);
                        onOpenAuth();
                      }}
                      className="w-full flex items-center gap-2 p-2.5 rounded-xl hover:bg-slate-800 text-xs text-slate-200 font-bold cursor-pointer"
                    >
                      <Shield className="w-4 h-4 text-amber-400" />
                      Member Verification Details
                    </button>

                    {/* Logout */}
                    <button
                      onClick={() => {
                        setMemberMenuOpen(false);
                        onLogout();
                      }}
                      className="w-full flex items-center gap-2 p-2.5 rounded-xl hover:bg-red-500/10 text-xs text-red-400 font-bold cursor-pointer"
                    >
                      <LogOut className="w-4 h-4 text-red-400" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-slate-950 font-black text-[11px] sm:text-xs uppercase tracking-wider shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 transition-all cursor-pointer shrink-0"
              >
                <LogIn className="w-3.5 h-3.5 shrink-0" />
                <span className="whitespace-nowrap">Login</span>
              </button>
            )}

            {/* Join Club CTA */}
            <button
              onClick={() => handleNavClick('membership')}
              className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-orange-500/40 text-slate-200 hover:text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
            >
              <Users className="w-3.5 h-3.5 text-orange-400" />
              <span>Join Club</span>
            </button>

            {/* Mobile Hamburger Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white cursor-pointer"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-orange-400" /> : <Menu className="w-6 h-6 text-orange-400" />}
            </button>
          </div>
        </div>

        {/* ROW 2: Dedicated Navigation Menu Bar for Desktop */}
        <div className="hidden lg:block border-t border-slate-800/80 py-2">
          <nav className="flex items-center justify-between gap-1 overflow-x-auto">
            {navLinks.filter(l => l.id !== 'admin').map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id as TabType)}
                  className={`relative px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap flex items-center gap-1.5 ${
                    isActive
                      ? 'text-orange-400 bg-orange-500/15 border border-orange-500/30 shadow-sm'
                      : link.badge
                      ? 'text-amber-300 hover:text-white bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30'
                      : 'text-slate-300 hover:text-white hover:bg-slate-900/80'
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="px-1.5 py-0.2 rounded-full text-[9px] font-black bg-orange-500 text-slate-950 uppercase">
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-950/98 border-b border-orange-500/20 px-4 pt-3 pb-6 space-y-1 backdrop-blur-2xl max-h-[85vh] overflow-y-auto">
          <div className="grid grid-cols-3 gap-2 pt-2 pb-4 border-b border-slate-800">
            <button
              onClick={() => handleNavClick('membership')}
              className="w-full py-2.5 px-1 rounded-xl bg-orange-500 text-slate-950 font-black text-[10px] sm:text-xs uppercase tracking-wider text-center truncate"
            >
              Membership
            </button>
            <button
              onClick={() => handleNavClick('sponsors')}
              className="w-full py-2.5 px-1 rounded-xl bg-amber-500/20 border border-amber-500/40 text-amber-300 font-black text-[10px] sm:text-xs uppercase tracking-wider text-center truncate"
            >
              Sponsorship
            </button>
            <button
              onClick={() => handleNavClick('fundraising')}
              className="w-full py-2.5 px-1 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 font-black text-[10px] sm:text-xs uppercase tracking-wider text-center truncate"
            >
              Fundraising
            </button>
          </div>

          <div className="grid grid-cols-1 gap-1 pt-2">
            {navLinks.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-orange-500/20 text-orange-400 border border-orange-500/40'
                      : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-orange-400">{link.icon}</span>
                    <span>{link.label}</span>
                  </div>
                  {link.badge && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-orange-500 text-slate-950">
                      {link.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
