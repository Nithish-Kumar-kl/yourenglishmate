
import React from 'react';
import { BENEFITS } from '../utils/constants';
import { redirectToWhatsApp } from '../services/whatsappService';

const WhyUs: React.FC = () => {
  return (
    <section id="why-us" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center max-w-full sm:max-w-2xl md:max-w-3xl mx-auto mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-3 sm:mb-4 leading-tight">
            Why Choose YourEnglishMate?
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-slate-600 px-4 sm:px-0">
            We don't just teach English; we build your personality and
            confidence to face the world.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {BENEFITS.map((benefit, index) => (
            <div
              key={index}
              className="group relative p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl md:rounded-[2rem] border border-slate-100 bg-slate-50 transition-all duration-500 hover:bg-white hover:shadow-2xl hover:shadow-blue-100 hover:-translate-y-2 cursor-default overflow-hidden flex flex-col"
            >
              {/* Animated background on hover */}
              <div className="absolute top-0 right-0 w-20 h-20 sm:w-24 sm:h-24 gradient-bg opacity-0 group-hover:opacity-10 transition-opacity rounded-bl-full"></div>

              <div className="text-4xl sm:text-5xl md:text-6xl mb-4 sm:mb-5 md:mb-6 transition-transform group-hover:scale-110 duration-300 inline-block">
                {benefit.icon}
              </div>

              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-slate-900 mb-2 sm:mb-3 group-hover:text-blue-600 transition-colors leading-tight">
                {benefit.title}
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-5 sm:mb-6 md:mb-8 flex-grow">
                {benefit.description}
              </p>

              <button
                onClick={() =>
                  redirectToWhatsApp(
                    `Hi, I'm interested in learning more about: ${benefit.title}`,
                  )
                }
                className="w-full py-2.5 sm:py-3 md:py-3.5 rounded-xl bg-blue-50 text-blue-600 font-bold text-sm sm:text-base hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center gap-2 group/btn"
              >
                <span>Learn more</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4 sm:h-5 sm:w-5 transform transition-transform group-hover/btn:translate-x-1 flex-shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
