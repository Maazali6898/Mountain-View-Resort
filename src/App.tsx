import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Rooms from './components/Rooms';
import Amenities from './components/Amenities';
import Restaurant from './components/Restaurant';
import Pool from './components/Pool';
import Events from './components/Events';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Modals & Floating
import BookingModal from './components/BookingModal';
import BookingHistory from './components/BookingHistory';
import WhatsAppButton from './components/WhatsAppButton';

// Data & Types
import { Room, Booking, TableReservation, EventBooking } from './types';
import { roomsData } from './data/resortData';

export default function App() {
  // Theme State
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('mv_theme');
    return saved !== 'light';
  });

  // Modal Triggers
  const [isBookingOpen, setIsBookingOpen] = useState<boolean>(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState<boolean>(false);
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);

  // Initial stay dates/guests parameters from hero widget
  const [bookingParams, setBookingParams] = useState<{
    checkIn: string;
    checkOut: string;
    adults: number;
    children: number;
  }>({
    checkIn: '',
    checkOut: '',
    adults: 2,
    children: 0
  });

  // Stateful list models (Persistent offline-first via local storage)
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('mv_stays');
    return saved ? JSON.parse(saved) : [];
  });

  const [tableReservations, setTableReservations] = useState<TableReservation[]>(() => {
    const saved = localStorage.getItem('mv_tables');
    return saved ? JSON.parse(saved) : [];
  });

  const [eventBookings, setEventBookings] = useState<EventBooking[]>(() => {
    const saved = localStorage.getItem('mv_events');
    return saved ? JSON.parse(saved) : [];
  });

  // Toggle dark class on HTML
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('mv_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('mv_theme', 'light');
    }
  }, [isDarkMode]);

  // Sync stateful arrays to browser sandbox local storage
  useEffect(() => {
    localStorage.setItem('mv_stays', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('mv_tables', JSON.stringify(tableReservations));
  }, [tableReservations]);

  useEffect(() => {
    localStorage.setItem('mv_events', JSON.stringify(eventBookings));
  }, [eventBookings]);

  // Handle Bookings triggers
  const handleOpenBooking = () => {
    setSelectedRoom(roomsData[0]); // Default to deluxe room
    setIsBookingOpen(true);
  };

  const handleOpenBookingWithParams = (params: {
    checkIn: string;
    checkOut: string;
    adults: number;
    children: number;
  }) => {
    setBookingParams(params);
    setSelectedRoom(roomsData[0]); // Default
    setIsBookingOpen(true);
  };

  const handleBookSpecificRoom = (room: Room) => {
    setSelectedRoom(room);
    setIsBookingOpen(true);
  };

  const handleExploreRooms = () => {
    const element = document.getElementById('rooms');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  // List Cancellations
  const handleCancelBooking = (id: string) => {
    setBookings(prev => prev.filter(b => b.id !== id));
  };

  const handleCancelTable = (id: string) => {
    setTableReservations(prev => prev.filter(t => t.id !== id));
  };

  const handleCancelEvent = (id: string) => {
    setEventBookings(prev => prev.filter(e => e.id !== id));
  };

  const handleBookingSuccess = (newBooking: Booking) => {
    setBookings(prev => [newBooking, ...prev]);
  };

  const handleAddTableReservation = (newTable: TableReservation) => {
    setTableReservations(prev => [newTable, ...prev]);
  };

  const handleAddEventBooking = (newEvent: EventBooking) => {
    setEventBookings(prev => [newEvent, ...prev]);
  };

  const totalBookingCount = bookings.length + tableReservations.length + eventBookings.length;

  return (
    <div className="min-h-screen bg-stone-100 dark:bg-stone-950 text-stone-900 dark:text-stone-100 transition-colors duration-300 antialiased font-sans">
      {/* Dynamic Sticky Header */}
      <Navbar
        onOpenBooking={handleOpenBooking}
        onOpenHistory={() => setIsHistoryOpen(true)}
        bookingCount={totalBookingCount}
        isDarkMode={isDarkMode}
        onToggleDarkMode={() => setIsDarkMode(!isDarkMode)}
      />

      {/* Main Page Layout */}
      <main>
        {/* Parallax Hero */}
        <Hero
          onOpenBookingWithParams={handleOpenBookingWithParams}
          onExploreRooms={handleExploreRooms}
        />

        {/* Narrative & Animated Stats Counter */}
        <About />

        {/* Accommodations Catalog & Detail Filters */}
        <Rooms onBookRoom={handleBookSpecificRoom} />

        {/* Premium Grid Services */}
        <Amenities />

        {/* Gourmet Culinary Menu & Table Planner */}
        <Restaurant onAddTableReservation={handleAddTableReservation} />

        {/* Pools Showcases & Membership Info */}
        <Pool />

        {/* Weddings & Corporate RFP Form */}
        <Events onAddEventBooking={handleAddEventBooking} />

        {/* Categorized Masonry Grid with Image Lightbox */}
        <Gallery />

        {/* Guest Star Review Carousel */}
        <Testimonials />

        {/* Resort Location Map & Inquiry Box */}
        <Contact />
      </main>

      {/* Structured footer sitemaps */}
      <Footer />

      {/* Booking wizard modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        selectedRoom={selectedRoom}
        initialCheckIn={bookingParams.checkIn}
        initialCheckOut={bookingParams.checkOut}
        initialAdults={bookingParams.adults}
        initialChildren={bookingParams.children}
        onBookingSuccess={handleBookingSuccess}
      />

      {/* Offline storage guest bookings ledger dashboard */}
      <BookingHistory
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        bookings={bookings}
        tableReservations={tableReservations}
        eventBookings={eventBookings}
        onCancelBooking={handleCancelBooking}
        onCancelTable={handleCancelTable}
        onCancelEvent={handleCancelEvent}
      />

      {/* Floating Elements */}
      <WhatsAppButton />
    </div>
  );
}
