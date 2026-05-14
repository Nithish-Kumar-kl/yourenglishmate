import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import WhyUs from './components/WhyUs';
import Courses from './components/Courses';
import LevelTest from './components/LevelTest';
import AISection from './components/AISection';
import Footer from './components/Footer';
import FloatingSocials from './components/FloatingSocials';
import WebinarDashboard from './components/WebinarDashboard';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen">
          <Routes>
            <Route
              path="/"
              element={
                <>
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
                </>
              }
            />
            <Route path="/webinar-dashboard" element={<WebinarDashboard />} />
          </Routes>
      </div>
    </Router>
  );
};

export default App;
