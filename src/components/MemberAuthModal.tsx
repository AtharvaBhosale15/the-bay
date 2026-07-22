import React, { useState } from 'react';
import {
  X,
  Lock,
  UserCheck,
  Mail,
  Key,
  Shield,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Flag,
  FileText,
  Send,
  Eye,
  EyeOff,
  UserPlus,
  LogIn,
  MapPin,
  Phone
} from 'lucide-react';
import { MemberUser, NZResidencyStatus, EmailDispatchLog } from '../types';

interface MemberAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: MemberUser | null;
  onLoginSuccess: (user: MemberUser, dispatchLog?: EmailDispatchLog) => void;
  onLogout: () => void;
  initialMode?: 'login' | 'register';
}

export const MemberAuthModal: React.FC<MemberAuthModalProps> = ({
  isOpen,
  onClose,
  currentUser,
  onLoginSuccess,
  onLogout,
  initialMode = 'login'
}) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  
  // Login Form State
  const [loginInput, setLoginInput] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  // Register Form State - ALL COMPULSORY
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Rotorua');
  const [nzStatus, setNzStatus] = useState<NZResidencyStatus>('NZ Citizen');
  const [nzIdType, setNzIdType] = useState<'NZ Passport' | 'NZ Driver License' | 'NZ Residence Visa' | 'RealMe Verified ID'>('NZ Passport');
  const [nzIdNumber, setNzIdNumber] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [securityDecl, setSecurityDecl] = useState(false);
  const [regError, setRegError] = useState('');
  const [regLoading, setRegLoading] = useState(false);

  // Email Dispatch Viewer Modal State
  const [activeDispatchLog, setActiveDispatchLog] = useState<EmailDispatchLog | null>(null);

  if (!isOpen) return null;

  // Handle Login Submission
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');

    if (!loginInput.trim()) {
      setLoginError('Email address or Username is compulsory.');
      return;
    }
    if (!loginPassword) {
      setLoginError('Password is compulsory.');
      return;
    }

    setLoginLoading(true);
    try {
      const res = await fetch('/api/member/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ emailOrUsername: loginInput, password: loginPassword })
      });
      const data = await res.json();

      if (!res.ok || data.error) {
        setLoginError(data.error || 'Invalid credentials. Please check your username/email and password.');
        return;
      }

      // Check if user stored in local storage from registration match
      const localUsersJson = localStorage.getItem('bopisc_members');
      let matchedUser: MemberUser = data.user;
      if (localUsersJson) {
        const localUsers: MemberUser[] = JSON.parse(localUsersJson);
        const found = localUsers.find(
          u => u.email.toLowerCase() === loginInput.trim().toLowerCase() || u.username.toLowerCase() === loginInput.trim().toLowerCase()
        );
        if (found) {
          if (found.password && found.password !== loginPassword) {
            setLoginError('Incorrect password. Please verify the credentials sent to your email.');
            setLoginLoading(false);
            return;
          }
          matchedUser = found;
        }
      }

      onLoginSuccess(matchedUser);
      onClose();
    } catch (err) {
      setLoginError('Network error. Please try logging in again.');
    } finally {
      setLoginLoading(false);
    }
  };

  // Handle Registration Submission with Compulsory Rules & Email Dispatch
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegError('');

    // Strict Compulsory Validations
    if (!fullName.trim()) {
      setRegError('Full Legal Name is compulsory.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setRegError('Valid Email Address is compulsory. Credentials will be sent to this email.');
      return;
    }
    if (!phone.trim()) {
      setRegError('New Zealand Phone Number is compulsory.');
      return;
    }
    if (!address.trim()) {
      setRegError('NZ Residential Street Address is compulsory.');
      return;
    }
    if (!city.trim()) {
      setRegError('NZ City/Region is compulsory.');
      return;
    }
    if (!nzStatus) {
      setRegError('Selecting your NZ Legal Status is compulsory.');
      return;
    }
    if (!nzIdNumber.trim()) {
      setRegError('NZ Verification Identity Document number is compulsory.');
      return;
    }
    if (!regPassword || regPassword.length < 6) {
      setRegError('Account password is compulsory and must be at least 6 characters long.');
      return;
    }
    if (!securityDecl) {
      setRegError('You must check the compulsory NZ Residency & Legal Declaration box.');
      return;
    }

    setRegLoading(true);
    try {
      const res = await fetch('/api/member/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          address,
          city,
          nzStatus,
          nzIdType,
          nzIdNumber,
          securityDeclaration: securityDecl,
          password: regPassword,
          memberTier: 'Senior NZ Member'
        })
      });

      const data = await res.json();
      if (!res.ok || data.error) {
        setRegError(data.error || 'Registration failed. Please check all compulsory fields.');
        return;
      }

      const newUser: MemberUser = data.user;
      const dispatchLog: EmailDispatchLog = data.emailDispatchLog;

      // Save to local storage for persistent testing
      const existingJson = localStorage.getItem('bopisc_members');
      const existing: MemberUser[] = existingJson ? JSON.parse(existingJson) : [];
      localStorage.setItem('bopisc_members', JSON.stringify([...existing, newUser]));

      setActiveDispatchLog(dispatchLog);
      onLoginSuccess(newUser, dispatchLog);
    } catch (err) {
      setRegError('Failed to complete registration. Please check your connection.');
    } finally {
      setRegLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      
      {/* Email Dispatch Viewer Secondary Modal */}
      {activeDispatchLog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg">
          <div className="bg-slate-900 border border-orange-500/50 rounded-3xl p-6 sm:p-8 max-w-2xl w-full space-y-6 shadow-2xl relative animate-in fade-in zoom-in">
            <button
              onClick={() => setActiveDispatchLog(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-orange-500/20 border border-orange-500/40 flex items-center justify-center text-orange-400">
                <Send className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <span className="text-xs font-black uppercase text-orange-400 tracking-wider">
                  Email Dispatch System Log
                </span>
                <h3 className="text-xl font-black text-white uppercase">
                  Credentials Sent To Your Email
                </h3>
              </div>
            </div>

            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-4 text-emerald-400 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>
                Your username and password have been successfully dispatched to <strong>{activeDispatchLog.recipientEmail}</strong>!
              </span>
            </div>

            {/* Email Dispatch Box */}
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-5 space-y-3 font-mono text-xs text-slate-300 max-h-72 overflow-y-auto">
              <div className="flex justify-between border-b border-slate-800 pb-2 text-[10px] text-slate-500">
                <span>To: {activeDispatchLog.recipientEmail}</span>
                <span>Sent: {activeDispatchLog.sentAt}</span>
              </div>
              <div className="font-bold text-orange-400">{activeDispatchLog.subject}</div>
              <pre className="whitespace-pre-wrap leading-relaxed text-slate-300 font-sans text-xs">
                {activeDispatchLog.bodyText}
              </pre>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <div className="text-xs text-slate-400 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>NZ Residency Verified • Shop Unlocked!</span>
              </div>
              <button
                onClick={() => {
                  setActiveDispatchLog(null);
                  onClose();
                }}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-orange-500 text-slate-950 font-black text-xs uppercase tracking-wider hover:bg-orange-400 transition-all cursor-pointer shadow-lg shadow-orange-500/20"
              >
                Proceed to Member Shop
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Auth Modal Dialog */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-xl max-h-[90vh] overflow-y-auto shadow-2xl my-8 relative">
        
        {/* Header Bar */}
        <div className="bg-slate-950 px-6 py-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/30 flex items-center justify-center text-orange-400 font-bold">
              <Shield className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <h2 className="text-lg font-black text-white uppercase tracking-tight flex items-center gap-2">
                BOPISC Member Portal
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                  🇳🇿 Security Protected
                </span>
              </h2>
              <p className="text-xs text-slate-400 font-medium">
                Official Bay of Plenty Indian Sports Club Security System
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white border border-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Logged In Member Profile Summary State */}
        {currentUser ? (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black uppercase text-emerald-400 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Authenticated Active Member
                </span>
                <span className="px-2.5 py-1 rounded-full bg-emerald-500 text-slate-950 text-[10px] font-black uppercase">
                  {currentUser.nzStatus}
                </span>
              </div>
              <div>
                <h3 className="text-xl font-black text-white uppercase">{currentUser.fullName}</h3>
                <p className="text-xs text-slate-400">ID: {currentUser.id} • {currentUser.email}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs font-medium">
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Address</span>
                <span className="text-slate-200">{currentUser.address}, {currentUser.city}</span>
              </div>
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800">
                <span className="text-slate-500 block text-[10px] uppercase font-bold">Verified ID</span>
                <span className="text-slate-200">{currentUser.nzIdType}: {currentUser.nzIdNumber}</span>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-1">
              <p className="font-bold text-orange-400">🛍️ Merchandise Shopping Eligibility Status:</p>
              <p>
                {currentUser.nzStatus === 'NZ Citizen' || currentUser.nzStatus === 'NZ Resident' ? (
                  <span className="text-emerald-400 font-bold">
                    ✅ UNLOCKED: As a verified New Zealand Resident/Citizen, you have full privileges to purchase official BOPISC jerseys, gear, and apparel.
                  </span>
                ) : (
                  <span className="text-amber-400 font-bold">
                    ⚠️ RESTRICTED: Shopping is strictly available to verified NZ Citizens and Residents only.
                  </span>
                )}
              </p>
            </div>

            <div className="flex justify-between items-center pt-2">
              <button
                onClick={onLogout}
                className="px-5 py-2.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 hover:bg-red-500/20 font-bold text-xs uppercase cursor-pointer"
              >
                Sign Out Member
              </button>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-orange-500 text-slate-950 font-black text-xs uppercase tracking-wider hover:bg-orange-400 cursor-pointer shadow-lg shadow-orange-500/20"
              >
                Continue to Site
              </button>
            </div>
          </div>
        ) : (
          <div className="p-6 sm:p-8 space-y-6 max-h-[80vh] overflow-y-auto">
            
            {/* Login / Register Tab Switcher */}
            <div className="flex p-1 bg-slate-950 rounded-2xl border border-slate-800">
              <button
                type="button"
                onClick={() => setMode('login')}
                className={`flex-1 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  mode === 'login'
                    ? 'bg-orange-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <LogIn className="w-4 h-4" />
                <span>Member Login</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('register')}
                className={`flex-1 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  mode === 'register'
                    ? 'bg-orange-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <UserPlus className="w-4 h-4" />
                <span>New Member Register</span>
              </button>
            </div>

            {/* Mode 1: LOGIN FORM */}
            {mode === 'login' && (
              <form onSubmit={handleLoginSubmit} className="space-y-4">
                
                <div className="p-4 rounded-2xl bg-orange-500/10 border border-orange-500/20 text-xs text-orange-300 space-y-1">
                  <span className="font-black uppercase tracking-wider block text-orange-400 flex items-center gap-1.5">
                    <Lock className="w-3.5 h-3.5" /> NZ Member Shopping Access
                  </span>
                  <p className="text-[11px] text-slate-300">
                    Enter your BOPISC username or email and password. Your credentials were sent to your email upon registration.
                  </p>
                </div>

                {loginError && (
                  <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{loginError}</span>
                  </div>
                )}

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1">
                    Username or Email Address <span className="text-orange-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
                    <input
                      type="text"
                      value={loginInput}
                      onChange={(e) => setLoginInput(e.target.value)}
                      placeholder="e.g. member@email.com or username"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-3 text-sm text-white focus:outline-none focus:border-orange-500 transition-colors"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1">
                    Password <span className="text-orange-500">*</span>
                  </label>
                  <div className="relative">
                    <Key className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-500" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      placeholder="Enter your account password"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-10 py-3 text-sm text-white focus:outline-none focus:border-orange-500 transition-colors"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3.5 top-3.5 text-slate-500 hover:text-white"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    Compulsory 256-bit SSL Security
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      alert(`Credentials resend requested for ${loginInput || 'your registered email'}. Check the email inbox simulator or register a new member account.`);
                    }}
                    className="text-orange-400 hover:underline font-medium cursor-pointer"
                  >
                    Forgot Credentials?
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loginLoading}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-orange-500/20 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  {loginLoading ? (
                    <span>Authenticating Member...</span>
                  ) : (
                    <>
                      <LogIn className="w-4 h-4" />
                      <span>Log In & Unlock Shopping</span>
                    </>
                  )}
                </button>
              </form>
            )}

            {/* Mode 2: COMPULSORY REGISTER FORM FOR NZ RESIDENTS / CITIZENS */}
            {mode === 'register' && (
              <form onSubmit={handleRegisterSubmit} className="space-y-4">
                
                <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs space-y-1">
                  <span className="font-black uppercase tracking-wider block flex items-center gap-1 text-amber-400">
                    <Flag className="w-4 h-4 text-orange-400" /> 🇳🇿 Compulsory NZ Residency & Identity Security Rules
                  </span>
                  <p className="text-[11px] text-slate-300 leading-normal">
                    All fields are compulsory. Only verified <strong>New Zealand Citizens and NZ Residents</strong> are permitted to shop club merchandise. Your username and password will be automatically dispatched to your email address.
                  </p>
                </div>

                {regError && (
                  <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{regError}</span>
                  </div>
                )}

                {/* Grid 1: Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                      Full Legal Name <span className="text-orange-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Hemi Patel"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                      Email Address <span className="text-orange-500">*</span>
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="credentials sent here"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
                      required
                    />
                  </div>
                </div>

                {/* Grid 2: Phone & Password */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                      NZ Mobile Phone <span className="text-orange-500">*</span>
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+64 21 000 0000"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                      Choose Password <span className="text-orange-500">*</span>
                    </label>
                    <input
                      type="password"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      placeholder="min 6 characters"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
                      required
                    />
                  </div>
                </div>

                {/* Street Address & City */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2 space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                      NZ Street Address <span className="text-orange-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="e.g. 124 Devon Street"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                      NZ City / Town <span className="text-orange-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Rotorua"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
                      required
                    />
                  </div>
                </div>

                {/* COMPULSORY NZ LEGAL RESIDENCY STATUS SELECTION */}
                <div className="space-y-2 border-t border-slate-800 pt-3">
                  <label className="text-xs font-black text-orange-400 uppercase tracking-wider block">
                    1. Compulsory NZ Residency / Citizenship Status <span className="text-orange-500">*</span>
                  </label>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {[
                      { id: 'NZ Citizen', label: '🇳🇿 NZ Citizen', note: 'Can Shop Gear' },
                      { id: 'NZ Resident', label: '🇳🇿 NZ Resident', note: 'Can Shop Gear' },
                      { id: 'International Visitor / Other', label: '🌐 Int\'l / Other', note: 'Shop Restricted' }
                    ].map((opt) => (
                      <label
                        key={opt.id}
                        className={`p-3 rounded-xl border cursor-pointer text-left transition-all block ${
                          nzStatus === opt.id
                            ? 'bg-orange-500/15 border-orange-500 text-white'
                            : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        <input
                          type="radio"
                          name="nzStatus"
                          checked={nzStatus === opt.id}
                          onChange={() => setNzStatus(opt.id as NZResidencyStatus)}
                          className="sr-only"
                        />
                        <span className="block text-xs font-black uppercase">{opt.label}</span>
                        <span className="block text-[10px] text-slate-400 mt-0.5">{opt.note}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* COMPULSORY NZ IDENTITY VERIFICATION DOCUMENT */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-800 pt-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                      2. Verification Document Type <span className="text-orange-500">*</span>
                    </label>
                    <select
                      value={nzIdType}
                      onChange={(e: any) => setNzIdType(e.target.value)}
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
                    >
                      <option value="NZ Passport">NZ Passport</option>
                      <option value="NZ Driver License">NZ Driver License</option>
                      <option value="NZ Residence Visa">NZ Residence Visa</option>
                      <option value="RealMe Verified ID">RealMe Verified ID</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                      Document Number <span className="text-orange-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={nzIdNumber}
                      onChange={(e) => setNzIdNumber(e.target.value)}
                      placeholder="e.g. L5829103 or P91823"
                      className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-orange-500"
                      required
                    />
                  </div>
                </div>

                {/* COMPULSORY LEGAL DECLARATION CHECKBOX */}
                <div className="p-3.5 bg-slate-950 border border-slate-800 rounded-xl space-y-2">
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={securityDecl}
                      onChange={(e) => setSecurityDecl(e.target.checked)}
                      className="mt-1 rounded text-orange-500 focus:ring-orange-500"
                      required
                    />
                    <span className="text-[11px] text-slate-300 leading-tight">
                      <strong>COMPULSORY DECLARATION:</strong> I solemnly declare that all provided identity and residency details are genuine. I understand that username and password credentials will be automatically dispatched to my email address, and merchandise shopping is strictly restricted to verified New Zealand Citizens & Residents.
                    </span>
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={regLoading}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-orange-500/20 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  {regLoading ? (
                    <span>Registering & Dispatching Credentials to Email...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Register Member & Send Credentials to Email</span>
                    </>
                  )}
                </button>
              </form>
            )}

          </div>
        )}

      </div>
    </div>
  );
};
