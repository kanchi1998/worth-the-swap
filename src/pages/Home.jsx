import React from 'react';
import Hero from '../components/home/Hero';
import LivePulse from '../components/home/LivePulse';
import TrendingCarousel from '../components/home/TrendingCarousel';

const Home = () => {
  return (
    <div className="home-container">
      <Hero />
      <LivePulse />
      <TrendingCarousel />
    </div>
  );
};

export default Home;
