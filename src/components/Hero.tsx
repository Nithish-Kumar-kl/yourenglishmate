import React from 'react';
import { BUSINESS_CONFIG } from '../utils/constants';
import { redirectToWhatsApp } from '../services/whatsappService';

const Hero: React.FC = () => {
  // A high-quality, professional educational image from a reliable CDN
  const heroImage = "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop";

  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center pt-24 pb-16 overflow-hidden bg-slate-50">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full gradient-bg -skew-x-12 translate-x-1/4 hidden lg:block -z-10 opacity-5"></div>
      <div className="absolute -bottom-24 -left-24 w-[500px] h-[500px] bg-blue-100 rounded-full blur-[100px] opacity-30 -z-10"></div>

      <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        
        {/* Mobile-only gap filler image */}
        <div className="lg:hidden w-full mb-4 animate-fade-in">
          <img 
            src={heroImage}
            alt="Students learning English" 
            className="w-full h-56 object-cover rounded-[2.5rem] shadow-xl border-4 border-white"
            loading="eager"
          />
        </div>

        {/* Left Column Content - Centered alignment added */}
        <div className="space-y-8 z-10 flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="animate-fade-in w-full flex justify-center lg:justify-start">
            {/* Updated Welcome Area with black background and centered alignment */}
            <div className="bg-black border-2 border-slate-800 rounded-[2.5rem] p-6 md:p-12 inline-block shadow-2xl relative overflow-hidden group hover:shadow-blue-900/20 transition-all duration-300 cursor-default">
              {/* Box Background Pattern */}
              <div className="absolute inset-0 opacity-10 pointer-events-none group-hover:scale-110 transition-transform duration-700">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="dotPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                      <circle cx="2" cy="2" r="1.5" fill="#3b82f6" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#dotPattern)" />
                </svg>
              </div>

              <h3 className="text-3xl sm:text-4xl md:text-7xl font-black mb-4 md:mb-6 tracking-tight leading-tight relative z-10">
                <span className="text-white">Welcome to </span>
                <span className="text-blue-600 block md:inline">YourEnglishMate!</span>
              </h3>
              
              <div className="relative z-10 flex justify-center lg:justify-start">
                <span className="text-[11px] sm:text-sm md:text-xl font-bold text-emerald-400 uppercase tracking-widest inline-block whitespace-normal md:whitespace-nowrap leading-tight">
                  தமிழ்-ல கத்துக்கோங்க, இங்கிலீஷ்-ல பேசுங்க
                </span>
              </div>
            </div>
          </div>
          
          <h2 className="text-base md:text-2xl font-bold text-black uppercase tracking-widest leading-none">
            Your Friendly Partner to <span className="text-blue-500">Speak English</span>
          </h2>
          
          <p className="text-base md:text-lg text-slate-600 max-w-lg leading-relaxed font-medium">
            Daily live classes, group discussions, and AI-powered learning – fear-free. Join us and master communication with your Tamil partner.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full justify-center lg:justify-start">
            <button 
              onClick={() => redirectToWhatsApp(BUSINESS_CONFIG.joinNowMessage)}
              className="gradient-bg text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3"
            >
              Join Now
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
            
            <button 
              onClick={() => document.getElementById('level-test')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-slate-700 border-2 border-slate-200 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all shadow-md"
            >
              Attend Free Test
            </button>
          </div>

          <div className="pt-4 flex justify-center lg:justify-start w-full">
            <div className="flex flex-col md:flex-row items-center md:items-center gap-4 text-xs md:text-sm text-slate-800 font-bold bg-white/90 backdrop-blur-md p-4 rounded-[1.5rem] border border-blue-100 shadow-lg inline-flex">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4, 5].map(i => (
                  <img 
                    key={i} 
                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 444}`} 
                    className="w-10 h-10 rounded-full border-2 border-white shadow-sm bg-slate-50" 
                    alt="Teacher" 
                  />
                ))}
              </div>
              <span className="max-w-[200px] md:max-w-[260px] leading-snug text-center md:text-left">
                Learn English with quality teachers from all over <span className="text-blue-600">Tamil Nadu!</span>
              </span>
            </div>
          </div>
        </div>
        
        <div className="relative hidden lg:block">
          <div className="relative z-10 rounded-[4rem] overflow-hidden shadow-2xl animate-float border-[16px] border-white ring-1 ring-slate-200 bg-white group hover:rotate-1 transition-transform duration-500">
            <img 
              src={heroImage} 
              alt="Confident Students Learning English" 
              className="w-full h-[650px] object-cover"
              loading="eager"
            />
            <div className="absolute top-10 right-10 p-6 bg-blue-700 text-white rounded-[2.5rem] shadow-2xl font-black text-center ring-4 ring-white/30">
              <div className="text-3xl">100%</div>
              <div className="text-[10px] uppercase tracking-widest font-bold">Confidence</div>
            </div>
            <div className="absolute bottom-10 left-10 right-10 p-8 bg-white/95 backdrop-blur-lg rounded-[3.5rem] shadow-2xl border border-white/50">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-emerald-500 rounded-[1.5rem] flex items-center justify-center text-white shadow-xl group-hover:rotate-12 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-black text-2xl text-slate-900 mb-1 leading-none">Fear-Free Speaking</h4>
                  <p className="text-base text-slate-500 font-semibold italic">Expert Tamil teachers guiding you daily</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative Glows */}
          <div className="absolute -top-16 -right-16 w-80 h-80 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-16 -left-16 w-80 h-80 bg-emerald-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-700"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
