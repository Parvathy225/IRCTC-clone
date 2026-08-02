import React, { useState } from 'react';
import { INITIAL_TRAINS } from '../data/mockData';
import { Train } from '../types';
import { Train as TrainIcon, Navigation, Clock, MapPin, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';

export const LiveTrainTracker: React.FC = () => {
  const [selectedTrain, setSelectedTrain] = useState<Train>(INITIAL_TRAINS[0]);

  return (
    <div className="py-8 px-4 sm:px-6 max-w-4xl mx-auto">
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xl space-y-6 text-slate-800">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div>
            <div className="flex items-center gap-2">
              <TrainIcon className="w-5 h-5 text-amber-600" />
              <h2 className="text-xl font-extrabold font-heading text-slate-900">
                Live Train Running Status
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              GPS tracked position & station delays
            </p>
          </div>

          <div className="w-full sm:w-64">
            <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">
              Select Train
            </label>
            <select
              value={selectedTrain.id}
              onChange={(e) => {
                const tr = INITIAL_TRAINS.find((t) => t.id === e.target.value);
                if (tr) setSelectedTrain(tr);
              }}
              className="w-full bg-[#F5F7FA] border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 outline-none focus:border-[#0D6EFD]"
            >
              {INITIAL_TRAINS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.number} - {t.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* CURRENT GPS BADGE */}
        <div className="bg-gradient-to-r from-slate-900 to-blue-950 text-white rounded-2xl p-5 shadow-lg flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="bg-emerald-500 text-white text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider inline-flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" /> LIVE GPS POS
            </span>
            <h3 className="font-heading font-extrabold text-lg text-white mt-2">
              {selectedTrain.number} {selectedTrain.name}
            </h3>
            <p className="text-xs text-slate-300 mt-0.5">
              Current Location: <span className="font-bold text-blue-300">Approaching Kanpur Central (Platform 2)</span>
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-xs border border-white/20 p-3 rounded-xl text-center">
            <span className="text-[10px] text-slate-300 font-bold uppercase block">Status</span>
            <span className="text-base font-extrabold text-emerald-400">ON TIME (0 Min Delay)</span>
            <span className="text-[10px] text-slate-300 block mt-0.5">Speed: 130 km/h</span>
          </div>
        </div>

        {/* TIMELINE SIMULATOR */}
        <div className="space-y-4 pt-2">
          <h4 className="font-heading font-extrabold text-sm text-slate-900">
            Station Route Progress
          </h4>

          <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-1 before:bg-blue-200">
            
            {/* Station 1 */}
            <div className="relative flex items-start justify-between bg-emerald-50 p-3.5 rounded-xl border border-emerald-200">
              <span className="absolute -left-6 top-4 w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] font-bold">
                ✓
              </span>
              <div>
                <p className="font-bold text-xs text-slate-900">{selectedTrain.fromStation} ({selectedTrain.fromCode})</p>
                <span className="text-[11px] text-emerald-700 font-semibold">Departed at {selectedTrain.departureTime} (Platform 1)</span>
              </div>
              <span className="bg-emerald-200 text-emerald-900 font-bold text-[10px] px-2 py-0.5 rounded">Completed</span>
            </div>

            {/* Station 2 (Current) */}
            <div className="relative flex items-start justify-between bg-blue-50 p-3.5 rounded-xl border-2 border-[#0D6EFD] shadow-sm">
              <span className="absolute -left-6 top-4 w-4 h-4 rounded-full bg-[#0D6EFD] text-white flex items-center justify-center text-[10px] font-bold animate-ping" />
              <div>
                <p className="font-bold text-xs text-slate-900">Kanpur Central (CNB)</p>
                <span className="text-[11px] text-[#0D6EFD] font-bold">Arriving in 12 mins (Platform 2 predicted)</span>
              </div>
              <span className="bg-[#0D6EFD] text-white font-bold text-[10px] px-2 py-0.5 rounded">NEXT STOP</span>
            </div>

            {/* Station 3 */}
            <div className="relative flex items-start justify-between bg-[#F8FAFC] p-3.5 rounded-xl border border-slate-200">
              <span className="absolute -left-6 top-4 w-4 h-4 rounded-full bg-slate-300" />
              <div>
                <p className="font-bold text-xs text-slate-900">{selectedTrain.toStation} ({selectedTrain.toCode})</p>
                <span className="text-[11px] text-slate-500">Scheduled Arrival: {selectedTrain.arrivalTime}</span>
              </div>
              <span className="bg-slate-100 text-slate-600 font-bold text-[10px] px-2 py-0.5 rounded">Scheduled</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
