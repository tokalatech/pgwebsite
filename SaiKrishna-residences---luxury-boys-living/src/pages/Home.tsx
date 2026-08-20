import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { PillarsSection } from '../components/home/PillarsSection';
import { FeaturedRooms } from '../components/home/FeaturedRooms';
import { AmenitiesOverview } from '../components/home/AmenitiesOverview';
import { CuratedGallery } from '../components/home/CuratedGallery';
import { LocationSection } from '../components/home/LocationSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { FaqSection } from '../components/home/FaqSection';
import { CtaBanner } from '../components/home/CtaBanner';

export const Home: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-300">
      <HeroSection />
      <PillarsSection />
      <FeaturedRooms />
      <AmenitiesOverview />
      <CuratedGallery />
      <LocationSection />
      <TestimonialsSection />
      <FaqSection />
      <CtaBanner />
    </div>
  );
};
