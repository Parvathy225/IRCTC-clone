import React from 'react';
import { BookingDetails } from '../types';
import { Train, CheckCircle2, Download, Printer, ArrowRight, QrCode, ShieldCheck, MapPin, Calendar, Utensils } from 'lucide-react';

interface TicketViewProps {
  booking: BookingDetails;
  onNewSearch: () => void;
  onTrackPNR: (pnr: string) => void;
  onOrderFood: () => void;
}

export const TicketView: React.FC<TicketViewProps> = ({
  booking,
  onNewSearch,
  onTrackPNR,
  onOrderFood,
}) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="py-10 px-4 sm:px-6 max-w-4xl mx-auto">
      {/* SUCCESS CONFIRMATION HEADER */}
      <div className="text-center mb-8 no-print">
        <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3 shadow-lg shadow-emerald-500/10">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-extrabold font-heading text-slate-900">
          Ticket Confirmed Successfully!
        </h2>
        <p className="text-xs text-slate-500 mt-1">
          Your IRCTC e-Ticket has been generated and sent to your registered email & phone.
        </p>
      </div>

      {/* TICKET CONTAINER (PRINT FRIENDLY) */}
      <div className="bg-white rounded-2xl border-2 border-slate-300 shadow-xl overflow-hidden text-slate-900 print:shadow-none print:border">
        
        {/* TICKET TOP BANNER */}
        <div className="bg-gradient-to-r from-[#0D6EFD] to-blue-800 text-white p-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Train className="w-6 h-6" />
              <span className="font-heading font-extrabold text-xl">
                INDIAN RAILWAYS E-TICKET
              </span>
            </div>
            <p className="text-xs text-blue-100 mt-0.5">
              IRCTC NextGen Express Reservation System
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-xs border border-white/20 px-4 py-2 rounded-xl text-center">
            <span className="text-[10px] uppercase font-bold text-blue-200 block">PNR Number</span>
            <span className="font-mono text-xl font-extrabold text-white tracking-widest">
              {booking.pnr}
            </span>
          </div>
        </div>

        {/* MAIN TICKET BODY */}
        <div className="p-6 space-y-6">
          
          {/* TRAIN & JOURNEY SUMMARY */}
          <div className="bg-[#F5F7FA] rounded-xl p-4 border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4 items-center">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Train Details</span>
              <p className="font-heading font-extrabold text-base text-slate-900 mt-0.5">
                {booking.train.number} - {booking.train.name}
              </p>
              <span className="text-xs font-bold text-[#0D6EFD]">
                Class: {booking.selectedClass} | Coach: {booking.coach}
              </span>
            </div>

            <div className="text-center sm:text-left">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Journey Date</span>
              <p className="font-bold text-sm text-slate-900 mt-0.5 flex items-center justify-center sm:justify-start gap-1">
                <Calendar className="w-4 h-4 text-[#0D6EFD]" /> {booking.journeyDate}
              </p>
            </div>

            <div className="sm:text-right">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Booking Status</span>
              <span className="inline-block bg-emerald-100 text-emerald-800 font-extrabold text-xs px-3 py-1 rounded-full border border-emerald-300 mt-0.5">
                ✓ {booking.bookingStatus}
              </span>
            </div>
          </div>

          {/* ROUTE TIMINGS */}
          <div className="grid grid-cols-3 gap-2 items-center text-center p-4 bg-white rounded-xl border border-slate-200">
            <div>
              <p className="text-xl font-extrabold font-heading text-slate-900">{booking.train.departureTime}</p>
              <p className="text-xs font-bold text-slate-700">{booking.train.fromStation}</p>
              <span className="text-[10px] text-slate-400 font-mono">({booking.train.fromCode})</span>
            </div>

            <div className="flex flex-col items-center">
              <span className="text-[10px] font-bold text-slate-400">{booking.train.duration}</span>
              <div className="w-full h-0.5 bg-blue-300 my-1 relative">
                <div className="w-2 h-2 rounded-full bg-[#0D6EFD] absolute left-1/2 -top-0.5 -translate-x-1/2" />
              </div>
            </div>

            <div>
              <p className="text-xl font-extrabold font-heading text-slate-900">{booking.train.arrivalTime}</p>
              <p className="text-xs font-bold text-slate-700">{booking.train.toStation}</p>
              <span className="text-[10px] text-slate-400 font-mono">({booking.train.toCode})</span>
            </div>
          </div>

          {/* PASSENGER TABLE */}
          <div>
            <h3 className="font-heading font-extrabold text-sm text-slate-900 mb-2">
              Passenger Manifest
            </h3>
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-600 font-bold uppercase text-[10px]">
                  <tr>
                    <th className="p-3">#</th>
                    <th className="p-3">Passenger Name</th>
                    <th className="p-3">Age / Gender</th>
                    <th className="p-3">Booking Status</th>
                    <th className="p-3">Berth / Seat</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium">
                  {booking.passengers.map((p, idx) => (
                    <tr key={p.id}>
                      <td className="p-3 font-mono text-slate-400">{idx + 1}</td>
                      <td className="p-3 font-bold text-slate-900">{p.name}</td>
                      <td className="p-3">{p.age} Yrs / {p.gender}</td>
                      <td className="p-3 text-emerald-700 font-bold">CNF / {booking.coach}</td>
                      <td className="p-3 font-mono font-bold text-[#0D6EFD]">
                        {booking.coach} - {booking.berths[idx] || `${24 + idx} (Lower)`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* FARE & QR FOOTER */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 bg-slate-100 border border-slate-300 rounded-lg flex items-center justify-center p-1">
                <QrCode className="w-12 h-12 text-slate-800" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block font-bold uppercase">Total Fare Paid</span>
                <p className="font-heading font-extrabold text-xl text-[#22C55E]">
                  ₹{booking.totalFare}
                </p>
                <span className="text-[10px] text-slate-500 font-medium">
                  Inclusive of all taxes & IRCTC convenience fee
                </span>
              </div>
            </div>

            <div className="text-right text-xs text-slate-500">
              <p className="font-bold text-slate-700">Booked On: {booking.bookingTime}</p>
              <p className="text-[11px] text-emerald-700 font-semibold flex items-center justify-end gap-1 mt-0.5">
                <ShieldCheck className="w-3.5 h-3.5" /> ID Proof Required During Journey
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* ACTION BUTTONS (NO PRINT) */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3 no-print">
        <button
          onClick={handlePrint}
          className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-md flex items-center gap-2 transition"
        >
          <Printer className="w-4 h-4" /> Print / Save PDF
        </button>

        <button
          onClick={() => onTrackPNR(booking.pnr)}
          className="bg-blue-50 text-[#0D6EFD] hover:bg-blue-100 border border-blue-200 font-bold text-xs px-5 py-2.5 rounded-xl flex items-center gap-2 transition"
        >
          <Train className="w-4 h-4" /> Track PNR Status
        </button>

        <button
          onClick={onOrderFood}
          className="bg-orange-50 text-orange-700 hover:bg-orange-100 border border-orange-200 font-bold text-xs px-5 py-2.5 rounded-xl flex items-center gap-2 transition"
        >
          <Utensils className="w-4 h-4" /> Order Food to Seat
        </button>

        <button
          onClick={onNewSearch}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl flex items-center gap-2 transition"
        >
          Book Another Ticket
        </button>
      </div>
    </div>
  );
};
