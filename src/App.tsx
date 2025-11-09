import { useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Navigation from './components/Navigation';
import BackgroundEffects from './components/BackgroundEffects';

function App() {
  const [activeFilter, setActiveFilter] = useState('all');

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#F5F5F5] overflow-hidden relative">
      <BackgroundEffects />
      <Navigation />
      <Hero />
      <About />
      <Gallery activeFilter={activeFilter} setActiveFilter={setActiveFilter} />
      <Testimonials />
      <Contact />
    </div>
  );
}

export default App;
