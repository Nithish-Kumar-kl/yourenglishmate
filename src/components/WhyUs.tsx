
import React from 'react';
import { BENEFITS, BUSINESS_CONFIG } from '../utils/constants';
import { redirectToWhatsApp } from '../services/whatsappService';

const WhyUs: React.FC = () => {
  return (
    <section id="why-us" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4">
            Why Choose YourEnglishMate?
          </h2>
          <p className="text-lg text-slate-600">
            We don't just teach English; we build your personality and confidence to face the world.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BENEFITS.map((benefit, index) => (
            <div 
              key={index}
              className="group relative p-8 rounded-[2rem] border border-slate-100 bg-slate-50 transition-all duration-500 hover:bg-white hover:shadow-2xl hover:shadow-blue-100 hover:-translate-y-2 cursor-default overflow-hidden flex flex-col"
            >
              {/* Animated background on hover */}
              <div className="absolute top-0 right-0 w-24 h-24 gradient-bg opacity-0 group-hover:opacity-10 transition-opacity rounded-bl-full"></div>
              
              <div className="text-5xl mb-6 transition-transform group-hover:scale-110 duration-300 inline-block">
                {benefit.icon}
              </div>
              
              <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                {benefit.title}
              </h3>
              
              <p className="text-slate-600 leading-relaxed mb-8 flex-grow">
                {benefit.description}
              </p>
              
              <button 
                onClick={() => redirectToWhatsApp(`Hi, I'm interested in learning more about: ${benefit.title}`)}
                className="w-full py-3 rounded-xl bg-blue-50 text-blue-600 font-bold hover:bg-blue-600 hover:text-white transition-all flex items-center justify-center gap-2 group/btn"
              >
                Learn more
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform transition-transform group-hover/btn:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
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
