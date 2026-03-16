import { useState } from 'react';
import { Toaster } from 'sonner';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Services } from '@/sections/Services';
import { Gallery } from '@/sections/Gallery';
import { Contact } from '@/sections/Contact';
import { Footer } from '@/sections/Footer';
import { Booking } from '@/pages/Booking';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-center" richColors />
      
      {currentPage === 'home' ? (
        <>
          <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
          <main>
            <Hero onNavigate={handleNavigate} />
            <About />
            <Services onNavigate={handleNavigate} />
            <Gallery />
            <Contact />
          </main>
          <Footer onNavigate={handleNavigate} />
        </>
      ) : (
        <>
          <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
          <Booking onNavigate={handleNavigate} />
        </>
      )}
    </div>
  );
}

export default App;
