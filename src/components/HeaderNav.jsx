import React, { useState } from 'react';
import { 
  Ship, 
  LayoutDashboard, 
  Package, 
  MapPin, 
  AlertTriangle, 
  Building2, 
  ShieldCheck, 
  BookMarked, 
  Bell, 
  Search, 
  PlusCircle, 
  User, 
  ChevronDown,
  DollarSign,
  LogOut,
  Sun,
  Moon
} from 'lucide-react';
import { CURRENCY_SYMBOLS } from '../data/groupCData';

export default function HeaderNav({
  activeView,
  setActiveView,
  currentUserRole,
  setCurrentUserRole,
  currentUser,
  onLogout,
  onSwitchUserRole,
  allowRoleSwitch = true,
  isFirebaseMode = false,
  currency = 'AUD',
  setCurrency,
  searchQuery,
  setSearchQuery,
  onOpenNewShipmentModal,
  notifications = [],
  theme = 'light',
  onToggleTheme
}) {
  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showCurrencyDropdown, setShowCurrencyDropdown] = useState(false);
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);

  const unreadNotifs = notifications.filter((n) => !n.read).length;

  const roles = [
    { id: 'admin', label: 'Administrator', badge: 'Full Access', desc: 'System configuration, all shipments, Firestore data model, and audit logs.' },
    { id: 'operator', label: 'Logistics Operator', badge: 'Dispatch & Ops', desc: 'Manage cargo lifecycle, live waypoints, and biosecurity exception resolution.' },
    { id: 'customer', label: 'Customer Portal', badge: 'PT Agromakmur', desc: 'Track my timber consignments, view ETA countdown, and review multi-currency invoices.' }
  ];

  const currencies = [
    { code: 'AUD', label: 'Australian Dollar (A$)', region: 'Australia (Destination)' },
    { code: 'IDR', label: 'Indonesian Rupiah (Rp)', region: 'Indonesia (Origin)' },
    { code: 'SGD', label: 'Singapore Dollar (S$)', region: 'Singapore (Transshipment)' },
    { code: 'USD', label: 'US Dollar ($)', region: 'Global Maritime Standard' }
  ];

  const navMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'shipments', label: 'Shipments', icon: Package },
    { id: 'tracking', label: 'Live Vessel Radar', icon: MapPin },
    { id: 'exceptions', label: 'Exceptions Hub', icon: AlertTriangle },
    { id: 'master', label: 'Ports & Carriers', icon: Building2 },
    { id: 'audit', label: 'Audit Logs', icon: ShieldCheck, adminOnly: true },
    { id: 'tech-spec', label: 'Technical Specs & ERD', icon: BookMarked }
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-900 border-b border-slate-800 text-slate-100 shadow-xl select-none">
      
      {/* Top Trade Corridor Information Bar */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border-b border-slate-800/80 px-4 sm:px-6 py-1.5 flex flex-wrap items-center justify-between text-[11px] gap-2">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 font-bold text-cyan-400">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            CARGOTRACE MARITIME NETWORK
          </span>
          <span className="text-slate-600 hidden sm:inline">•</span>
          <span className="text-slate-300 hidden sm:inline font-mono">
            Group C Trade Corridor: <strong>Southeast Asia (Surabaya / Jakarta / Singapore) ➔ Australia (Melbourne / Sydney / Fremantle)</strong>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-amber-400 font-mono text-[10px] bg-amber-950/80 border border-amber-800/60 px-2 py-0.5 rounded">
            Group C Delay Cap: 24h Threshold
          </span>
        </div>
      </div>

      {/* Main Action Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Logo */}
          <div 
            onClick={() => setActiveView('dashboard')}
            className="flex items-center gap-3 cursor-pointer shrink-0"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-cyan-500/25">
              <Ship className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-xl text-white tracking-tight">CargoTrace</span>
                <span className="text-[10px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 px-1.5 py-0.5 rounded font-mono font-bold">
                  GLOBAL
                </span>
              </div>
              <p className="text-[10px] text-slate-400 hidden sm:block">Trans-Oceanic Supply Chain Visibility</p>
            </div>
          </div>

          {/* Quick Search Input */}
          <div className="relative flex-1 max-w-xs md:max-w-sm hidden md:block">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search shipment number, vessel, commodity..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-800/90 border border-slate-700/80 rounded-xl pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition"
            />
          </div>

          {/* Right Controls: Currency Switcher, New Shipment, Notifications, User Auth & Role Switcher */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Multi-Currency Switcher (Requested for Group C: AUD, IDR, SGD, USD) */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowCurrencyDropdown(!showCurrencyDropdown);
                  setShowRoleDropdown(false);
                  setShowNotifDropdown(false);
                }}
                className="flex items-center gap-1.5 bg-slate-800/90 hover:bg-slate-700 border border-slate-700 px-2.5 py-1.5 rounded-xl text-xs font-semibold text-slate-200 transition cursor-pointer"
                title="Regional Freight Currency Converter"
              >
                <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                <span className="font-mono font-bold text-emerald-400">{currency}</span>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {showCurrencyDropdown && (
                <div className="absolute right-0 top-11 w-64 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-2 z-50 space-y-1">
                  <div className="px-2 py-1 border-b border-slate-800">
                    <span className="text-[10px] font-bold uppercase text-slate-400 block">
                      Regional Corridor Currencies
                    </span>
                    <span className="text-[10px] text-slate-500">SEA ➔ Australia Trade Lane</span>
                  </div>

                  {currencies.map((curr) => (
                    <div
                      key={curr.code}
                      onClick={() => {
                        setCurrency(curr.code);
                        setShowCurrencyDropdown(false);
                      }}
                      className={`p-2.5 rounded-xl cursor-pointer transition text-xs flex items-center justify-between ${
                        currency === curr.code
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                          : 'hover:bg-slate-800 text-slate-300'
                      }`}
                    >
                      <div>
                        <span className="font-bold font-mono">{curr.code}</span>
                        <span className="text-[10px] text-slate-400 block">{curr.region}</span>
                      </div>
                      <span className="font-mono text-xs font-bold text-slate-400">
                        {CURRENCY_SYMBOLS[curr.code]}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* New Shipment Button */}
            {currentUserRole !== 'customer' && (
              <button
                onClick={onOpenNewShipmentModal}
                className="hidden sm:inline-flex items-center gap-1.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white px-3.5 py-1.5 rounded-xl text-xs font-bold shadow-md shadow-cyan-500/20 transition cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>New Consignment</span>
              </button>
            )}

            {/* Theme Toggle Button (Light Mode Putih / Dark Mode Gelap) */}
            <button
              onClick={onToggleTheme}
              className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl relative transition cursor-pointer flex items-center gap-1.5"
              title={theme === 'light' ? 'Beralih ke Mode Gelap' : 'Beralih ke Mode Terang (Background Putih)'}
            >
              {theme === 'light' ? (
                <>
                  <Moon className="w-4 h-4 text-indigo-500" />
                  <span className="hidden md:inline text-[10px] font-bold font-mono text-slate-600">Gelap</span>
                </>
              ) : (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span className="hidden md:inline text-[10px] font-bold font-mono text-amber-300">Putih</span>
                </>
              )}
            </button>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowNotifDropdown(!showNotifDropdown);
                  setShowRoleDropdown(false);
                  setShowCurrencyDropdown(false);
                }}
                className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl relative transition cursor-pointer"
                title="System Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadNotifs > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse">
                    {unreadNotifs}
                  </span>
                )}
              </button>

              {showNotifDropdown && (
                <div className="absolute right-0 top-11 w-80 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-3 z-50 space-y-2">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                    <span className="text-xs font-bold text-white">Notifications ({notifications.length})</span>
                    <span className="text-[10px] text-cyan-400 font-mono">Live Feed</span>
                  </div>

                  <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                    {notifications.map((n) => (
                      <div key={n.id} className="p-2.5 rounded-xl bg-slate-800/70 border border-slate-700/60 text-xs space-y-1">
                        <div className="flex items-center justify-between">
                          <span className={`text-[10px] font-bold uppercase px-1.5 py-0.5 rounded ${
                            n.type === 'EXCEPTION' ? 'bg-red-950 text-red-300 border border-red-800' :
                            'bg-emerald-950 text-emerald-300 border border-emerald-800'
                          }`}>
                            {n.type}
                          </span>
                          <span className="text-[10px] text-slate-400">{n.time}</span>
                        </div>
                        <h5 className="font-semibold text-white text-[11px]">{n.title}</h5>
                        <p className="text-[11px] text-slate-300 leading-tight">{n.msg}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Authenticated User Profile & Role Switcher */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowRoleDropdown(!showRoleDropdown);
                  setShowCurrencyDropdown(false);
                  setShowNotifDropdown(false);
                }}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border transition text-xs font-semibold cursor-pointer ${
                  currentUserRole === 'admin'
                    ? 'bg-purple-950/70 text-purple-200 border-purple-700 hover:bg-purple-900/60'
                    : currentUserRole === 'operator'
                    ? 'bg-blue-950/70 text-blue-200 border-blue-700 hover:bg-blue-900/60'
                    : 'bg-emerald-950/70 text-emerald-200 border-emerald-700 hover:bg-emerald-900/60'
                }`}
              >
                <div className={`w-5 h-5 rounded-lg bg-gradient-to-tr ${
                  currentUserRole === 'admin' ? 'from-purple-500 to-indigo-600' :
                  currentUserRole === 'operator' ? 'from-blue-500 to-cyan-600' :
                  'from-emerald-500 to-teal-600'
                } flex items-center justify-center text-[10px] font-bold text-white shadow`}>
                  {currentUser?.name ? currentUser.name.charAt(0) : <User className="w-3 h-3" />}
                </div>

                <div className="text-left hidden sm:block max-w-[130px] truncate">
                  <span className="block text-[10px] text-slate-400 leading-none truncate font-medium">
                    {currentUser?.name ? currentUser.name.split(' ')[0] : 'User'}
                  </span>
                  <span className="font-bold capitalize text-[11px] tracking-wide">{currentUserRole}</span>
                </div>
                <ChevronDown className="w-3 h-3 text-slate-400" />
              </button>

              {showRoleDropdown && (
                <div className="absolute right-0 top-11 w-80 bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl p-3 z-50 space-y-3">
                  
                  {/* Active User Card Header */}
                  <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 rounded-xl bg-gradient-to-tr ${
                        currentUserRole === 'admin' ? 'from-purple-500 to-indigo-600' :
                        currentUserRole === 'operator' ? 'from-blue-500 to-cyan-600' :
                        'from-emerald-500 to-teal-600'
                      } flex items-center justify-center text-xs font-bold text-white shadow`}>
                        {currentUser?.name ? currentUser.name.charAt(0) : 'U'}
                      </div>
                      <div className="overflow-hidden">
                        <div className="flex items-center gap-1.5">
                          <h4 className="text-xs font-bold text-white truncate">{currentUser?.name || 'Authenticated User'}</h4>
                          <span className={`text-[9px] uppercase px-1 rounded font-mono font-bold ${
                            currentUserRole === 'admin' ? 'bg-purple-900 text-purple-200' :
                            currentUserRole === 'operator' ? 'bg-blue-900 text-blue-200' :
                            'bg-emerald-900 text-emerald-200'
                          }`}>
                            {currentUserRole}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-400 truncate">{currentUser?.email || 'user@cargotrace.com'}</p>
                      </div>
                    </div>

                    <div className="text-[10px] text-slate-400 flex items-center justify-between border-t border-slate-800/80 pt-1.5">
                      <span className="truncate">{currentUser?.company || 'CargoTrace Network'}</span>
                      <span className="text-emerald-400 font-mono flex items-center gap-1 shrink-0">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                        {isFirebaseMode ? 'Firebase Auth' : 'Demo Session'}
                      </span>
                    </div>
                  </div>

                  {/* Switch Persona / Role Section */}
                  {allowRoleSwitch && (
                  <div>
                    <div className="flex items-center justify-between mb-1.5 px-1">
                      <span className="text-[10px] font-bold uppercase text-slate-400">
                        Ganti Peran / Role (RBAC)
                      </span>
                      <span className="text-[9px] text-cyan-400 font-mono">Demo Quick Switch</span>
                    </div>

                    <div className="space-y-1">
                      {roles.map((r) => (
                        <div
                          key={r.id}
                          onClick={() => {
                            if (onSwitchUserRole) {
                              onSwitchUserRole(r.id);
                            } else {
                              setCurrentUserRole(r.id);
                            }
                            setShowRoleDropdown(false);
                          }}
                          className={`p-2 rounded-xl cursor-pointer transition text-xs space-y-0.5 ${
                            currentUserRole === r.id
                              ? 'bg-blue-600 text-white shadow-md'
                              : 'hover:bg-slate-800 text-slate-300'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-[11px]">{r.label}</span>
                            <span className="text-[9px] px-1.5 py-0.2 rounded bg-black/30 font-mono">
                              {r.badge}
                            </span>
                          </div>
                          <p className={`text-[10px] leading-tight ${currentUserRole === r.id ? 'text-blue-100' : 'text-slate-400'}`}>
                            {r.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                  )}

                  {/* Logout Button */}
                  <div className="pt-1 border-t border-slate-800">
                    <button
                      type="button"
                      onClick={() => {
                        setShowRoleDropdown(false);
                        if (onLogout) onLogout();
                      }}
                      className="w-full py-2 px-3 rounded-xl bg-red-950/40 hover:bg-red-900/60 text-red-200 border border-red-800/60 text-xs font-bold flex items-center justify-center gap-2 transition cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5 text-red-400" />
                      <span>Keluar (Logout Akun)</span>
                    </button>
                  </div>

                </div>
              )}
            </div>

          </div>
        </div>

        {/* Navigation Tabs Bar */}
        <div className="flex items-center gap-1 overflow-x-auto pb-2 scrollbar-none border-t border-slate-800/80 pt-1">
          {navMenuItems.map((item) => {
            if (item.adminOnly && currentUserRole !== 'admin') {
              return null;
            }

            const Icon = item.icon;
            const isActive = activeView === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                  isActive
                    ? 'bg-cyan-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

      </div>
    </header>
  );
}
