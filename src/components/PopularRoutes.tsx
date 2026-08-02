import React from 'react';
import { RouteCardData } from '../types';
import { POPULAR_ROUTES, STATIONS } from '../data/mockData';
import { ArrowRight, Clock, Train, Sparkles } from 'lucide-react';

interface PopularRoutesProps {
  onSelectRoute: (fromCode: string, toCode: string) => void;
}

export const PopularRoutes: React.FC<PopularRoutesProps> = ({ onSelectRoute }) => {
  return (
    <section className="py-10 px-4 sm:px-6 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D6EFD] bg-blue-50 px-2.5 py-1 rounded-md mb-1">
              <Sparkles className="w-3.5 h-3.5" /> Featured Corridors
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold font-heading text-slate-900">
              Popular Train Routes
            </h2>
          </div>
          <p className="text-xs text-slate-500">Instant one-click availability check</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {POPULAR_ROUTES.map((route) => (
            <div
              key={route.id}
              onClick={() => onSelectRoute(route.fromCode, route.toCode)}
              className="group bg-[#F5F7FA] hover:bg-white rounded-2xl p-4 border border-slate-200 hover:border-[#0D6EFD] shadow-xs hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
            >
              <div>
                <div className="relative h-32 rounded-xl overflow-hidden mb-3">
                  <img
                    src={route.image}
                    alt={`${route.fromCity} to ${route.toCity}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                  {route.badge && (
                    <span className="absolute top-2 left-2 bg-[#22C55E] text-white text-[10px] font-bold px-2 py-0.5 rounded-md shadow-xs">
                      {route.badge}
                    </span>
                  )}
                  <div className="absolute bottom-2 left-2 right-2 text-white flex items-center justify-between text-xs font-bold">
                    <span>{route.fromCode}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-blue-300" />
                    <span>{route.toCode}</span>
                  </div>
                </div>

                <h3 className="font-heading font-extrabold text-sm text-slate-900 flex items-center justify-between">
                  <span>{route.fromCity} to {route.toCity}</span>
                </h3>

                <div className="flex items-center gap-3 text-xs text-slate-500 mt-2">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" /> {route.duration}
                  </span>
                  <span className="flex items-center gap-1">
                    <Train className="w-3.5 h-3.5 text-slate-400" /> {route.trainCount} Daily Trains
                  </span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400">Fares From</span>
                  <p className="text-base font-extrabold text-[#0D6EFD]">₹{route.startingPrice}</p>
                </div>
                <span className="w-8 h-8 rounded-full bg-blue-100 text-[#0D6EFD] group-hover:bg-[#0D6EFD] group-hover:text-white flex items-center justify-center transition">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
