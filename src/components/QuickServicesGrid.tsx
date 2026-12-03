import React from 'react';
import {
  Zap,
  FileWarning,
  ParkingSquare,
  Car,
  Sparkles,
  Shield,
  BadgeIndianRupee,
  Droplets,
  KeyRound,
  RefreshCw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

export const QuickServicesGrid: React.FC = () => {
  const { jumpToFastagTab, jumpToServiceTab } = useApp();

  const items = [
    {
      title: 'FASTag Recharge',
      subtitle: 'UPI, QR & Cards',
      badge: 'Instant',
      icon: Zap,
      color: 'bg-blue-50 text-[#004C8F] border-blue-100',
      onClick: () => jumpToFastagTab('recharge'),
    },
    {
      title: 'E-Challan',
      subtitle: 'Check & Pay Online',
      badge: 'Parivahan',
      icon: FileWarning,
      color: 'bg-amber-50 text-amber-700 border-amber-100',
      onClick: () => jumpToServiceTab('challan'),
    },
    {
      title: 'Smart Parking',
      subtitle: 'Book Malls & Airports',
      badge: '3s Entry',
      icon: ParkingSquare,
      color: 'bg-indigo-50 text-[#5B3FE4] border-indigo-100',
      onClick: () => jumpToServiceTab('parking'),
    },
    {
      title: 'Annual Pass',
      subtitle: '200 Trips @ ₹3,000',
      badge: 'NHAI New',
      icon: Sparkles,
      color: 'bg-purple-50 text-purple-700 border-purple-100',
      onClick: () => jumpToFastagTab('annual-pass'),
    },
    {
      title: 'Vehicle Owner',
      subtitle: 'RTO, RC & PUCC',
      badge: 'Vahan',
      icon: Car,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-100',
      onClick: () => jumpToServiceTab('rto'),
    },
    {
      title: 'Auto-Recharge',
      subtitle: 'Zero Blacklist Risk',
      badge: 'UPI Autopay',
      icon: RefreshCw,
      color: 'bg-sky-50 text-sky-700 border-sky-100',
      onClick: () => jumpToFastagTab('auto-recharge'),
    },
    {
      title: 'Car Insurance',
      subtitle: 'Instant Policy Quote',
      badge: 'Save 65%',
      icon: Shield,
      color: 'bg-teal-50 text-teal-700 border-teal-100',
      onClick: () => jumpToServiceTab('rto'),
    },
    {
      title: 'Car Wash',
      subtitle: 'Doorstep Foam Spa',
      badge: 'From ₹299',
      icon: Droplets,
      color: 'bg-cyan-50 text-cyan-700 border-cyan-100',
      onClick: () => jumpToServiceTab('services'),
    },
    {
      title: 'Valet Services',
      subtitle: 'Events & Malls',
      badge: 'Verified',
      icon: KeyRound,
      color: 'bg-rose-50 text-rose-700 border-rose-100',
      onClick: () => jumpToServiceTab('services'),
    },
    {
      title: 'Car Loan EMI',
      subtitle: 'Instant Eligibility',
      badge: '8.75% p.a.',
      icon: BadgeIndianRupee,
      color: 'bg-orange-50 text-orange-700 border-orange-100',
      onClick: () => jumpToServiceTab('services'),
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#5B3FE4]">
            Do More with FASTpay
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
            One Super-Portal for Every Vehicle Need
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-slate-500">
          Click any service below to launch its interactive workflow
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.title}
              onClick={item.onClick}
              className="group text-left bg-white rounded-2xl border border-slate-200/90 p-4 hover:border-[#5B3FE4]/50 hover:shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col justify-between"
            >
              <div className="flex items-start justify-between gap-2">
                <div
                  className={`h-11 w-11 rounded-xl border flex items-center justify-center ${item.color} group-hover:scale-105 transition-transform`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 group-hover:bg-indigo-50 group-hover:text-[#5B3FE4] transition">
                  {item.badge}
                </span>
              </div>
              <div className="mt-3.5">
                <h3 className="text-sm font-bold text-slate-900 group-hover:text-[#004C8F] transition">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">{item.subtitle}</p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
