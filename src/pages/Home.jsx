import React, { useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import Problem from '../components/sections/Problem';
import Solution from '../components/sections/Solution';
import Features from '../components/sections/Features';
import Pricing from '../components/sections/Pricing';
import Technology from '../components/sections/Technology';
import Competition from '../components/sections/Competition';
import Team from '../components/sections/Team';
import CTA from '../components/sections/CTA';

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <Features />
        <Pricing />
        <Technology />
        <Competition />
        <Team />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Home;