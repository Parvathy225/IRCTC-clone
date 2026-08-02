import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroBookingCard } from './components/HeroBookingCard';
import { PopularRoutes } from './components/PopularRoutes';
import { TravelUpdatesAlert } from './components/TravelUpdatesAlert';
import { TrainSearchResults } from './components/TrainSearchResults';
import { PassengerBookingModal } from './components/PassengerBookingModal';
import { TicketView } from './components/TicketView';
import { PNRStatusChecker } from './components/PNRStatusChecker';
import { LiveTrainTracker } from './components/LiveTrainTracker';
import { ECateringSection } from './components/ECateringSection';
import { FigmaPrototypeView } from './components/FigmaPrototypeView';
import { UXCaseStudyView } from './components/UXCaseStudyView';
import { Footer } from './components/Footer';

import { SearchParams, Train, TrainClass, BookingDetails } from './types';
import { STATIONS, INITIAL_TRAINS } from './data/mockData';
import { Compass, Sparkles, Train as TrainIcon, ShieldCheck } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'book' | 'pnr' | 'status' | 'catering' | 'tourism'>('book');
  const [viewMode, setViewMode] = useState<'app' | 'figma' | 'casestudy'>('app');

  // Search state
  const [searchParams, setSearchParams] = useState<SearchParams>({
    fromStation: STATIONS[0], // NDLS New Delhi
    toStation: STATIONS[1],   // CSMT Mumbai
    date: new Date().toISOString().split('T')[0],
    trainClass: 'ALL',
    quota: 'GN',
    flexibleDate: false,
    availableOnly: false,
    passConcession: false,
  });

  const [hasSearched, setHasSearched] = useState<boolean>(false);

  // Booking Flow State
  const [selectedTrain, setSelectedTrain] = useState<Train | null>(null);
  const [selectedClass, setSelectedClass] = useState<TrainClass>('3A');
  const [confirmedBooking, setConfirmedBooking] = useState<BookingDetails | null>(null);

  // Accessibility state
  const [accessibilityOptions, setAccessibilityOptions] = useState({
    largeText: false,
    highContrast: false,
    dyslexicFont: false,
  });

  const handleExecuteSearch = () => {
    setHasSearched(true);
    setConfirmedBooking(null);
  };

  const handleSelectPopularRoute = (fromCode: string, toCode: string) => {
    const fromSt = STATIONS.find((s) => s.code === fromCode) || STATIONS[0];
    const toSt = STATIONS.find((s) => s.code === toCode) || STATIONS[1];
    setSearchParams((prev) => ({
      ...prev,
      fromStation: fromSt,
      toStation: toSt,
    }));
    setHasSearched(true);
    setConfirmedBooking(null);
  };

  const handleOpenBooking = (train: Train, cls: TrainClass) => {
    setSelectedTrain(train);
    setSelectedClass(cls);
  };

  const handleBookingSuccess = (booking: BookingDetails) => {
    setSelectedTrain(null);
    setConfirmedBooking(booking);
  };

  const containerClasses = [
    'min-h-screen flex flex-col bg-[#F8FAFC]',
    accessibilityOptions.largeText ? 'accessibility-large-text' : '',
    accessibilityOptions.highContrast ? 'accessibility-high-contrast' : '',
    accessibilityOptions.dyslexicFont ? 'accessibility-dyslexic' : '',
  ].filter(Boolean).join(' ');

  return (
    <div className={containerClasses}>
      
      {/* HEADER NAVBAR */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        viewMode={viewMode}
        setViewMode={setViewMode}
        accessibilityOptions={accessibilityOptions}
        setAccessibilityOptions={setAccessibilityOptions}
      />

      {/* VIEW 1: FIGMA PROTOTYPE CANVAS */}
      {viewMode === 'figma' && (
        <main className="flex-1">
          <FigmaPrototypeView />
        </main>
      )}

      {/* VIEW 2: UX CASE STUDY DOCUMENTATION */}
      {viewMode === 'casestudy' && (
        <main className="flex-1">
          <UXCaseStudyView />
        </main>
      )}

      {/* VIEW 3: LIVE INTERACTIVE APPLICATION */}
      {viewMode === 'app' && (
        <main className="flex-1">
          
          {/* TAB 1: TRAIN BOOKING & SEARCH */}
          {activeTab === 'book' && (
            <div>
              {/* If user confirmed booking, show Ticket View */}
              {confirmedBooking ? (
                <TicketView
                  booking={confirmedBooking}
                  onNewSearch={() => {
                    setConfirmedBooking(null);
                    setHasSearched(false);
                  }}
                  onTrackPNR={(pnr) => {
                    setActiveTab('pnr');
                  }}
                  onOrderFood={() => {
                    setActiveTab('catering');
                  }}
                />
              ) : (
                <>
                  {/* Hero Booking Card */}
                  <HeroBookingCard
                    searchParams={searchParams}
                    setSearchParams={setSearchParams}
                    onSearch={handleExecuteSearch}
                  />

                  <TravelUpdatesAlert />

                  {/* Train Search Results or Popular Routes */}
                  {hasSearched ? (
                    <TrainSearchResults
                      trains={INITIAL_TRAINS}
                      searchParams={searchParams}
                      onModifySearch={() => setHasSearched(false)}
                      onSelectTrainAndClass={handleOpenBooking}
                    />
                  ) : (
                    <PopularRoutes onSelectRoute={handleSelectPopularRoute} />
                  )}
                </>
              )}
            </div>
          )}

          {/* TAB 2: PNR STATUS CHECKER */}
          {activeTab === 'pnr' && <PNRStatusChecker />}

          {/* TAB 3: RUNNING STATUS */}
          {activeTab === 'status' && <LiveTrainTracker />}

          {/* TAB 4: E-CATERING */}
          {activeTab === 'catering' && <ECateringSection />}

          {/* TAB 5: TOURISM & PACKAGES */}
          {activeTab === 'tourism' && (
            <div className="py-12 px-4 max-w-5xl mx-auto text-center space-y-6">
              <div className="w-16 h-16 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center mx-auto">
                <Compass className="w-8 h-8" />
              </div>
              <h2 className="text-2xl font-extrabold font-heading text-slate-900">
                IRCTC Luxury Tourism & Retiring Rooms
              </h2>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Book Maharajas' Express luxury train journeys, tour packages, religious circuits, and railway station retiring rooms with instant seat allocation.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-left">
                {[
                  { title: "Maharajas' Express", desc: 'World luxury train package through Rajasthan & Agra.', price: '₹2,45,000' },
                  { title: 'Bharat Gaurav Tourist Train', desc: 'Char Dham & Jyotirlinga special pilgrimage routes.', price: '₹18,500' },
                  { title: 'Station Retiring Rooms', desc: 'AC Deluxe rooms at New Delhi, Varanasi & Mumbai Central.', price: '₹450 / 12 hrs' },
                ].map((item, i) => (
                  <div key={i} className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs">
                    <h3 className="font-bold text-sm text-slate-900 font-heading">{item.title}</h3>
                    <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                    <span className="text-xs font-extrabold text-[#0D6EFD] block mt-3">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>
      )}

      {/* PASSENGER BOOKING MODAL */}
      {selectedTrain && (
        <PassengerBookingModal
          train={selectedTrain}
          selectedClass={selectedClass}
          journeyDate={searchParams.date}
          quota={searchParams.quota}
          onClose={() => setSelectedTrain(null)}
          onBookingSuccess={handleBookingSuccess}
        />
      )}

      {/* FOOTER */}
      <Footer />

    </div>
  );
}
