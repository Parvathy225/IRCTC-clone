import React from 'react';
import { AlertCircle, Zap, ShieldCheck, Clock, Award } from 'lucide-react';

export const TravelUpdatesAlert: React.FC = () => {
  return (
    <section className="py-6 px-4 sm:px-6 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Card 1: Tatkal Booking Window */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3.5 flex items-start gap-3">
          <div className="p-2 rounded-lg bg-amber-100 text-amber-800 shrink-0 mt-0.5">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-amber-950 font-heading">
              Tatkal Booking Timings
            </h4>
            <p className="text-[11px] text-amber-800 mt-0.5 leading-relaxed">
              AC Classes open at <span className="font-bold">10:00 AM</span>. Non-AC Classes open at <span className="font-bold">11:00 AM</span> one day prior to journey.
            </p>
          </div>
        </div>

        {/* Card 2: Senior Citizen & Aadhaar Verification */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 flex items-start gap-3">
          <div className="p-2 rounded-lg bg-blue-100 text-[#0D6EFD] shrink-0 mt-0.5">
            <ShieldCheck className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-blue-950 font-heading">
              Aadhaar Verified Fast Booking
            </h4>
            <p className="text-[11px] text-blue-800 mt-0.5 leading-relaxed">
              Link your IRCTC user account with Aadhaar to book up to <span className="font-bold">24 tickets per month</span>.
            </p>
          </div>
        </div>

        {/* Card 3: New Vande Bharat Express Expansion */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 flex items-start gap-3">
          <div className="p-2 rounded-lg bg-emerald-100 text-emerald-800 shrink-0 mt-0.5">
            <Zap className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-emerald-950 font-heading">
              10 New Vande Bharat Trains Live
            </h4>
            <p className="text-[11px] text-emerald-800 mt-0.5 leading-relaxed">
              High speed connectivity now operational on Delhi-Varanasi, Bengaluru-Chennai, and Mumbai-Goa routes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
