import React, { useState } from 'react';
import { Train, SearchParams, TrainClass, ClassAvailability } from '../types';
import { Clock, Filter, Check, ChevronRight, ShieldCheck, Utensils, Star, AlertCircle, ArrowLeft } from 'lucide-react';

interface TrainSearchResultsProps {
  trains: Train[];
  searchParams: SearchParams;
  onModifySearch: () => void;
  onSelectTrainAndClass: (train: Train, selectedClass: TrainClass) => void;
}

export const TrainSearchResults: React.FC<TrainSearchResultsProps> = ({
  trains,
  searchParams,
  onModifySearch,
  onSelectTrainAndClass,
}) => {
  const [selectedTrainType, setSelectedTrainType] = useState<string>('ALL');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('ALL');
  const [onlyAvailable, setOnlyAvailable] = useState<boolean>(searchParams.availableOnly);

  // Filtering logic
  const filteredTrains = trains.filter((train) => {
    // Train Type filter
    if (selectedTrainType !== 'ALL' && train.type !== selectedTrainType) {
      return false;
    }

    // Departure time filter
    const depHour = parseInt(train.departureTime.split(':')[0], 10);
    if (selectedTimeSlot === 'MORNING' && !(depHour >= 6 && depHour < 12)) return false;
    if (selectedTimeSlot === 'AFTERNOON' && !(depHour >= 12 && depHour < 18)) return false;
    if (selectedTimeSlot === 'EVENING' && !(depHour >= 18 && depHour < 24)) return false;
    if (selectedTimeSlot === 'NIGHT' && !(depHour >= 0 && depHour < 6)) return false;

    // Available berth filter
    if (onlyAvailable) {
      const hasAvailable = train.classes.some((c) => c.statusType === 'AVAILABLE');
      if (!hasAvailable) return false;
    }

    // Travel Class filter if specified
    if (searchParams.trainClass !== 'ALL') {
      const hasClass = train.classes.some((c) => c.code === searchParams.trainClass);
      if (!hasClass) return false;
    }

    return true;
  });

  const getStatusBadge = (statusType: ClassAvailability['statusType']) => {
    switch (statusType) {
      case 'AVAILABLE':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      case 'RAC':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'WL':
        return 'bg-rose-100 text-rose-800 border-rose-300';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-300';
    }
  };

  const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="py-8 px-4 sm:px-6 max-w-7xl mx-auto">
      {/* RESULT TOP BAR */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <button
              onClick={onModifySearch}
              className="text-[#0D6EFD] hover:underline flex items-center gap-1 text-xs font-bold mr-2"
            >
              <ArrowLeft className="w-4 h-4" /> Modify
            </button>
            <h2 className="text-lg sm:text-xl font-extrabold font-heading text-slate-900">
              {searchParams.fromStation.city} ({searchParams.fromStation.code}) → {searchParams.toStation.city} ({searchParams.toStation.code})
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Date: <span className="font-bold text-slate-800">{searchParams.date}</span> | Quota: <span className="font-bold text-[#0D6EFD]">{searchParams.quota}</span> | Showing {filteredTrains.length} trains
          </p>
        </div>

        <button
          onClick={onModifySearch}
          className="bg-blue-50 text-[#0D6EFD] hover:bg-blue-100 border border-blue-200 px-4 py-2 rounded-xl text-xs font-bold transition"
        >
          Change Route / Date
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* FILTER SIDEBAR (lg:col-span-3) */}
        <div className="lg:col-span-3 space-y-5">
          <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
              <span className="font-heading font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
                <Filter className="w-4 h-4 text-[#0D6EFD]" /> Filters
              </span>
              <button
                onClick={() => {
                  setSelectedTrainType('ALL');
                  setSelectedTimeSlot('ALL');
                  setOnlyAvailable(false);
                }}
                className="text-[11px] font-bold text-[#0D6EFD] hover:underline"
              >
                Reset
              </button>
            </div>

            {/* Availability Toggle */}
            <div className="mb-5">
              <label className="flex items-center justify-between text-xs font-bold text-slate-800 cursor-pointer p-2.5 bg-emerald-50 rounded-xl border border-emerald-200">
                <span>Available Berth Only</span>
                <input
                  type="checkbox"
                  checked={onlyAvailable}
                  onChange={(e) => setOnlyAvailable(e.target.checked)}
                  className="w-4 h-4 rounded text-[#0D6EFD]"
                />
              </label>
            </div>

            {/* Train Category */}
            <div className="mb-5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                Train Type
              </label>
              <div className="space-y-1.5">
                {[
                  { value: 'ALL', label: 'All Trains' },
                  { value: 'Vande Bharat', label: 'Vande Bharat Express' },
                  { value: 'Rajdhani', label: 'Rajdhani Express' },
                  { value: 'Shatabdi', label: 'Shatabdi Express' },
                  { value: 'Duronto', label: 'Duronto Express' },
                  { value: 'Superfast Express', label: 'Superfast Mail' },
                ].map((type) => (
                  <button
                    key={type.value}
                    onClick={() => setSelectedTrainType(type.value)}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-between transition ${
                      selectedTrainType === type.value
                        ? 'bg-[#0D6EFD] text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span>{type.label}</span>
                    {selectedTrainType === type.value && <Check className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Departure Time Slots */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                Departure Time
              </label>
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { id: 'ALL', label: 'Anytime' },
                  { id: 'NIGHT', label: '00:00 - 06:00' },
                  { id: 'MORNING', label: '06:00 - 12:00' },
                  { id: 'AFTERNOON', label: '12:00 - 18:00' },
                  { id: 'EVENING', label: '18:00 - 24:00' },
                ].map((slot) => (
                  <button
                    key={slot.id}
                    onClick={() => setSelectedTimeSlot(slot.id)}
                    className={`px-2 py-2 rounded-lg text-[11px] font-semibold text-center transition ${
                      selectedTimeSlot === slot.id
                        ? 'bg-[#0D6EFD] text-white font-bold'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {slot.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* TRAIN LISTING RESULTS (lg:col-span-9) */}
        <div className="lg:col-span-9 space-y-4">
          {filteredTrains.length === 0 ? (
            <div className="bg-white rounded-2xl p-10 border border-slate-200 text-center">
              <AlertCircle className="w-10 h-10 text-slate-400 mx-auto mb-3" />
              <h3 className="text-base font-bold text-slate-800 font-heading">
                No trains found matching your filter criteria
              </h3>
              <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                Try clearing filters or choosing flexible dates to view available options.
              </p>
              <button
                onClick={() => {
                  setSelectedTrainType('ALL');
                  setSelectedTimeSlot('ALL');
                  setOnlyAvailable(false);
                }}
                className="mt-4 bg-[#0D6EFD] text-white px-4 py-2 rounded-xl text-xs font-bold"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            filteredTrains.map((train) => (
              <div
                key={train.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:border-blue-300 transition-all"
              >
                {/* TRAIN HEADER & METRICS */}
                <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-slate-100">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="bg-blue-600 text-white font-mono font-extrabold text-xs px-2 py-0.5 rounded">
                        {train.number}
                      </span>
                      <h3 className="font-heading font-extrabold text-slate-900 text-base">
                        {train.name}
                      </h3>
                      {train.type === 'Vande Bharat' && (
                        <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-amber-300">
                          ⚡ Vande Bharat
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-[11px] text-slate-500 mt-1">
                      <span>Runs On:</span>
                      <div className="flex gap-1 font-mono">
                        {train.runsOn.map((runs, idx) => (
                          <span
                            key={idx}
                            className={`px-1 rounded text-[10px] font-bold ${
                              runs ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-400'
                            }`}
                          >
                            {DAYS[idx][0]}
                          </span>
                        ))}
                      </div>
                      <span>•</span>
                      <span className="flex items-center gap-1 text-emerald-700 font-semibold">
                        <ShieldCheck className="w-3.5 h-3.5" /> {train.punctualityScore}% On-Time Rating
                      </span>
                    </div>
                  </div>

                  {train.foodIncluded && (
                    <span className="flex items-center gap-1 text-[11px] font-bold text-orange-700 bg-orange-50 px-2.5 py-1 rounded-lg border border-orange-200">
                      <Utensils className="w-3.5 h-3.5" /> Pantry / Catering Included
                    </span>
                  )}
                </div>

                {/* TIMINGS & ROUTE SCHEDULE */}
                <div className="py-4 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center text-center sm:text-left">
                  {/* From Station */}
                  <div>
                    <p className="text-xl font-extrabold font-heading text-slate-900">
                      {train.departureTime}
                    </p>
                    <p className="text-xs font-bold text-slate-800 mt-0.5">
                      {train.fromStation} ({train.fromCode})
                    </p>
                  </div>

                  {/* Travel Duration & Stops */}
                  <div className="text-center">
                    <span className="text-[11px] font-semibold text-slate-400 block">
                      {train.duration}
                    </span>
                    <div className="relative my-1.5 flex items-center justify-center">
                      <div className="w-full h-0.5 bg-slate-200" />
                      <span className="absolute bg-white px-2 text-[10px] font-bold text-slate-500 border border-slate-200 rounded-full">
                        {train.stopsCount} Stops
                      </span>
                    </div>
                  </div>

                  {/* To Station */}
                  <div className="sm:text-right">
                    <p className="text-xl font-extrabold font-heading text-slate-900">
                      {train.arrivalTime}
                    </p>
                    <p className="text-xs font-bold text-slate-800 mt-0.5">
                      {train.toStation} ({train.toCode})
                    </p>
                  </div>
                </div>

                {/* CLASS AVAILABILITY CHIPS (Click to Book) */}
                <div className="mt-2 pt-3 border-t border-slate-100">
                  <span className="text-[11px] font-bold uppercase text-slate-400 block mb-2">
                    Select Class to Book Ticket:
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {train.classes.map((cls) => (
                      <div
                        key={cls.code}
                        onClick={() => onSelectTrainAndClass(train, cls.code)}
                        className="group bg-[#F5F7FA] hover:bg-blue-50 border border-slate-200 hover:border-[#0D6EFD] rounded-xl p-3 cursor-pointer transition-all flex flex-col justify-between"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-heading font-extrabold text-xs text-slate-900">
                            {cls.code} - {cls.name}
                          </span>
                          <span className="text-xs font-extrabold text-[#0D6EFD]">
                            ₹{cls.price}
                          </span>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <span
                            className={`text-[10px] font-extrabold px-2 py-0.5 rounded border ${getStatusBadge(
                              cls.statusType
                            )}`}
                          >
                            {cls.status}
                          </span>
                          <span className="text-[10px] font-bold text-[#0D6EFD] group-hover:underline flex items-center gap-0.5">
                            Book <ChevronRight className="w-3 h-3" />
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
