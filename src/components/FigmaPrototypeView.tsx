import React, { useState } from 'react';
import { LayoutGrid, Layers, Eye, Sliders, Type, Palette, ZoomIn, ZoomOut, Download, Check, Sparkles, Box, Grid } from 'lucide-react';

export const FigmaPrototypeView: React.FC = () => {
  const [selectedFrame, setSelectedFrame] = useState<'hero' | 'search' | 'nav' | 'ticket'>('hero');
  const [showGridOverlay, setShowGridOverlay] = useState<boolean>(true);
  const [zoomLevel, setZoomLevel] = useState<number>(100);

  return (
    <div className="bg-[#1E1E1E] min-h-[85vh] text-slate-200 font-sans flex flex-col overflow-hidden">
      
      {/* FIGMA CANVAS TOOLBAR */}
      <div className="bg-[#2C2C2C] border-b border-[#3C3C3C] px-4 py-2 flex items-center justify-between text-xs">
        <div className="flex items-center space-x-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 bg-purple-600 rounded flex items-center justify-center font-bold text-[10px] text-white">
              F
            </div>
            <span className="font-semibold text-slate-100">IRCTC_NextGen_Redesign_v2.0.fig</span>
          </div>

          <div className="h-4 w-[1px] bg-slate-700" />

          {/* Figma Tools */}
          <div className="flex items-center space-x-1">
            <button className="p-1.5 rounded bg-[#383838] text-white" title="Select Tool">
              <Box className="w-3.5 h-3.5" />
            </button>
            <button className="p-1.5 rounded hover:bg-[#383838] text-slate-400" title="Frame Tool">
              <LayoutGrid className="w-3.5 h-3.5" />
            </button>
            <button className="p-1.5 rounded hover:bg-[#383838] text-slate-400" title="Text">
              <Type className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Grid & Zoom Controls */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowGridOverlay(!showGridOverlay)}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-semibold border ${
              showGridOverlay
                ? 'bg-blue-600 border-blue-500 text-white'
                : 'bg-[#383838] border-slate-700 text-slate-300'
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            <span>8px Grid Overlay</span>
          </button>

          <div className="flex items-center space-x-1 bg-[#383838] px-2 py-1 rounded border border-slate-700 text-[11px]">
            <button onClick={() => setZoomLevel(Math.max(50, zoomLevel - 10))} className="hover:text-white">
              <ZoomOut className="w-3 h-3" />
            </button>
            <span className="font-mono px-1">{zoomLevel}%</span>
            <button onClick={() => setZoomLevel(Math.min(150, zoomLevel + 10))} className="hover:text-white">
              <ZoomIn className="w-3 h-3" />
            </button>
          </div>

          <button
            onClick={() => alert('Exporting Figma Frame Specs as High-Res Assets...')}
            className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3 py-1 rounded flex items-center gap-1 text-[11px]"
          >
            <Download className="w-3.5 h-3.5" /> Export Prototype
          </button>
        </div>
      </div>

      {/* FIGMA WORKSPACE: LAYERS TREE + CANVAS + INSPECT PANEL */}
      <div className="flex-1 flex overflow-hidden">
        
        {/* LEFT PANEL: LAYERS TREE */}
        <div className="w-56 bg-[#2C2C2C] border-r border-[#3C3C3C] p-3 text-xs overflow-y-auto shrink-0 hidden md:block">
          <div className="flex items-center gap-1.5 text-slate-400 font-bold uppercase tracking-wider text-[10px] mb-3">
            <Layers className="w-3.5 h-3.5" /> Canvas Component Tree
          </div>

          <div className="space-y-1">
            {[
              { id: 'hero', label: 'Frame / Hero Booking Card', type: 'Component' },
              { id: 'search', label: 'Frame / Train Results Grid', type: 'Layout' },
              { id: 'nav', label: 'Frame / Accessibility Header', type: 'Header' },
              { id: 'ticket', label: 'Frame / Confirmed E-Ticket', type: 'Card' },
            ].map((layer) => (
              <button
                key={layer.id}
                onClick={() => setSelectedFrame(layer.id as any)}
                className={`w-full text-left px-2.5 py-2 rounded flex items-center justify-between transition ${
                  selectedFrame === layer.id
                    ? 'bg-[#0D6EFD] text-white font-bold'
                    : 'text-slate-300 hover:bg-[#383838]'
                }`}
              >
                <span className="truncate">{layer.label}</span>
                <span className="text-[9px] font-mono opacity-60 uppercase">{layer.type}</span>
              </button>
            ))}
          </div>

          {/* Design System Tokens Summary */}
          <div className="mt-8 pt-4 border-t border-[#3C3C3C] space-y-3">
            <div className="flex items-center gap-1.5 text-slate-400 font-bold uppercase tracking-wider text-[10px]">
              <Palette className="w-3.5 h-3.5" /> Design Tokens
            </div>

            <div className="space-y-2 text-[11px]">
              <div className="flex items-center justify-between">
                <span className="text-slate-400">Primary Color</span>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-[#0D6EFD]" />
                  <span className="font-mono text-slate-200">#0D6EFD</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-400">Accent Green</span>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-[#22C55E]" />
                  <span className="font-mono text-slate-200">#22C55E</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-400">Card Gray</span>
                <div className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-[#F5F7FA]" />
                  <span className="font-mono text-slate-200">#F5F7FA</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-400">Headings Font</span>
                <span className="font-bold text-slate-200">Poppins</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-slate-400">Body Font</span>
                <span className="font-bold text-slate-200">Inter</span>
              </div>
            </div>
          </div>
        </div>

        {/* CENTER: FIGMA CANVAS PREVIEW */}
        <div className="flex-1 bg-[#1E1E1E] p-6 overflow-auto flex items-center justify-center relative">
          
          {/* 8px Grid Background Overlay */}
          {showGridOverlay && (
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
          )}

          <div
            style={{ transform: `scale(${zoomLevel / 100})` }}
            className="transition-transform duration-200 ease-out origin-center max-w-4xl w-full"
          >
            {/* CANVAS ARTBOARD FRAME CONTAINER */}
            <div className="bg-white rounded-2xl shadow-2xl border-4 border-[#0D6EFD] text-slate-900 overflow-hidden relative">
              <div className="bg-[#0D6EFD] text-white px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-wider flex items-center justify-between">
                <span>Frame: {selectedFrame.toUpperCase()} (1280 x 720)</span>
                <span>Auto-Layout: Row • Gap: 16px</span>
              </div>

              <div className="p-6 space-y-6">
                {selectedFrame === 'hero' && (
                  <div className="space-y-4">
                    <div className="border-2 border-dashed border-blue-400 p-4 rounded-xl bg-blue-50">
                      <span className="text-xs font-mono font-bold text-[#0D6EFD] block mb-2">
                        // Component: HeroBookingCard (Primary #0D6EFD, Rounded 16px, Padding 24px)
                      </span>
                      <div className="grid grid-cols-3 gap-3 bg-white p-4 rounded-xl shadow-xs">
                        <div className="p-3 bg-[#F5F7FA] rounded-lg">
                          <span className="text-[10px] text-slate-400 font-bold block">FROM</span>
                          <span className="font-bold text-sm">NDLS - New Delhi</span>
                        </div>
                        <div className="p-3 bg-[#F5F7FA] rounded-lg">
                          <span className="text-[10px] text-slate-400 font-bold block">TO</span>
                          <span className="font-bold text-sm">CSMT - Mumbai</span>
                        </div>
                        <div className="p-3 bg-[#F5F7FA] rounded-lg">
                          <span className="text-[10px] text-slate-400 font-bold block">DATE</span>
                          <span className="font-bold text-sm">2026-08-05</span>
                        </div>
                      </div>
                      <button className="w-full bg-[#0D6EFD] text-white font-extrabold text-xs py-2.5 rounded-lg mt-3">
                        SEARCH TRAINS (CTA)
                      </button>
                    </div>
                  </div>
                )}

                {selectedFrame === 'search' && (
                  <div className="space-y-3">
                    <span className="text-xs font-mono font-bold text-[#0D6EFD] block">
                      // Component: TrainCard (Vande Bharat Express)
                    </span>
                    <div className="bg-[#F5F7FA] p-4 rounded-xl border border-slate-200">
                      <div className="flex justify-between items-center font-bold text-sm">
                        <span>20901 - Vande Bharat Express</span>
                        <span className="bg-emerald-100 text-emerald-800 text-xs px-2 py-0.5 rounded">
                          06:00 → 18:15 (12h 15m)
                        </span>
                      </div>
                      <div className="flex gap-2 mt-3">
                        <span className="bg-white p-2 rounded border border-slate-300 text-xs font-bold">
                          EC: AVAILABLE-14 (₹3,450)
                        </span>
                        <span className="bg-white p-2 rounded border border-slate-300 text-xs font-bold">
                          CC: AVAILABLE-48 (₹1,850)
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {selectedFrame === 'nav' && (
                  <div className="p-4 bg-slate-900 text-white rounded-xl space-y-2">
                    <span className="text-xs font-mono text-emerald-400 block">// Header Specs</span>
                    <p className="text-xs font-bold">Accessibility Tools + Language Selector + View Mode Pills</p>
                  </div>
                )}

                {selectedFrame === 'ticket' && (
                  <div className="p-4 border-2 border-emerald-500 rounded-xl bg-emerald-50 text-slate-900">
                    <span className="text-xs font-mono text-emerald-700 font-bold block">// Confirmed E-Ticket Card</span>
                    <p className="text-sm font-extrabold text-slate-900">PNR: 2458910321 | Status: CNF</p>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>

        {/* RIGHT PANEL: INSPECT SPEC PROPERTIES */}
        <div className="w-64 bg-[#2C2C2C] border-l border-[#3C3C3C] p-3 text-xs overflow-y-auto shrink-0 hidden lg:block">
          <div className="flex items-center gap-1.5 text-slate-400 font-bold uppercase tracking-wider text-[10px] mb-3">
            <Sliders className="w-3.5 h-3.5" /> Inspect Properties
          </div>

          <div className="space-y-4 font-mono text-[11px]">
            <div className="bg-[#222] p-2.5 rounded border border-slate-700 space-y-1">
              <span className="text-slate-400 text-[10px] block font-sans uppercase">Box Model</span>
              <p className="text-slate-200">width: 100%;</p>
              <p className="text-slate-200">border-radius: 16px;</p>
              <p className="text-slate-200">padding: 24px;</p>
              <p className="text-slate-200">background: #FFFFFF;</p>
            </div>

            <div className="bg-[#222] p-2.5 rounded border border-slate-700 space-y-1">
              <span className="text-slate-400 text-[10px] block font-sans uppercase">CSS Colors</span>
              <p className="text-[#0D6EFD]">--primary: #0D6EFD;</p>
              <p className="text-[#22C55E]">--accent: #22C55E;</p>
              <p className="text-slate-400">--card-bg: #F5F7FA;</p>
            </div>

            <div className="bg-[#222] p-2.5 rounded border border-slate-700 space-y-1">
              <span className="text-slate-400 text-[10px] block font-sans uppercase">Typography</span>
              <p className="text-slate-200">font-family: 'Poppins', 'Inter';</p>
              <p className="text-slate-200">line-height: 1.5;</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
