/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductShowcase from './components/ProductShowcase';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import VideoModal from './components/VideoModal';

export default function App() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <div className="bg-white min-h-screen text-[#111111] font-sans antialiased selection:bg-[#111111] selection:text-white relative overflow-x-hidden">
      {/* Luxury Loader */}
      <Loader />

      {/* 1. Navigation Bar */}
      <Navbar />

      {/* 2. Cinematic Hero Section */}
      <Hero onExploreClick={() => setIsVideoOpen(true)} />

      {/* 3. Product Showcase */}
      <ProductShowcase />

      {/* 4. Conversion Call To Action */}
      <CTASection />

      {/* 5. Elegant Footer */}
      <Footer />

      {/* 6. Cinematic Brand Film Modal overlay */}
      <VideoModal isOpen={isVideoOpen} onClose={() => setIsVideoOpen(false)} />
    </div>
  );
}

