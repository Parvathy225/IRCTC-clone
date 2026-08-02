import React, { useState } from 'react';
import { Train, Search, Ticket, Utensils, Compass, Eye, Accessibility, LayoutGrid, FileText, ChevronDown, Check, User, Sparkles, ShieldCheck, Phone } from 'lucide-react';

interface HeaderProps {
  activeTab: 'book' | 'pnr' | 'status' | 'catering' | 'tourism';
  setActiveTab: (tab: 'book' | 'pnr' | 'status' | 'catering' | 'tourism') => void;
  viewMode: 'app' | 'figma' | 'casestudy';
  setViewMode: (mode: 'app' | 'figma' | 'casestudy') => void;
  accessibilityOptions: {
    largeText: boolean;
    highContrast: boolean;
    dyslexicFont: boolean;
  };
  setAccessibilityOptions: React.Dispatch<React.SetStateAction<{
    largeText: boolean;
    highContrast: boolean;
    dyslexicFont: boolean;
  }>>;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  viewMode,
  setViewMode,
  accessibilityOptions,
  setAccessibilityOptions,
}) => {
  const [showAccessMenu, setShowAccessMenu] = useState(false);
  const [language, setLanguage] = useState('English');
  const [showLangDropdown, setShowLangDropdown] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      {/* Top Utility Announcement Bar */}
      <div className="bg-[#0D6EFD] text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center space-x-3">
            <span className="bg-emerald-500 text-white font-bold px-2 py-0.5 rounded text-[10px] tracking-wider uppercase flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> Redesign 2.0
            </span>
            <span className="truncate hidden sm:inline">
              Official IRCTC UI/UX Redesign Prototype — Enhanced Accessibility & 65% Faster Ticket Search
            </span>
          </div>

          <div className="flex items-center space-x-4 text-[11px] ml-auto">
            <a href="tel:139" className="hover:underline flex items-center gap-1 font-medium">
              <Phone className="w-3 h-3" /> Helpline: 139
            </a>
            <span className="text-blue-300">|</span>
            <button
              onClick={() => setShowAccessMenu(!showAccessMenu)}
              className="hover:text-blue-100 flex items-center gap-1 font-medium bg-blue-700/60 hover:bg-blue-700 px-2 py-0.5 rounded transition"
            >
              <Accessibility className="w-3.5 h-3.5 text-emerald-300" />
              <span>Accessibility</span>
            </button>

            <span className="text-blue-300">|</span>

            {/* Language dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowLangDropdown(!showLangDropdown)}
                className="flex items-center gap-1 font-medium hover:text-blue-100"
              >
                <span>{language}</span>
                <ChevronDown className="w-3 h-3" />
              </button>
              {showLangDropdown && (
                <div className="absolute right-0 mt-1 w-28 bg-white text-slate-800 rounded-lg shadow-xl border border-slate-200 py-1 z-50 text-xs font-sans">
                  {['English', 'हिंदी', 'తెలుగు', 'தமிழ்', 'मराठी', 'বাংলা'].map((lang) => (
                    <button
                      key={lang}
                      onClick={() => {
                        setLanguage(lang);
                        setShowLangDropdown(false);
                      }}
                      className="w-full text-left px-3 py-1.5 hover:bg-blue-50 flex items-center justify-between"
                    >
                      {lang}
                      {language === lang && <Check className="w-3 h-3 text-[#0D6EFD]" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Accessibility Floating Panel */}
      {showAccessMenu && (
        <div className="bg-slate-900 text-white border-b border-slate-800 py-3 px-4 shadow-xl">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="font-semibold text-slate-200">Accessibility Preferences (WCAG AAA Compliant):</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 cursor-pointer bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-md border border-slate-700 transition">
                <input
                  type="checkbox"
                  checked={accessibilityOptions.largeText}
                  onChange={(e) => setAccessibilityOptions((prev) => ({ ...prev, largeText: e.target.checked }))}
                  className="rounded text-[#0D6EFD] focus:ring-0"
                />
                <span>Larger Text (+15%)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-md border border-slate-700 transition">
                <input
                  type="checkbox"
                  checked={accessibilityOptions.highContrast}
                  onChange={(e) => setAccessibilityOptions((prev) => ({ ...prev, highContrast: e.target.checked }))}
                  className="rounded text-[#0D6EFD] focus:ring-0"
                />
                <span>High Contrast Mode</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-md border border-slate-700 transition">
                <input
                  type="checkbox"
                  checked={accessibilityOptions.dyslexicFont}
                  onChange={(e) => setAccessibilityOptions((prev) => ({ ...prev, dyslexicFont: e.target.checked }))}
                  className="rounded text-[#0D6EFD] focus:ring-0"
                />
                <span>Dyslexia Friendly Font</span>
              </label>
              
              <button
                onClick={() => setShowAccessMenu(false)}
                className="text-slate-400 hover:text-white ml-2 underline text-[11px]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Header Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo & Tagline */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => { setViewMode('app'); setActiveTab('book'); }}>
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#0D6EFD] to-blue-700 text-white flex items-center justify-center shadow-md shadow-blue-500/20">
            <Train className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-heading font-extrabold text-xl tracking-tight text-slate-900">
                IRCTC <span className="text-[#0D6EFD]">NextGen</span>
              </span>
              <span className="bg-blue-50 text-[#0D6EFD] border border-blue-200 text-[10px] font-bold px-1.5 py-0.5 rounded">
                INDIAN RAILWAYS
              </span>
            </div>
            <p className="text-[11px] text-slate-500 font-medium leading-none">
              Fast, Accessible & Modern Ticket Booking Portal
            </p>
          </div>
        </div>

        {/* View Mode Switcher Pills (App vs Figma Prototype vs Case Study) */}
        <div className="hidden lg:flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
          <button
            onClick={() => setViewMode('app')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              viewMode === 'app'
                ? 'bg-white text-[#0D6EFD] shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Train className="w-3.5 h-3.5" />
            <span>Interactive App</span>
          </button>

          <button
            onClick={() => setViewMode('figma')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              viewMode === 'figma'
                ? 'bg-[#0D6EFD] text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Figma Canvas</span>
          </button>

          <button
            onClick={() => setViewMode('casestudy')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              viewMode === 'casestudy'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>UX Case Study</span>
          </button>
        </div>

        {/* User Account / Login Button */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center gap-2 bg-slate-50 hover:bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-semibold text-slate-700 cursor-pointer transition">
            <div className="w-6 h-6 rounded-full bg-blue-100 text-[#0D6EFD] flex items-center justify-center font-bold">
              <User className="w-3.5 h-3.5" />
            </div>
            <span>Sign In / Register</span>
          </div>

          <button
            onClick={() => setViewMode(viewMode === 'figma' ? 'app' : 'figma')}
            className="lg:hidden p-2 rounded-lg bg-blue-50 text-[#0D6EFD] border border-blue-200"
            title="Toggle Figma Mockup"
          >
            <LayoutGrid className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Navigation Tabs */}
      {viewMode === 'app' && (
        <nav className="bg-slate-50 border-t border-slate-200 px-4 sm:px-6">
          <div className="max-w-7xl mx-auto flex items-center space-x-1 sm:space-x-2 overflow-x-auto py-1 scrollbar-none">
            <button
              onClick={() => setActiveTab('book')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
                activeTab === 'book'
                  ? 'bg-white text-[#0D6EFD] border-blue-200 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 border-transparent hover:bg-slate-100'
              }`}
            >
              <Search className="w-4 h-4 text-[#0D6EFD]" />
              <span>Book Trains</span>
            </button>

            <button
              onClick={() => setActiveTab('pnr')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
                activeTab === 'pnr'
                  ? 'bg-white text-[#0D6EFD] border-blue-200 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 border-transparent hover:bg-slate-100'
              }`}
            >
              <Ticket className="w-4 h-4 text-emerald-600" />
              <span>PNR Status</span>
            </button>

            <button
              onClick={() => setActiveTab('status')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
                activeTab === 'status'
                  ? 'bg-white text-[#0D6EFD] border-blue-200 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 border-transparent hover:bg-slate-100'
              }`}
            >
              <Train className="w-4 h-4 text-amber-600" />
              <span>Running Status</span>
            </button>

            <button
              onClick={() => setActiveTab('catering')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
                activeTab === 'catering'
                  ? 'bg-white text-[#0D6EFD] border-blue-200 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 border-transparent hover:bg-slate-100'
              }`}
            >
              <Utensils className="w-4 h-4 text-orange-500" />
              <span>E-Catering Food</span>
            </button>

            <button
              onClick={() => setActiveTab('tourism')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all border ${
                activeTab === 'tourism'
                  ? 'bg-white text-[#0D6EFD] border-blue-200 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 border-transparent hover:bg-slate-100'
              }`}
            >
              <Compass className="w-4 h-4 text-purple-600" />
              <span>Tourism & Packages</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
