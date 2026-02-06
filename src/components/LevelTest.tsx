
import React from 'react';
import { BUSINESS_CONFIG } from '../utils/constants';
import { redirectToWhatsApp } from '../services/whatsappService';

const LevelTest: React.FC = () => {
  return (
    <section
      id="level-test"
      className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="gradient-bg rounded-2xl sm:rounded-3xl md:rounded-[3rem] p-6 sm:p-8 md:p-12 lg:p-16 xl:p-20 text-white relative flex flex-col md:flex-row items-center gap-8 sm:gap-10 md:gap-12">
          {/* Abstract patterns */}
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern
                  id="grid"
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="white"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>

          {/* Left Content */}
          <div className="w-full md:w-3/5 space-y-5 sm:space-y-6 md:space-y-8 relative z-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight">
              Test Your English Level via WhatsApp
            </h2>

            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-white/90 leading-relaxed">
              We make it simple! Translate 10 basic Tamil sentences to English
              and send them to us on WhatsApp. Our expert tutors will evaluate
              and guide you to the right course.
            </p>

            <div className="space-y-3 sm:space-y-4">
              {[
                "Get instant personalized feedback",
                "Understand your grammar strengths",
                "Receive a learning roadmap",
                "Completely free of charge",
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-2 sm:gap-3">
                  <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white/20 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-3 w-3 sm:h-4 sm:w-4"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="text-sm sm:text-base md:text-lg">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <button
              onClick={() =>
                redirectToWhatsApp(BUSINESS_CONFIG.levelTestMessage)
              }
              className="bg-white text-blue-600 px-6 sm:px-8 md:px-10 py-3 sm:py-4 md:py-5 rounded-xl sm:rounded-2xl font-bold text-base sm:text-lg md:text-xl shadow-2xl shadow-blue-900/20 hover:scale-105 active:scale-95 transition-all w-full sm:w-auto"
            >
              Click to Attend Test
            </button>
          </div>

          {/* Right WhatsApp Preview */}
          <div className="w-full md:w-2/5 relative">
            <div className="bg-slate-900/30 backdrop-blur-xl border border-white/20 p-4 sm:p-5 md:p-6 rounded-2xl sm:rounded-3xl shadow-2xl relative z-10 md:scale-110 max-w-md mx-auto md:max-w-none">
              <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-5 md:mb-6">
                <div className="w-8 h-8 sm:w-10 sm:h-10 bg-green-500 rounded-full flex items-center justify-center text-white flex-shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 sm:h-6 sm:w-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.246 2.248 3.484 5.232 3.484 8.412 0 6.556-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.309 1.656zm6.29-4.139l.363.216c1.152.685 2.445 1.046 3.769 1.048h.001c5.451 0 9.891-4.44 9.894-9.891 0-2.642-1.029-5.125-2.897-6.995-1.868-1.869-4.351-2.898-6.991-2.898-5.45 0-9.891 4.441-9.894 9.892-.001 1.391.29 2.75.845 3.99l.235.531-1.07 3.909 4.005-1.052z" />
                  </svg>
                </div>
                <div className="font-bold text-sm sm:text-base">
                  WhatsApp Evaluation
                </div>
              </div>

              <div className="space-y-3 sm:space-y-4">
                <div className="bg-white/10 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-xs sm:text-sm border border-white/10 ml-4 sm:ml-6 md:ml-8">
                  அவர் நாளை வருவார்.
                </div>
                <div className="bg-white/20 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-xs sm:text-sm border border-white/10 mr-4 sm:mr-6 md:mr-8 text-right">
                  He will come tomorrow.
                </div>
                <div className="bg-white/10 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-xs sm:text-sm border border-white/10 ml-4 sm:ml-6 md:ml-8">
                  எனக்கு தாகமாக இருக்கிறது.
                </div>
                <div className="bg-white/20 rounded-xl sm:rounded-2xl p-3 sm:p-4 text-xs sm:text-sm border border-white/10 mr-4 sm:mr-6 md:mr-8 text-right">
                  I am thirsty.
                </div>
              </div>

              <div className="mt-4 sm:mt-5 md:mt-6 pt-3 sm:pt-4 border-t border-white/10 text-center">
                <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider sm:tracking-widest text-white/50">
                  Evaluation Progress
                </span>
                <div className="w-full h-1.5 sm:h-2 bg-white/10 rounded-full mt-2 overflow-hidden">
                  <div className="w-2/3 h-full bg-green-400 transition-all duration-300"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LevelTest;
