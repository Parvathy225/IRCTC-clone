import React, { useState } from 'react';
import { MOCK_ECATERING_ITEMS } from '../data/mockData';
import { ECateringItem } from '../types';
import { Utensils, Star, CheckCircle2, ShoppingBag, Clock, MapPin, Sparkles } from 'lucide-react';

export const ECateringSection: React.FC = () => {
  const [pnrInput, setPnrInput] = useState<string>('2458910321');
  const [cart, setCart] = useState<{ item: ECateringItem; qty: number }[]>([]);
  const [orderPlaced, setOrderPlaced] = useState<boolean>(false);

  const handleAddToCart = (item: ECateringItem) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.item.id === item.id);
      if (existing) {
        return prev.map((c) => (c.item.id === item.id ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { item, qty: 1 }];
    });
  };

  const totalCartAmount = cart.reduce((sum, c) => sum + c.item.price * c.qty, 0);

  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    setTimeout(() => {
      setCart([]);
    }, 4000);
  };

  return (
    <div className="py-8 px-4 sm:px-6 max-w-6xl mx-auto">
      {/* HEADER BANNER */}
      <div className="bg-gradient-to-r from-orange-600 to-amber-600 text-white rounded-2xl p-6 shadow-xl mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full mb-2">
            <Utensils className="w-3.5 h-3.5 text-amber-200" />
            <span>IRCTC Official Food on Track</span>
          </div>
          <h2 className="text-2xl font-extrabold font-heading text-white">
            Order Fresh Food Delivered Right to Your Seat
          </h2>
          <p className="text-xs text-orange-100 max-w-lg mt-1">
            Top restaurant brands, hygienic packaging, contactless seat delivery across 450+ major railway stations.
          </p>
        </div>

        {/* PNR INPUT */}
        <div className="bg-white/10 backdrop-blur-xs border border-white/20 p-3 rounded-xl flex items-center gap-2">
          <input
            type="text"
            value={pnrInput}
            onChange={(e) => setPnrInput(e.target.value)}
            placeholder="Enter PNR Number"
            className="bg-white text-slate-900 text-xs font-mono font-bold px-3 py-2 rounded-lg outline-none w-36"
          />
          <button className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-3 py-2 rounded-lg transition">
            Fetch Train
          </button>
        </div>
      </div>

      {orderPlaced ? (
        <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-8 text-center max-w-lg mx-auto my-6">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto mb-2" />
          <h3 className="text-xl font-extrabold font-heading text-emerald-950">
            Food Order Confirmed!
          </h3>
          <p className="text-xs text-emerald-800 mt-1">
            Your meal will be freshly prepared and delivered directly to your Seat at Kanpur Central (CNB).
          </p>
          <button
            onClick={() => setOrderPlaced(false)}
            className="mt-4 bg-emerald-600 text-white font-bold text-xs px-4 py-2 rounded-xl"
          >
            Order More Food
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* MENU ITEMS (lg:col-span-8) */}
          <div className="lg:col-span-8 space-y-4">
            <h3 className="font-heading font-extrabold text-base text-slate-900">
              Popular Station Restaurants & Combos
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {MOCK_ECATERING_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl p-4 border border-slate-200 shadow-xs hover:border-orange-300 transition flex flex-col justify-between"
                >
                  <div>
                    <div className="relative h-36 rounded-xl overflow-hidden mb-3">
                      <img
                        src={item.image}
                        alt={item.itemName}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                      <span className="absolute top-2 left-2 bg-slate-900/80 text-white text-[10px] font-bold px-2 py-0.5 rounded flex items-center gap-1">
                        <span>{item.logo}</span> {item.restaurant}
                      </span>
                      <span className="absolute bottom-2 right-2 bg-amber-400 text-amber-950 text-[10px] font-extrabold px-1.5 py-0.5 rounded flex items-center gap-0.5">
                        <Star className="w-3 h-3 fill-amber-950" /> {item.rating}
                      </span>
                    </div>

                    <h4 className="font-heading font-extrabold text-xs text-slate-900 leading-snug">
                      {item.itemName}
                    </h4>

                    <div className="flex items-center gap-2 text-[11px] text-slate-500 mt-2">
                      <Clock className="w-3.5 h-3.5 text-orange-600" />
                      <span>{item.deliveryTime}</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="font-extrabold text-base text-slate-900">₹{item.price}</span>
                    <button
                      onClick={() => handleAddToCart(item)}
                      className="bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs px-3.5 py-1.5 rounded-lg shadow-xs transition"
                    >
                      + Add to Seat
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CART SIDEBAR (lg:col-span-4) */}
          <div className="lg:col-span-4">
            <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm sticky top-24">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                <span className="font-heading font-extrabold text-sm text-slate-900 flex items-center gap-1.5">
                  <ShoppingBag className="w-4 h-4 text-orange-600" /> Your Food Tray
                </span>
                <span className="text-xs font-bold text-slate-500">{cart.length} items</span>
              </div>

              {cart.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-8">
                  Your tray is empty. Add delicious meals to enjoy during your train journey!
                </p>
              ) : (
                <div className="space-y-3">
                  {cart.map((c) => (
                    <div key={c.item.id} className="flex items-center justify-between text-xs">
                      <div>
                        <p className="font-bold text-slate-900">{c.item.itemName}</p>
                        <span className="text-[10px] text-slate-400">Qty: {c.qty} x ₹{c.item.price}</span>
                      </div>
                      <span className="font-extrabold text-slate-800">₹{c.item.price * c.qty}</span>
                    </div>
                  ))}

                  <div className="pt-3 border-t border-slate-200 flex items-center justify-between font-extrabold text-sm text-slate-900">
                    <span>Total Bill</span>
                    <span className="text-orange-600">₹{totalCartAmount}</span>
                  </div>

                  <button
                    onClick={handlePlaceOrder}
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white font-heading font-extrabold text-xs py-3 rounded-xl shadow-md transition"
                  >
                    Confirm & Deliver to Seat
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>
      )}
    </div>
  );
};
