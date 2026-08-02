import React, { useState } from 'react';
import { Train, TrainClass, Passenger, BookingDetails } from '../types';
import { X, Plus, Trash2, User, ShieldCheck, Utensils, CreditCard, ChevronRight, CheckCircle2, Info, LayoutGrid } from 'lucide-react';

interface PassengerBookingModalProps {
  train: Train;
  selectedClass: TrainClass;
  journeyDate: string;
  quota: string;
  onClose: () => void;
  onBookingSuccess: (booking: BookingDetails) => void;
}

export const PassengerBookingModal: React.FC<PassengerBookingModalProps> = ({
  train,
  selectedClass,
  journeyDate,
  quota,
  onClose,
  onBookingSuccess,
}) => {
  const [passengers, setPassengers] = useState<Passenger[]>([
    {
      id: 'p1',
      name: '',
      age: 28,
      gender: 'Male',
      berthPreference: 'Lower',
      foodPreference: 'Veg',
      seniorCitizenConcession: false,
    },
  ]);

  const [optInsurance, setOptInsurance] = useState<boolean>(true);
  const [selectedSeatNumbers, setSelectedSeatNumbers] = useState<number[]>([24]);
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'NetBanking'>('UPI');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  // Price calculation
  const classObj = train.classes.find((c) => c.code === selectedClass);
  const basePrice = classObj ? classObj.price : 1450;
  const passengerCount = passengers.length;
  const rawTotal = basePrice * passengerCount;
  const gst = Math.round(rawTotal * 0.05);
  const reservationFee = 30 * passengerCount;
  const insuranceFee = optInsurance ? Math.round(0.45 * passengerCount) : 0;
  const totalFare = rawTotal + gst + reservationFee + insuranceFee;

  const handleAddPassenger = () => {
    if (passengers.length >= 6) return;
    setPassengers((prev) => [
      ...prev,
      {
        id: `p${Date.now()}`,
        name: '',
        age: 30,
        gender: 'Male',
        berthPreference: 'Lower',
        foodPreference: 'Veg',
        seniorCitizenConcession: false,
      },
    ]);
  };

  const handleRemovePassenger = (id: string) => {
    if (passengers.length <= 1) return;
    setPassengers((prev) => prev.filter((p) => p.id !== id));
  };

  const handleUpdatePassenger = (id: string, field: keyof Passenger, value: any) => {
    setPassengers((prev) =>
      prev.map((p) => (p.id === id ? { ...p, [field]: value } : p))
    );
  };

  const handleSeatClick = (seatNum: number) => {
    if (selectedSeatNumbers.includes(seatNum)) {
      setSelectedSeatNumbers(selectedSeatNumbers.filter((s) => s !== seatNum));
    } else {
      if (selectedSeatNumbers.length < passengerCount) {
        setSelectedSeatNumbers([...selectedSeatNumbers, seatNum]);
      } else {
        // Replace first
        setSelectedSeatNumbers([...selectedSeatNumbers.slice(1), seatNum]);
      }
    }
  };

  const handleSubmitBooking = () => {
    setIsProcessing(true);

    setTimeout(() => {
      const generatedPNR = Math.floor(1000000000 + Math.random() * 9000000000).toString();
      const newBooking: BookingDetails = {
        pnr: generatedPNR,
        train,
        selectedClass,
        journeyDate,
        passengers: passengers.map((p) => ({
          ...p,
          name: p.name.trim() || 'Passenger ' + p.id,
        })),
        totalFare,
        bookingStatus: 'CONFIRMED',
        coach: selectedClass === '1A' ? 'H1' : selectedClass === '2A' ? 'A1' : selectedClass === '3A' ? 'B3' : 'C2',
        berths: selectedSeatNumbers.map((s) => `${s} (${selectedClass === 'CC' ? 'Window' : 'Lower'})`),
        bookingTime: new Date().toLocaleString(),
        paymentMethod,
        optInsurance,
      };

      setIsProcessing(false);
      onBookingSuccess(newBooking);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full shadow-2xl border border-slate-200 overflow-hidden my-auto max-h-[92vh] flex flex-col">
        
        {/* MODAL HEADER */}
        <div className="bg-[#0D6EFD] text-white p-4 sm:p-5 flex items-center justify-between shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="bg-white/20 text-white font-mono text-xs px-2 py-0.5 rounded font-bold">
                {train.number}
              </span>
              <h2 className="font-heading font-extrabold text-base sm:text-lg">
                {train.name}
              </h2>
            </div>
            <p className="text-xs text-blue-100 mt-0.5">
              {train.fromStation} ({train.fromCode}) → {train.toStation} ({train.toCode}) | {journeyDate} | Class: <span className="font-bold underline">{selectedClass}</span>
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-white/20 transition text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* MODAL BODY */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 text-slate-800">
          
          {/* SECTION 1: PASSENGER DETAILS */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-heading font-extrabold text-sm text-slate-900 flex items-center gap-2">
                <User className="w-4 h-4 text-[#0D6EFD]" /> Passenger Details (Max 6)
              </h3>
              <button
                type="button"
                onClick={handleAddPassenger}
                disabled={passengers.length >= 6}
                className="text-xs font-bold text-[#0D6EFD] hover:bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-200 flex items-center gap-1 transition disabled:opacity-50"
              >
                <Plus className="w-3.5 h-3.5" /> Add Passenger
              </button>
            </div>

            <div className="space-y-3">
              {passengers.map((p, index) => (
                <div
                  key={p.id}
                  className="bg-[#F5F7FA] border border-slate-200 rounded-xl p-3.5 space-y-3 relative"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500 uppercase">
                      Passenger #{index + 1}
                    </span>
                    {passengers.length > 1 && (
                      <button
                        onClick={() => handleRemovePassenger(p.id)}
                        className="text-rose-600 hover:text-rose-800 p-1 rounded transition"
                        title="Remove passenger"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                    {/* Name */}
                    <div className="sm:col-span-5">
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Full Name (As per Govt ID) *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Rajesh Kumar"
                        value={p.name}
                        onChange={(e) => handleUpdatePassenger(p.id, 'name', e.target.value)}
                        className="w-full text-xs font-semibold px-3 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#0D6EFD]"
                      />
                    </div>

                    {/* Age */}
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Age
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="110"
                        value={p.age}
                        onChange={(e) => handleUpdatePassenger(p.id, 'age', parseInt(e.target.value, 10) || 1)}
                        className="w-full text-xs font-semibold px-3 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#0D6EFD]"
                      />
                    </div>

                    {/* Gender */}
                    <div className="sm:col-span-2">
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Gender
                      </label>
                      <select
                        value={p.gender}
                        onChange={(e) => handleUpdatePassenger(p.id, 'gender', e.target.value)}
                        className="w-full text-xs font-semibold px-2 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#0D6EFD]"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Transgender">Transgender</option>
                      </select>
                    </div>

                    {/* Berth Preference */}
                    <div className="sm:col-span-3">
                      <label className="block text-[11px] font-bold text-slate-500 mb-1">
                        Berth Preference
                      </label>
                      <select
                        value={p.berthPreference}
                        onChange={(e) => handleUpdatePassenger(p.id, 'berthPreference', e.target.value)}
                        className="w-full text-xs font-semibold px-2 py-2 bg-white border border-slate-300 rounded-lg outline-none focus:border-[#0D6EFD]"
                      >
                        <option value="Lower">Lower Berth</option>
                        <option value="Middle">Middle Berth</option>
                        <option value="Upper">Upper Berth</option>
                        <option value="Side Lower">Side Lower</option>
                        <option value="Side Upper">Side Upper</option>
                        <option value="Window">Window Seat</option>
                      </select>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 2: INTERACTIVE VISUAL SEAT / COACH MAP */}
          <div className="bg-[#F5F7FA] border border-slate-200 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="font-heading font-extrabold text-xs text-slate-900 flex items-center gap-1.5">
                <LayoutGrid className="w-4 h-4 text-[#0D6EFD]" /> Interactive Visual Coach Map
              </h4>
              <span className="text-[11px] font-bold text-slate-500">
                Coach {selectedClass === 'CC' ? 'C2' : 'B3'} - Click to pick seat
              </span>
            </div>

            <div className="p-3 bg-white rounded-xl border border-slate-200">
              <div className="flex items-center justify-center gap-4 text-[11px] font-semibold mb-3">
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-[#0D6EFD]" /> Selected ({selectedSeatNumbers.length})
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-emerald-500" /> Available
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-3 h-3 rounded bg-slate-300" /> Occupied
                </span>
              </div>

              {/* Grid of 24 Seats */}
              <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5 text-center">
                {Array.from({ length: 24 }).map((_, i) => {
                  const seatNo = i + 1;
                  const isOccupied = [3, 7, 12, 18, 19].includes(seatNo);
                  const isSelected = selectedSeatNumbers.includes(seatNo);

                  return (
                    <button
                      key={seatNo}
                      type="button"
                      disabled={isOccupied}
                      onClick={() => handleSeatClick(seatNo)}
                      className={`py-2 rounded-lg text-xs font-mono font-bold transition ${
                        isOccupied
                          ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                          : isSelected
                          ? 'bg-[#0D6EFD] text-white shadow-xs'
                          : 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                      }`}
                    >
                      {seatNo}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* SECTION 3: TRAVEL INSURANCE & PAYMENT */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Travel Insurance */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3.5 flex items-start gap-3">
              <input
                type="checkbox"
                id="ins"
                checked={optInsurance}
                onChange={(e) => setOptInsurance(e.target.checked)}
                className="w-4 h-4 rounded text-[#0D6EFD] mt-0.5"
              />
              <label htmlFor="ins" className="text-xs cursor-pointer">
                <span className="font-bold text-slate-900 block">
                  Add Travel Insurance (₹0.45 / person)
                </span>
                <span className="text-slate-600 text-[11px] leading-tight block mt-0.5">
                  Provides up to ₹10 Lakh coverage for travel accidents & loss.
                </span>
              </label>
            </div>

            {/* Payment Mode */}
            <div className="bg-[#F5F7FA] border border-slate-200 rounded-xl p-3.5">
              <span className="text-xs font-bold text-slate-800 block mb-2">
                Payment Method
              </span>
              <div className="flex gap-2">
                {['UPI', 'Card', 'NetBanking'].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setPaymentMethod(m as any)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold border transition ${
                      paymentMethod === m
                        ? 'bg-[#0D6EFD] text-white border-blue-600'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* FARE BREAKDOWN */}
          <div className="bg-slate-900 text-white rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>Base Fare ({passengerCount} x ₹{basePrice})</span>
              <span>₹{rawTotal}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>IRCTC Convenience & GST (5%)</span>
              <span>₹{gst}</span>
            </div>
            <div className="flex items-center justify-between text-xs text-slate-300">
              <span>Reservation Charge</span>
              <span>₹{reservationFee}</span>
            </div>
            {optInsurance && (
              <div className="flex items-center justify-between text-xs text-emerald-400">
                <span>Travel Insurance</span>
                <span>₹{insuranceFee}</span>
              </div>
            )}
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between font-heading font-extrabold text-base">
              <span>Total Payable Amount</span>
              <span className="text-[#22C55E]">₹{totalFare}</span>
            </div>
          </div>

        </div>

        {/* MODAL FOOTER */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-200 transition"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSubmitBooking}
            disabled={isProcessing}
            className="bg-[#22C55E] hover:bg-emerald-600 active:bg-emerald-700 text-white font-heading font-extrabold text-sm px-6 py-2.5 rounded-xl shadow-lg shadow-emerald-600/20 flex items-center gap-2 transition disabled:opacity-50"
          >
            {isProcessing ? (
              <span>Confirming Ticket...</span>
            ) : (
              <>
                <CreditCard className="w-4 h-4" />
                <span>PAY ₹{totalFare} & BOOK</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
