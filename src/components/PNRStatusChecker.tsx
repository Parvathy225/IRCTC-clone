import React, { useState } from 'react';
import { MOCK_PNR_RECORDS } from '../data/mockData';
import { PNRRecord } from '../types';
import { Search, Ticket, CheckCircle2, AlertCircle, Clock, ShieldCheck, ArrowRight } from 'lucide-react';

export const PNRStatusChecker: React.FC = () => {
  const [pnrInput, setPnrInput] = useState<string>('2458910321');
  const [activePNR, setActivePNR] = useState<PNRRecord | null>(MOCK_PNR_RECORDS['2458910321']);
  const [errorMessage, setErrorMessage] = useState<string>('');

  const handleSearchPNR = (pnrToSearch?: string) => {
    const query = (pnrToSearch || pnrInput).trim();
    if (!query) {
      setErrorMessage('Please enter a 10-digit PNR number');
      return;
    }

    setErrorMessage('');
    if (MOCK_PNR_RECORDS[query]) {
      setActivePNR(MOCK_PNR_RECORDS[query]);
    } else {
      // Generate realistic mock result for any 10 digit PNR!
      setActivePNR({
        pnr: query,
        trainNumber: '12002',
        trainName: 'Bhopal Shatabdi Express',
        dateOfJourney: '2026-08-06',
        fromCode: 'NDLS',
        toCode: 'AGC',
        chartStatus: 'Chart Prepared',
        confirmationProbability: 98,
        passengers: [
          { number: 1, bookingStatus: 'WL 02', currentStatus: 'CNF / C1 / 18', coach: 'C1', berth: 18, berthType: 'Window' },
        ],
      });
    }
  };

  return (
    <div className="py-8 px-4 sm:px-6 max-w-4xl mx-auto">
      {/* SEARCH CARD */}
      <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-md mb-6 text-slate-800">
        <div className="flex items-center gap-2 mb-2">
          <Ticket className="w-5 h-5 text-emerald-600" />
          <h2 className="text-xl font-extrabold font-heading text-slate-900">
            Check Live PNR Status
          </h2>
        </div>
        <p className="text-xs text-slate-500 mb-4">
          Enter your 10-digit PNR number to get real-time confirmation status and coach positions.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            maxLength={10}
            value={pnrInput}
            onChange={(e) => setPnrInput(e.target.value.replace(/\D/g, ''))}
            placeholder="Enter 10-digit PNR (e.g. 2458910321)"
            className="flex-1 bg-[#F5F7FA] border-2 border-slate-200 focus:border-[#0D6EFD] focus:bg-white rounded-xl px-4 py-3 text-sm font-mono font-bold tracking-wider outline-none"
          />
          <button
            onClick={() => handleSearchPNR()}
            className="bg-[#0D6EFD] hover:bg-blue-700 text-white font-heading font-extrabold text-sm px-6 py-3 rounded-xl shadow-md transition flex items-center justify-center gap-2"
          >
            <Search className="w-4 h-4" />
            <span>GET PNR STATUS</span>
          </button>
        </div>

        {errorMessage && (
          <p className="text-xs text-rose-600 font-bold mt-2">{errorMessage}</p>
        )}

        {/* SAMPLE PNRS */}
        <div className="flex items-center gap-2 mt-4 text-xs text-slate-500">
          <span className="font-semibold text-slate-400">Try Sample PNR:</span>
          <button
            onClick={() => {
              setPnrInput('2458910321');
              handleSearchPNR('2458910321');
            }}
            className="bg-blue-50 text-[#0D6EFD] font-mono font-bold px-2.5 py-1 rounded-md hover:bg-blue-100 transition"
          >
            2458910321 (Confirmed)
          </button>
          <button
            onClick={() => {
              setPnrInput('9823140512');
              handleSearchPNR('9823140512');
            }}
            className="bg-amber-50 text-amber-700 font-mono font-bold px-2.5 py-1 rounded-md hover:bg-amber-100 transition"
          >
            9823140512 (RAC / WL)
          </button>
        </div>
      </div>

      {/* PNR RESULT CARD */}
      {activePNR && (
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xl space-y-6 text-slate-800">
          
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase font-bold text-slate-400">PNR:</span>
                <span className="font-mono text-xl font-extrabold text-slate-900">{activePNR.pnr}</span>
              </div>
              <p className="text-sm font-bold text-slate-800 mt-0.5">
                {activePNR.trainNumber} - {activePNR.trainName}
              </p>
            </div>

            <div className="text-right">
              <span className="inline-block bg-blue-100 text-[#0D6EFD] font-extrabold text-xs px-3 py-1 rounded-full border border-blue-300">
                {activePNR.chartStatus}
              </span>
              <p className="text-xs text-slate-500 mt-1">Journey Date: {activePNR.dateOfJourney}</p>
            </div>
          </div>

          {/* CONFIRMATION PROBABILITY GAUGE */}
          {activePNR.confirmationProbability && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500 text-white font-extrabold text-xs flex items-center justify-center">
                  {activePNR.confirmationProbability}%
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-emerald-950 font-heading">
                    Confirmation Prediction Chance: High
                  </h4>
                  <p className="text-[11px] text-emerald-800">
                    Based on historical chart trends for this route & date.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* PASSENGERS LIST */}
          <div>
            <h4 className="font-heading font-extrabold text-sm text-slate-900 mb-3">
              Passenger Status
            </h4>
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-600 font-bold uppercase text-[10px]">
                  <tr>
                    <th className="p-3">Passenger</th>
                    <th className="p-3">Booking Status</th>
                    <th className="p-3">Current Status</th>
                    <th className="p-3">Coach / Berth</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {activePNR.passengers.map((p) => (
                    <tr key={p.number}>
                      <td className="p-3 font-bold text-slate-900">Passenger #{p.number}</td>
                      <td className="p-3">{p.bookingStatus}</td>
                      <td className="p-3 font-bold text-emerald-700">{p.currentStatus}</td>
                      <td className="p-3 font-mono font-bold text-[#0D6EFD]">
                        {p.coach} - {p.berth > 0 ? p.berth : 'Waitlist'} ({p.berthType})
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};
