import React from 'react';
import { Train, ShieldCheck, Phone, Mail, Award, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-10 px-4 sm:px-6 border-t border-slate-800 text-xs">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        
        {/* Col 1 */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#0D6EFD] text-white flex items-center justify-center font-bold">
              <Train className="w-5 h-5" />
            </div>
            <span className="font-heading font-extrabold text-base text-white">
              IRCTC NextGen
            </span>
          </div>
          <p className="text-slate-400 text-[11px] leading-relaxed">
            Redesigned for modern usability, fast ticket booking, zero clutter, and complete accessibility compliance for Indian Railways passengers.
          </p>
          <div className="flex items-center gap-2 text-emerald-400 text-[11px] font-semibold">
            <ShieldCheck className="w-4 h-4" /> WCAG AAA Accessible Portal
          </div>
        </div>

        {/* Col 2 */}
        <div>
          <h4 className="font-heading font-extrabold text-white text-xs uppercase tracking-wider mb-3">
            Quick Train Services
          </h4>
          <ul className="space-y-2 text-slate-400 text-[11px]">
            <li className="hover:text-white cursor-pointer transition">Book Train Tickets</li>
            <li className="hover:text-white cursor-pointer transition">Check Live PNR Status</li>
            <li className="hover:text-white cursor-pointer transition">Train Running GPS Status</li>
            <li className="hover:text-white cursor-pointer transition">Tatkal Booking Rules</li>
            <li className="hover:text-white cursor-pointer transition">Vande Bharat Express Routes</li>
          </ul>
        </div>

        {/* Col 3 */}
        <div>
          <h4 className="font-heading font-extrabold text-white text-xs uppercase tracking-wider mb-3">
            Travel Services
          </h4>
          <ul className="space-y-2 text-slate-400 text-[11px]">
            <li className="hover:text-white cursor-pointer transition">IRCTC E-Catering Meals</li>
            <li className="hover:text-white cursor-pointer transition">Retiring Room Reservation</li>
            <li className="hover:text-white cursor-pointer transition">Maharajas' Express Luxury</li>
            <li className="hover:text-white cursor-pointer transition">Bharat Gaurav Tourist Trains</li>
            <li className="hover:text-white cursor-pointer transition">Railway Pass Concession</li>
          </ul>
        </div>

        {/* Col 4 */}
        <div>
          <h4 className="font-heading font-extrabold text-white text-xs uppercase tracking-wider mb-3">
            Passenger Support & Helpline
          </h4>
          <div className="space-y-2 text-slate-400 text-[11px]">
            <p className="flex items-center gap-2 text-white font-bold">
              <Phone className="w-3.5 h-3.5 text-blue-400" /> Railway Helpline: 139
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-3.5 h-3.5 text-blue-400" /> care@irctc.co.in
            </p>
            <p className="text-slate-500 text-[10px] mt-2 leading-tight">
              Designed according to official UI/UX Guidelines: Primary #0D6EFD, Accent #22C55E, 8px Grid Spacing.
            </p>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-[11px] text-slate-500">
        <p>© 2026 IRCTC NextGen Redesign Prototype. All rights reserved.</p>
        <p className="flex items-center gap-1">
          Crafted with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> for Indian Railways Passengers
        </p>
      </div>
    </footer>
  );
};
