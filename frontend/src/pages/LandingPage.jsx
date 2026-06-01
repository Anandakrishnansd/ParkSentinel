import React from 'react';
import Hero from '../components/Landing/Hero';
import About from '../components/Landing/About';
import Features from '../components/Landing/Features';
import Architecture from '../components/Landing/Architecture';
import HowItWorks from '../components/Landing/HowItWorks';

export default function LandingPage() {
  return (
    <div className="relative">
      <Hero />
      <About />
      <Features />
      <Architecture />
      <HowItWorks />
    </div>
  );
}
