
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhyUs from './components/WhyUs';
import Courses from './components/Courses';
import LevelTest from './components/LevelTest';
import AISection from './components/AISection';
import Footer from './components/Footer';
import FloatingSocials from './components/FloatingSocials';

const App: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <WhyUs />
        <Courses />
        <LevelTest />
        <AISection />
      </main>
      <Footer />
      <FloatingSocials />
    </div>
  );
};

export default App;
