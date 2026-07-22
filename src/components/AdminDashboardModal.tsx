import React, { useState } from 'react';
import { Shield, Lock, X, Users, Trophy, DollarSign, ShoppingCart, Mail, CheckCircle2, Edit3, Plus, Trash2 } from 'lucide-react';
import { PLAYERS_DATA, FIXTURES_DATA, SPONSOR_PACKAGES, MERCHANDISE_DATA } from '../data/clubData';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({ isOpen, onClose }) => {
  const [passcode, setPasscode] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState<'players' | 'scores' | 'sponsors' | 'donations' | 'orders'>('players');

  // Local editable state for demo
  const [playersList, setPlayersList] = useState(PLAYERS_DATA);
  const [fixturesList, setFixturesList] = useState(FIXTURES_DATA);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Passcode: bopisc1958 or admin123
    if (passcode === 'bopisc1958' || passcode === 'admin123' || passcode === '1958') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Invalid Admin Passcode. Try: bopisc1958');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div className="bg-slate-900 border border-orange-500/40 rounded-3xl w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl relative my-8 text-slate-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-950 text-slate-300 hover:text-white border border-slate-800 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {!isAuthenticated ? (
          /* LOGIN SCREEN */
          <div className="p-8 sm:p-12 max-w-md mx-auto text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-orange-500/10 text-orange-400 border border-orange-500/30 mx-auto flex items-center justify-center">
              <Lock className="w-8 h-8" />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-orange-400 bg-orange-500/10 px-2.5 py-0.5 rounded border border-orange-500/20">
                Executive Portal Access
              </span>
              <h2 className="text-2xl font-black text-white uppercase">Bay of Plenty Indian Sports Club Admin Suite</h2>
              <p className="text-xs text-slate-400">
                Enter club executive passcode to manage player rosters, live match scores, sponsorship orders, and fundraising ledger.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4 text-xs">
              <input
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode (e.g. bopisc1958)..."
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white placeholder-slate-500 focus:outline-none focus:border-orange-500 text-center font-mono"
              />

              {authError && (
                <p className="text-rose-400 font-bold text-xs">{authError}</p>
              )}

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-slate-950 font-black text-xs uppercase tracking-wider transition-colors shadow-lg cursor-pointer"
              >
                Unlock Admin Dashboard
              </button>

              <p className="text-[10px] text-slate-500">
                Default Officer Demo Key: <code className="text-orange-400">bopisc1958</code>
              </p>
            </form>
          </div>
        ) : (
          /* UNLOCKED DASHBOARD */
          <div className="flex flex-col h-[650px]">
            
            {/* Top Bar */}
            <div className="p-6 bg-slate-950 border-b border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Shield className="w-6 h-6 text-orange-400" />
                <div>
                  <h2 className="text-xl font-black text-white uppercase">BOPISC Club Management Portal</h2>
                  <span className="text-xs text-slate-400 font-medium">Logged in as Executive Secretary</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsAuthenticated(false)}
                  className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 text-xs font-bold uppercase border border-slate-800"
                >
                  Lock Portal
                </button>
              </div>
            </div>

            {/* Navigation Tabs */}
            <div className="px-6 py-2 bg-slate-950/60 border-b border-slate-800 flex items-center gap-2 overflow-x-auto text-xs font-bold">
              {[
                { id: 'players', label: 'Roster Manager', icon: Users },
                { id: 'scores', label: 'Match Scores', icon: Trophy },
                { id: 'sponsors', label: 'Sponsorships', icon: DollarSign },
                { id: 'donations', label: 'Fundraising Ledger', icon: DollarSign },
                { id: 'orders', label: 'Club Shop Inventory', icon: ShoppingCart }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                      activeTab === tab.id
                        ? 'bg-orange-500 text-slate-950 font-black'
                        : 'text-slate-400 hover:text-white hover:bg-slate-900'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Content Area */}
            <div className="p-6 flex-1 overflow-y-auto space-y-6 text-xs">
              
              {/* PLAYERS ROSTER MANAGER */}
              {activeTab === 'players' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-black text-white uppercase">Premier Grade Squad ({playersList.length} Players)</h3>
                    <button
                      onClick={() => alert("Add New Player form opened.")}
                      className="px-3 py-1.5 rounded-xl bg-orange-500 text-slate-950 font-bold text-xs flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add New Player</span>
                    </button>
                  </div>

                  <div className="overflow-x-auto border border-slate-800 rounded-2xl bg-slate-950">
                    <table className="w-full text-left text-slate-300">
                      <thead className="bg-slate-900 text-slate-400 font-bold uppercase text-[10px]">
                        <tr>
                          <th className="p-3">Player</th>
                          <th className="p-3">Role</th>
                          <th className="p-3">Matches</th>
                          <th className="p-3">Runs</th>
                          <th className="p-3">Wickets</th>
                          <th className="p-3 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-800 font-medium">
                        {playersList.map((p) => (
                          <tr key={p.id} className="hover:bg-slate-900/50">
                            <td className="p-3 font-bold text-white flex items-center gap-2">
                              <span className="text-orange-400">#{p.jerseyNumber}</span>
                              {p.name}
                            </td>
                            <td className="p-3">{p.role}</td>
                            <td className="p-3">{p.matches}</td>
                            <td className="p-3 text-orange-400 font-bold">{p.runs}</td>
                            <td className="p-3 text-amber-400 font-bold">{p.wickets}</td>
                            <td className="p-3 text-right space-x-2">
                              <button
                                onClick={() => alert(`Edit ${p.name}`)}
                                className="p-1 rounded bg-slate-900 text-orange-400 hover:text-white"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* MATCH SCORES MANAGER */}
              {activeTab === 'scores' && (
                <div className="space-y-4">
                  <h3 className="text-lg font-black text-white uppercase">Live Match & Fixtures Controller</h3>
                  <div className="space-y-3">
                    {fixturesList.map((f) => (
                      <div key={f.id} className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                        <div>
                          <span className="font-bold text-white text-sm">BOPISC vs {f.opponent}</span>
                          <span className="block text-slate-400 text-xs">{f.date} • {f.venue}</span>
                          <span className="text-orange-400 font-bold">{f.resultSummary}</span>
                        </div>
                        <button
                          onClick={() => alert(`Update score modal for ${f.opponent}`)}
                          className="px-3 py-1.5 rounded-xl bg-orange-500 text-slate-950 font-bold"
                        >
                          Update Scorecard
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SPONSORSHIPS TRACKER */}
              {activeTab === 'sponsors' && (
                <div className="space-y-4">
                  <h3 className="text-lg font-black text-white uppercase">Corporate Sponsorship Orders</h3>
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <p className="text-slate-300">Total Active Sponsorship Value: <strong className="text-emerald-400">$27,500 NZD</strong></p>
                    <p className="text-slate-400">Principal Partners: Thermal City Motors (Diamond), Rotorua Curry House (Gold)</p>
                  </div>
                </div>
              )}

              {/* FUNDRAISING LEDGER */}
              {activeTab === 'donations' && (
                <div className="space-y-4">
                  <h3 className="text-lg font-black text-white uppercase">Givealittle Campaign Ledger</h3>
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <p className="text-slate-300">Total Raised: <strong className="text-orange-400">$18,450 NZD</strong> (142 Donors)</p>
                  </div>
                </div>
              )}

              {/* MERCH INVENTORY */}
              {activeTab === 'orders' && (
                <div className="space-y-4">
                  <h3 className="text-lg font-black text-white uppercase">Club Shop Inventory Status</h3>
                  <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
                    <p className="text-slate-300">Playing Kits in stock: <strong>48 units</strong></p>
                    <p className="text-slate-300">Pro Hoodies in stock: <strong>32 units</strong></p>
                  </div>
                </div>
              )}

            </div>

            {/* Bottom Footer */}
            <div className="p-4 bg-slate-950 border-t border-slate-800 text-right">
              <button
                onClick={onClose}
                className="px-6 py-2 rounded-xl bg-orange-500 text-slate-950 font-black text-xs uppercase"
              >
                Close Admin Panel
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
