import React, { useState, useRef, useEffect } from 'react';
import { Search, ArrowLeftRight, Calendar, Train, ShieldCheck, ChevronDown, Check, Sparkles, MapPin, Tag } from 'lucide-react';
import { Station, SearchParams, TrainClass, Quota } from '../types';
import { STATIONS } from '../data/mockData';

interface HeroBookingCardProps {
  searchParams: SearchParams;
  setSearchParams: React.Dispatch<React.SetStateAction<SearchParams>>;
  onSearch: () => void;
}

export const HeroBookingCard: React.FC<HeroBookingCardProps> = ({
  searchParams,
  setSearchParams,
  onSearch,
}) => {
  const [fromSearch, setFromSearch] = useState(searchParams.fromStation.name);
  const [toSearch, setToSearch] = useState(searchParams.toStation.name);
  const [showFromDropdown, setShowFromDropdown] = useState(false);
  const [showToDropdown, setShowToDropdown] = useState(false);
  const [isSwapping, setIsSwapping] = useState(false);

  const fromRef = useRef<HTMLDivElement>(null);
  const toRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (fromRef.current && !fromRef.current.contains(event.target as Node)) {
        setShowFromDropdown(false);
      }
      if (toRef.current && !toRef.current.contains(event.target as Node)) {
        setShowToDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSwap = () => {
    setIsSwapping(true);
    setTimeout(() => {
      const prevFrom = searchParams.fromStation;
      const prevTo = searchParams.toStation;
      setSearchParams((prev) => ({
        ...prev,
        fromStation: prevTo,
        toStation: prevFrom,
      }));
      setFromSearch(prevTo.name);
      setToSearch(prevFrom.name);
      setIsSwapping(false);
    }, 200);
  };

  const filteredFromStations = STATIONS.filter(
    (s) =>
      s.name.toLowerCase().includes(fromSearch.toLowerCase()) ||
      s.code.toLowerCase().includes(fromSearch.toLowerCase()) ||
      s.city.toLowerCase().includes(fromSearch.toLowerCase())
  );

  const filteredToStations = STATIONS.filter(
    (s) =>
      s.name.toLowerCase().includes(toSearch.toLowerCase()) ||
      s.code.toLowerCase().includes(toSearch.toLowerCase()) ||
      s.city.toLowerCase().includes(toSearch.toLowerCase())
  );

  const handleSelectFrom = (station: Station) => {
    setSearchParams((prev) => ({ ...prev, fromStation: station }));
    setFromSearch(station.name);
    setShowFromDropdown(false);
  };

  const handleSelectTo = (station: Station) => {
    setSearchParams((prev) => ({ ...prev, toStation: station }));
    setToSearch(station.name);
    setShowToDropdown(false);
  };

  // Helper date chips
  const today = new Date().toISOString().split('T')[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  const dayAfter = new Date(Date.now() + 172800000).toISOString().split('T')[0];

  return (
    <div className="relative bg-gradient-to-b from-blue-900 via-blue-800 to-slate-900 pt-8 pb-16 px-4 sm:px-6 overflow-hidden">
      {/* Background Decorative Pattern */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Hero Title Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 text-blue-200 border border-blue-400/30 px-3 py-1 rounded-full text-xs font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Redesigned for Speed & Simplicity</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight font-heading">
            Book Train Tickets <span className="text-blue-400">Instantly</span>
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm max-w-xl mx-auto mt-1">
            Zero hassle railway ticket search, live seat availability, and Tatkal booking with 100% security.
          </p>
        </div>

        {/* MAIN PROMINENT BOOKING CARD (Figma Spec: Primary #0D6EFD, Cards #F5F7FA, Rounded 16px) */}
        <div className="bg-white rounded-2xl shadow-2xl p-5 sm:p-7 border border-slate-200 text-slate-800">
          
          {/* Top Quick Quota Badges */}
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Quota:</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { code: 'GN', label: 'General' },
                  { code: 'TQ', label: 'Tatkal ⚡' },
                  { code: 'PT', label: 'Premium Tatkal' },
                  { code: 'LD', label: 'Ladies' },
                  { code: 'SS', label: 'Sr. Citizen' },
                ].map((q) => (
                  <button
                    key={q.code}
                    type="button"
                    onClick={() => setSearchParams((prev) => ({ ...prev, quota: q.code as Quota }))}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                      searchParams.quota === q.code
                        ? 'bg-[#0D6EFD] text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {q.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="text-xs text-emerald-600 font-medium flex items-center gap-1.5 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>IRCTC Official Direct Integration</span>
            </div>
          </div>

          {/* STATION & JOURNEY INPUTS GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            
            {/* FROM STATION (lg:col-span-4) */}
            <div className="relative lg:col-span-4" ref={fromRef}>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                From Station
              </label>
              <div
                onClick={() => setShowFromDropdown(true)}
                className={`flex items-center gap-3 bg-[#F5F7FA] hover:bg-slate-100 border-2 ${
                  showFromDropdown ? 'border-[#0D6EFD] bg-white ring-2 ring-blue-100' : 'border-slate-200'
                } rounded-xl p-3 cursor-pointer transition-all`}
              >
                <div className="w-9 h-9 rounded-lg bg-blue-100 text-[#0D6EFD] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-extrabold text-slate-900 text-base truncate">
                      {searchParams.fromStation.city}
                    </span>
                    <span className="bg-blue-600 text-white font-mono text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0">
                      {searchParams.fromStation.code}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 truncate">{searchParams.fromStation.name}</p>
                </div>
              </div>

              {/* Station Dropdown Autocomplete */}
              {showFromDropdown && (
                <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl shadow-2xl border border-slate-200 z-50 overflow-hidden max-h-72 flex flex-col">
                  <div className="p-2 border-b border-slate-100 bg-slate-50">
                    <input
                      type="text"
                      value={fromSearch}
                      onChange={(e) => setFromSearch(e.target.value)}
                      placeholder="Type station name or code..."
                      className="w-full text-xs px-3 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#0D6EFD]"
                      autoFocus
                    />
                  </div>
                  <div className="overflow-y-auto divide-y divide-slate-100">
                    {filteredFromStations.map((st) => (
                      <div
                        key={st.code}
                        onClick={() => handleSelectFrom(st)}
                        className="p-3 hover:bg-blue-50 cursor-pointer flex items-center justify-between transition"
                      >
                        <div>
                          <p className="text-xs font-bold text-slate-900">{st.city} - {st.name}</p>
                          <p className="text-[11px] text-slate-500">{st.state}</p>
                        </div>
                        <span className="bg-slate-100 text-slate-700 font-mono text-xs font-bold px-2 py-0.5 rounded">
                          {st.code}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* SWAP STATIONS BUTTON (lg:col-span-1) */}
            <div className="flex justify-center my-[-8px] lg:my-0 lg:col-span-1">
              <button
                type="button"
                onClick={handleSwap}
                className={`w-10 h-10 rounded-full bg-white border-2 border-slate-200 text-[#0D6EFD] hover:bg-blue-50 hover:border-blue-400 flex items-center justify-center shadow-sm transition-transform duration-300 ${
                  isSwapping ? 'rotate-180 scale-110' : ''
                }`}
                title="Swap From and To stations"
              >
                <ArrowLeftRight className="w-4 h-4" />
              </button>
            </div>

            {/* TO STATION (lg:col-span-4) */}
            <div className="relative lg:col-span-4" ref={toRef}>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                To Station
              </label>
              <div
                onClick={() => setShowToDropdown(true)}
                className={`flex items-center gap-3 bg-[#F5F7FA] hover:bg-slate-100 border-2 ${
                  showToDropdown ? 'border-[#0D6EFD] bg-white ring-2 ring-blue-100' : 'border-slate-200'
                } rounded-xl p-3 cursor-pointer transition-all`}
              >
                <div className="w-9 h-9 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-extrabold text-slate-900 text-base truncate">
                      {searchParams.toStation.city}
                    </span>
                    <span className="bg-emerald-600 text-white font-mono text-[10px] font-bold px-1.5 py-0.5 rounded shrink-0">
                      {searchParams.toStation.code}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 truncate">{searchParams.toStation.name}</p>
                </div>
              </div>

              {/* Station Dropdown Autocomplete */}
              {showToDropdown && (
                <div className="absolute left-0 right-0 top-full mt-2 bg-white rounded-xl shadow-2xl border border-slate-200 z-50 overflow-hidden max-h-72 flex flex-col">
                  <div className="p-2 border-b border-slate-100 bg-slate-50">
                    <input
                      type="text"
                      value={toSearch}
                      onChange={(e) => setToSearch(e.target.value)}
                      placeholder="Type station name or code..."
                      className="w-full text-xs px-3 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#0D6EFD]"
                      autoFocus
                    />
                  </div>
                  <div className="overflow-y-auto divide-y divide-slate-100">
                    {filteredToStations.map((st) => (
                      <div
                        key={st.code}
                        onClick={() => handleSelectTo(st)}
                        className="p-3 hover:bg-blue-50 cursor-pointer flex items-center justify-between transition"
                      >
                        <div>
                          <p className="text-xs font-bold text-slate-900">{st.city} - {st.name}</p>
                          <p className="text-[11px] text-slate-500">{st.state}</p>
                        </div>
                        <span className="bg-slate-100 text-slate-700 font-mono text-xs font-bold px-2 py-0.5 rounded">
                          {st.code}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* JOURNEY DATE (lg:col-span-3) */}
            <div className="lg:col-span-3">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Departure Date
              </label>
              <div className="relative bg-[#F5F7FA] border-2 border-slate-200 rounded-xl p-3 focus-within:border-[#0D6EFD] focus-within:bg-white transition">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#0D6EFD] shrink-0" />
                  <input
                    type="date"
                    value={searchParams.date}
                    min={today}
                    onChange={(e) => setSearchParams((prev) => ({ ...prev, date: e.target.value }))}
                    className="w-full text-xs font-bold text-slate-900 bg-transparent outline-none cursor-pointer"
                  />
                </div>
              </div>
            </div>

          </div>

          {/* QUICK DATE SELECTION CHIPS */}
          <div className="flex flex-wrap items-center gap-2 mt-3 text-xs text-slate-600">
            <span className="font-semibold text-slate-400 text-[11px] uppercase">Quick Date:</span>
            <button
              type="button"
              onClick={() => setSearchParams((prev) => ({ ...prev, date: today }))}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition ${
                searchParams.date === today ? 'bg-blue-100 text-[#0D6EFD] font-bold' : 'bg-slate-100 hover:bg-slate-200'
              }`}
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => setSearchParams((prev) => ({ ...prev, date: tomorrow }))}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition ${
                searchParams.date === tomorrow ? 'bg-blue-100 text-[#0D6EFD] font-bold' : 'bg-slate-100 hover:bg-slate-200'
              }`}
            >
              Tomorrow
            </button>
            <button
              type="button"
              onClick={() => setSearchParams((prev) => ({ ...prev, date: dayAfter }))}
              className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition ${
                searchParams.date === dayAfter ? 'bg-blue-100 text-[#0D6EFD] font-bold' : 'bg-slate-100 hover:bg-slate-200'
              }`}
            >
              Day After
            </button>
          </div>

          {/* SECOND ROW: CLASS DROPDOWN & SMART TOGGLES */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-4 mt-5 pt-4 border-t border-slate-100 items-center">
            
            {/* CLASS SELECTION DROPDOWN (md:col-span-5) */}
            <div className="md:col-span-5">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Travel Class
              </label>
              <div className="relative">
                <select
                  value={searchParams.trainClass}
                  onChange={(e) => setSearchParams((prev) => ({ ...prev, trainClass: e.target.value as any }))}
                  className="w-full bg-[#F5F7FA] border-2 border-slate-200 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-900 outline-none focus:border-[#0D6EFD] focus:bg-white appearance-none cursor-pointer"
                >
                  <option value="ALL">All Classes (Vande Bharat, Rajdhani, Express)</option>
                  <option value="EC">Executive Anubhuti / Chair Car (EC)</option>
                  <option value="1A">AC First Class (1A)</option>
                  <option value="2A">AC 2 Tier (2A)</option>
                  <option value="3A">AC 3 Tier (3A)</option>
                  <option value="3E">AC 3 Economy (3E)</option>
                  <option value="CC">AC Chair Car (CC)</option>
                  <option value="SL">Sleeper (SL)</option>
                  <option value="2S">Second Sitting (2S)</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-500 absolute right-3 top-3 pointer-events-none" />
              </div>
            </div>

            {/* SMART CHECKBOXES (md:col-span-7) */}
            <div className="md:col-span-7 flex flex-wrap gap-4 items-center">
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={searchParams.flexibleDate}
                  onChange={(e) => setSearchParams((prev) => ({ ...prev, flexibleDate: e.target.checked }))}
                  className="w-4 h-4 rounded text-[#0D6EFD] focus:ring-[#0D6EFD]"
                />
                <span>Flexible with Date</span>
              </label>

              <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={searchParams.availableOnly}
                  onChange={(e) => setSearchParams((prev) => ({ ...prev, availableOnly: e.target.checked }))}
                  className="w-4 h-4 rounded text-[#0D6EFD] focus:ring-[#0D6EFD]"
                />
                <span className="text-emerald-700 font-bold">Train with Available Berth Only</span>
              </label>
            </div>

          </div>

          {/* MAIN PROMINENT SEARCH CTA BUTTON (Primary #0D6EFD) */}
          <div className="mt-6">
            <button
              type="button"
              onClick={onSearch}
              className="w-full bg-[#0D6EFD] hover:bg-blue-700 active:bg-blue-800 text-white font-heading font-extrabold text-base py-3.5 px-6 rounded-xl shadow-lg shadow-blue-500/30 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
            >
              <Search className="w-5 h-5 stroke-[2.5]" />
              <span>SEARCH TRAINS</span>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};
