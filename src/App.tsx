import React, { useState } from 'react';
import { Language } from './utils/translations';
import { INITIAL_ACCOMMODATIONS, INITIAL_BOOKINGS } from './data/mockData';
import { Accommodation, Booking, UserProfile, NotificationItem } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeTab } from './components/HomeTab';
import { RoomsTab } from './components/RoomsTab';
import { MyBookingsTab } from './components/MyBookingsTab';
import { MapTab } from './components/MapTab';
import { AdminTab } from './components/AdminTab';
import { SupportTab } from './components/SupportTab';
import { RoomDetailModal } from './components/RoomDetailModal';
import { BookingModal } from './components/BookingModal';
import { BookingSuccessModal } from './components/BookingSuccessModal';
import { ProfileModal } from './components/ProfileModal';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [activeTab, setActiveTab] = useState<string>('home');
  const [accommodations, setAccommodations] = useState<Accommodation[]>(INITIAL_ACCOMMODATIONS);
  const [bookings, setBookings] = useState<Booking[]>(INITIAL_BOOKINGS);

  const [user, setUser] = useState<UserProfile>({
    mobile: '9876543210',
    fullName: 'Rajesh Sharma',
    email: 'rajesh.sharma@gmail.com',
    idType: 'Aadhaar Card',
    idNumber: '**** **** 4821',
    city: 'New Delhi',
    isLoggedIn: true
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: 'n-1',
      title: 'Yatra Parchi & RFID Info',
      message: 'Mandatory RFID Yatra Card can be collected free of charge at Katra Railway Station.',
      time: '10m ago',
      read: false,
      type: 'info'
    },
    {
      id: 'n-2',
      title: 'Booking Confirmed',
      message: 'Your stay booking VD-2026-48921 at Niharika Niwas is confirmed.',
      time: '2h ago',
      read: true,
      type: 'success'
    }
  ]);

  // Modals state
  const [detailAccommodation, setDetailAccommodation] = useState<Accommodation | null>(null);
  const [bookingAccommodation, setBookingAccommodation] = useState<Accommodation | null>(null);
  const [successBooking, setSuccessBooking] = useState<Booking | null>(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Handlers
  const handleStartBooking = (acc: Accommodation) => {
    setDetailAccommodation(null);
    setBookingAccommodation(acc);
  };

  const handleBookingComplete = (newBooking: Booking) => {
    setBookings([newBooking, ...bookings]);
    setBookingAccommodation(null);
    setSuccessBooking(newBooking);

    // Add notification
    setNotifications([
      {
        id: `n-${Date.now()}`,
        title: 'Stay Booking Confirmed',
        message: `Booking ${newBooking.bookingRef} at ${newBooking.accommodationName} confirmed successfully.`,
        time: 'Just now',
        read: false,
        type: 'success'
      },
      ...notifications
    ]);
  };

  const handleCancelBooking = (bookingId: string) => {
    const updated = bookings.map(b => {
      if (b.id === bookingId) {
        return { ...b, bookingStatus: 'Cancelled' as const };
      }
      return b;
    });
    setBookings(updated);
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 flex flex-col font-['Plus_Jakarta_Sans',sans-serif] selection:bg-amber-500 selection:text-white">
      
      {/* Navigation Header */}
      <Navbar 
        lang={lang}
        setLang={setLang}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
        onOpenProfile={() => setIsProfileOpen(true)}
        notifications={notifications}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeTab 
            lang={lang}
            accommodations={accommodations}
            onSelectAccommodation={(acc) => setDetailAccommodation(acc)}
            onNavigate={(tab) => setActiveTab(tab)}
            onSearchSubmit={(cat, checkIn, checkOut, guests) => {
              setActiveTab('rooms');
            }}
          />
        )}

        {activeTab === 'rooms' && (
          <RoomsTab 
            lang={lang}
            accommodations={accommodations}
            onSelectAccommodation={(acc) => setDetailAccommodation(acc)}
          />
        )}

        {activeTab === 'bookings' && (
          <MyBookingsTab 
            lang={lang}
            bookings={bookings}
            onCancelBooking={handleCancelBooking}
            onExploreRooms={() => setActiveTab('rooms')}
          />
        )}

        {activeTab === 'map' && (
          <MapTab lang={lang} />
        )}

        {activeTab === 'admin' && (
          <AdminTab 
            lang={lang}
            accommodations={accommodations}
            bookings={bookings}
            onUpdateAccommodations={setAccommodations}
            onUpdateBookings={setBookings}
          />
        )}

        {activeTab === 'support' && (
          <SupportTab lang={lang} />
        )}
      </main>

      {/* Footer */}
      <Footer lang={lang} />

      {/* Modals */}
      {detailAccommodation && (
        <RoomDetailModal 
          lang={lang}
          accommodation={detailAccommodation}
          onClose={() => setDetailAccommodation(null)}
          onStartBooking={handleStartBooking}
        />
      )}

      {bookingAccommodation && (
        <BookingModal 
          lang={lang}
          accommodation={bookingAccommodation}
          user={user}
          onClose={() => setBookingAccommodation(null)}
          onBookingComplete={handleBookingComplete}
        />
      )}

      {successBooking && (
        <BookingSuccessModal 
          lang={lang}
          booking={successBooking}
          onClose={() => setSuccessBooking(null)}
          onViewMyBookings={() => {
            setSuccessBooking(null);
            setActiveTab('bookings');
          }}
        />
      )}

      {isProfileOpen && (
        <ProfileModal 
          lang={lang}
          user={user}
          onClose={() => setIsProfileOpen(false)}
          onUpdateUser={setUser}
        />
      )}

    </div>
  );
}
