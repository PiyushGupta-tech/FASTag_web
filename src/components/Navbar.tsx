import React, { useState } from 'react';
import {
  ShieldCheck,
  PhoneCall,
  UserCircle2,
  Menu,
  X,
  Building2,
  User,
  Wallet,
  Sparkles,
  LogOut,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FastpayLogo } from './FastpayLogo';

export const Navbar: React.FC = () => {
  const {
    accountMode,
    setAccountMode,
    session,
    setIsPortalOpen,
    logoutSession,
    jumpToFastagTab,
    jumpToServiceTab,
    vehicles,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const totalBalance = vehicles.reduce((sum, v) => sum + v.walletBalance, 0);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header className="sticky top-0 z-40 w-full shadow-sm">
      {/* Top Bank-style Utility Bar */}
      <div className="bg-[#0B1F3A] text-slate-200 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="inline-flex rounded-md bg-white/10 p-0.5">
              <button
                onClick={() => setAccountMode('retail')}
                className={`flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-semibold transition cursor-pointer ${
                  accountMode === 'retail'
                    ? 'bg-white text-[#0B1F3A] shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <User className="h-3 w-3" />
                Retail
              </button>
              <button
                onClick={() => setAccountMode('corporate')}
                className={`flex items-center gap-1 px-2.5 py-0.5 rounded text-[11px] font-semibold transition cursor-pointer ${
                  accountMode === 'corporate'
                    ? 'bg-white text-[#0B1F3A] shadow-sm'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Building2 className="h-3 w-3" />
                Corporate Fleet
              </button>
            </div>
            <span className="hidden md:inline-flex items-center gap-1 text-emerald-300 font-medium ml-2">
              <ShieldCheck className="h-3.5 w-3.5" />
              NETC & NPCI Certified Portal
            </span>
          </div>

          <div className="flex items-center gap-4 text-[11px]">
            <span className="hidden sm:inline text-slate-300">
              Missed Call Balance: <strong className="text-white">720-805-3999</strong>
            </span>
            <span className="hidden lg:inline text-slate-300">
              WhatsApp: <strong className="text-white">70-700-222-22</strong>
            </span>
            <a
              href="#support"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('fees-faq');
              }}
              className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 font-semibold"
            >
              <PhoneCall className="h-3 w-3" />
              NHAI 1033
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="shrink-0"
            aria-label="FASTpay Home"
          >
            <FastpayLogo variant="light" size="md" />
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-slate-700">
            <button
              onClick={() => jumpToFastagTab('recharge')}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 hover:text-[#004C8F] transition cursor-pointer"
            >
              Recharge
            </button>
            <button
              onClick={() => jumpToFastagTab('apply')}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 hover:text-[#004C8F] transition cursor-pointer"
            >
              Apply FASTag
            </button>
            <button
              onClick={() => jumpToFastagTab('annual-pass')}
              className="px-3 py-2 rounded-lg hover:bg-indigo-50 hover:text-[#5B3FE4] transition flex items-center gap-1 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#5B3FE4]" />
              Annual Pass
            </button>
            <button
              onClick={() => jumpToServiceTab('challan')}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 hover:text-[#004C8F] transition cursor-pointer"
            >
              E-Challan
            </button>
            <button
              onClick={() => jumpToServiceTab('parking')}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 hover:text-[#004C8F] transition cursor-pointer"
            >
              Smart Parking
            </button>
            <button
              onClick={() => jumpToFastagTab('track')}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 hover:text-[#004C8F] transition cursor-pointer"
            >
              Track & KYC
            </button>
            <button
              onClick={() => scrollTo('business')}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 hover:text-[#004C8F] transition cursor-pointer"
            >
              For Business
            </button>
            <button
              onClick={() => scrollTo('fees-faq')}
              className="px-3 py-2 rounded-lg hover:bg-slate-100 hover:text-[#004C8F] transition cursor-pointer"
            >
              Fees & FAQs
            </button>
          </nav>

          {/* Right Auth / Portal CTA */}
          <div className="flex items-center gap-2.5">
            {session.isLoggedIn ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPortalOpen(true)}
                  className="flex items-center gap-2 rounded-xl bg-blue-50 border border-blue-200 px-3 py-2 text-xs sm:text-sm font-semibold text-[#004C8F] hover:bg-blue-100 transition cursor-pointer"
                >
                  <Wallet className="h-4 w-4 text-[#004C8F]" />
                  <span className="hidden sm:inline">{session.name.split(' ')[0]}</span>
                  <span className="bg-[#004C8F] text-white text-xs px-2 py-0.5 rounded-md font-bold">
                    ₹{totalBalance.toLocaleString('en-IN')}
                  </span>
                </button>
                <button
                  onClick={logoutSession}
                  className="p-2 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                  title="Sign Out"
                >
                  <LogOut className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsPortalOpen(true)}
                className="flex items-center gap-2 rounded-xl bg-[#004C8F] hover:bg-[#003a70] text-white px-4 py-2 text-sm font-semibold shadow-sm transition cursor-pointer"
              >
                <UserCircle2 className="h-4 w-4" />
                <span>Portal Login</span>
              </button>
            )}

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 shadow-lg px-4 py-3 space-y-1">
          {[
            { label: 'Quick Recharge', action: () => jumpToFastagTab('recharge') },
            { label: 'Apply New FASTag', action: () => jumpToFastagTab('apply') },
            { label: 'Activate Annual Pass (₹3,000)', action: () => jumpToFastagTab('annual-pass') },
            { label: 'Auto-Recharge Setup', action: () => jumpToFastagTab('auto-recharge') },
            { label: 'Track Dispatch & Video-KYC', action: () => jumpToFastagTab('track') },
            { label: 'E-Challan Check & Pay', action: () => jumpToServiceTab('challan') },
            { label: 'Smart Parking Booking', action: () => jumpToServiceTab('parking') },
            { label: 'Park+ for Business', action: () => scrollTo('business') },
            { label: 'Fees, FAQs & Support', action: () => scrollTo('fees-faq') },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => {
                setMobileMenuOpen(false);
                item.action();
              }}
              className="w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-[#004C8F]"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};
