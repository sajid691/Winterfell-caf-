import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import Features from './components/Features';
import Gallery from './components/Gallery';
import Location from './components/Location';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-cream font-sans">
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Features />
      <Gallery />
      <Location />
      <Footer />
    </div>
  );
}

export default App;
