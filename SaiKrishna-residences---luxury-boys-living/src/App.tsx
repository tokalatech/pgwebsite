/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { MobileQuickBar } from './components/layout/MobileQuickBar';
import { ToastContainer } from './components/common/ToastContainer';
import { Lightbox } from './components/common/Lightbox';
import { BookingModal } from './components/booking/BookingModal';
import { ScheduleVisitModal } from './components/booking/ScheduleVisitModal';
import { InvoiceReceiptModal } from './components/booking/InvoiceReceiptModal';

// Pages
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Rooms } from './pages/Rooms';
import { RoomDetails } from './pages/RoomDetails';
import { AmenitiesPage } from './pages/AmenitiesPage';
import { GalleryPage } from './pages/GalleryPage';
import { LocationPage } from './pages/LocationPage';
import { PricingPage } from './pages/PricingPage';
import { ContactPage } from './pages/ContactPage';
import { HouseRulesPage } from './pages/HouseRulesPage';
import { LegalPages } from './pages/LegalPages';
import { AdminDashboard } from './components/admin/AdminDashboard';

const MainContent: React.FC = () => {
  const { currentPage } = useApp();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'about':
        return <About />;
      case 'rooms':
        return <Rooms />;
      case 'room-details':
        return <RoomDetails />;
      case 'amenities':
        return <AmenitiesPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'location':
        return <LocationPage />;
      case 'pricing':
        return <PricingPage />;
      case 'contact':
        return <ContactPage />;
      case 'house-rules':
        return <HouseRulesPage />;
      case 'terms':
      case 'privacy':
        return <LegalPages />;
      case 'admin':
        return <AdminDashboard />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#121417] text-[#E8E6E3] selection:bg-[#D4AF37] selection:text-[#121417]">
      <Navbar />
      
      <main className="flex-1">
        {renderPage()}
      </main>

      <Footer />
      <MobileQuickBar />

      {/* Global Modals & Notifications */}
      <BookingModal />
      <ScheduleVisitModal />
      <InvoiceReceiptModal />
      <Lightbox />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
