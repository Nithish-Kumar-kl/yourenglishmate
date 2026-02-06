import React from 'react';
import { BUSINESS_CONFIG } from '../utils/constants';
import { redirectToWhatsApp } from '../services/whatsappService';

const Hero: React.FC = () => {
  // A high-quality, professional educational image from a reliable CDN
  const heroImage = "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2071&auto=format&fit=crop";

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-center pt-20 md:pt-24 pb-12 md:pb-16 overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950"
    >
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Animated grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000,transparent)]"></div>

        {/* Gradient particles */}
        <div className="absolute top-0 -left-40 w-80 h-80 bg-blue-500/30 rounded-full mix-blend-multiply filter blur-[100px] animate-blob"></div>
        <div className="absolute top-0 -right-40 w-80 h-80 bg-purple-500/30 rounded-full mix-blend-multiply filter blur-[100px] animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-40 left-1/2 w-80 h-80 bg-cyan-500/30 rounded-full mix-blend-multiply filter blur-[100px] animate-blob animation-delay-4000"></div>
      </div>

      {/* line effect */}
      <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(59,130,246,0.02)_50%)] bg-[length:100%_4px] pointer-events-none"></div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          
          {/* Mobile-only hero image with frame */}
          <div className="lg:hidden w-full mb-6 animate-fade-in">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 p-2 rounded-3xl border border-blue-500/20">
                <img
                  src={heroImage}
                  alt="Students learning English"
                  className="w-full h-48 sm:h-56 md:h-64 object-cover rounded-2xl"
                  loading="eager"
                />
              </div>
            </div>
          </div>

          {/* Left Column Content */}
          <div className="space-y-6 sm:space-y-8 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Welcome Card */}
            <div className="w-full max-w-[95%] sm:max-w-2xl animate-fade-in">
              <div className="relative group">
                {/* Glowing border effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 rounded-2xl sm:rounded-3xl blur-md opacity-40 group-hover:opacity-60 transition-opacity animate-gradient-x"></div>

                {/* Main card */}
                <div className="relative bg-gradient-to-br from-slate-900/95 via-slate-800/95 to-slate-900/95 backdrop-blur-xl border border-blue-500/20 rounded-2xl sm:rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl overflow-hidden">
                  {/* Cyber grid pattern */}
                  <div className="absolute inset-0 opacity-5">
                    <svg
                      width="100%"
                      height="100%"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <pattern
                          id="cyberGrid"
                          x="0"
                          y="0"
                          width="40"
                          height="40"
                          patternUnits="userSpaceOnUse"
                        >
                          <path
                            d="M 40 0 L 0 0 0 40"
                            fill="none"
                            stroke="#3b82f6"
                            strokeWidth="0.5"
                          />
                        </pattern>
                      </defs>
                      <rect width="100%" height="100%" fill="url(#cyberGrid)" />
                    </svg>
                  </div>

                  {/* Floating particles */}
                  <div className="absolute inset-0 overflow-hidden">
                    <div className="absolute top-10 left-10 w-2 h-2 bg-blue-400 rounded-full animate-float opacity-60"></div>
                    <div className="absolute top-20 right-20 w-1.5 h-1.5 bg-purple-400 rounded-full animate-float animation-delay-2000 opacity-60"></div>
                    <div className="absolute bottom-20 left-1/4 w-1 h-1 bg-cyan-400 rounded-full animate-float animation-delay-4000 opacity-60"></div>
                  </div>

                  {/* Content */}
                  <div className="relative z-10 space-y-4 sm:space-y-5">
                    {/* Status badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 backdrop-blur-sm">
                      <div className="relative flex items-center justify-center">
                        <span className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                      </div>
                      <span className="text-blue-300 font-semibold text-[10px] sm:text-xs uppercase tracking-widest">
                        Start Your Journey
                      </span>
                    </div>

                    {/* Animated heading with typing effect */}
                    <div className="space-y-2">
                      <h3 className="font-black tracking-tight leading-[1.1]">
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl animate-gradient-x mb-1">
                          Welcome to
                        </span>
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-white text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl">
                          YourEnglishMate!
                          <span className="inline-block w-1 h-6 sm:h-8 md:h-10 lg:h-12 bg-blue-500 ml-1 animate-blink"></span>
                        </span>
                      </h3>
                    </div>

                    {/* divider */}
                    <div className="flex items-center justify-center lg:justify-start gap-3 py-3">
                      <div className="h-px w-16 bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
                      <div className="relative">
                        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                        <div className="absolute inset-0 w-2 h-2 rounded-full bg-blue-500 animate-ping"></div>
                      </div>
                      <div className="h-px w-16 bg-gradient-to-r from-transparent via-blue-500 to-transparent"></div>
                    </div>

                    {/* Tamil tagline with neon glow */}
                    <div className="relative inline-block group/text">
                      <div className="absolute inset-0 blur-xl bg-gradient-to-r from-emerald-400 to-green-500 opacity-30 group-hover/text:opacity-50 transition-opacity"></div>
                      <p className="relative text-emerald-300 font-bold uppercase tracking-wide sm:tracking-wider lg:tracking-widest text-xs sm:text-sm md:text-base lg:text-lg leading-tight drop-shadow-[0_0_10px_rgba(16,185,129,0.5)]">
                        தமிழ்-ல கத்துக்கோங்க, இங்கிலீஷ்-ல பேசுங்க
                      </p>
                    </div>

                    {/* Tech accent bar */}
                    <div className="flex items-center justify-center lg:justify-start gap-2 pt-2">
                      <div className="h-1 w-16 sm:w-20 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
                      <div className="h-1 w-1 rounded-full bg-blue-400 animate-pulse"></div>
                      <div className="h-1 w-8 sm:w-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full opacity-50"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tagline */}
            <h2 className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-white to-blue-300 uppercase tracking-wide sm:tracking-wider md:tracking-widest leading-tight animate-gradient-x">
              Your Friendly Partner to{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                Speak English
              </span>
            </h2>

            {/* Description */}
            <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-full lg:max-w-lg leading-relaxed font-medium px-2 sm:px-0">
              Daily live classes, group discussions, and AI-powered learning –
              fear-free. Join us and master communication with your Tamil
              partner.
            </p>

            {/* CTA Buttons  */}
            <div className="flex flex-col sm:flex-row gap-4 w-full justify-center lg:justify-start px-2 sm:px-0">
              <button
                onClick={() =>
                  redirectToWhatsApp(BUSINESS_CONFIG.joinNowMessage)
                }
                className="group relative px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-base sm:text-lg overflow-hidden w-full sm:w-auto"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-600 animate-gradient-x"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity blur-xl"></div>
                <span className="relative z-10 text-white flex items-center justify-center gap-2 sm:gap-3">
                  Join Now
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 sm:h-5 sm:w-5 group-hover:translate-x-1 transition-transform"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
              </button>

              <button
                onClick={() =>
                  document
                    .getElementById("level-test")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="group relative px-6 sm:px-8 py-3 sm:py-4 rounded-xl sm:rounded-2xl font-bold text-base sm:text-lg border border-blue-400/30 bg-slate-800/50 backdrop-blur-sm hover:bg-slate-700/50 transition-all text-blue-300 hover:text-blue-200 w-full sm:w-auto"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 via-blue-600/10 to-blue-600/0 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="relative z-10">Attend Free Test</span>
              </button>
            </div>

            {/* Teacher section */}
            <div className="pt-2 sm:pt-4 flex justify-center lg:justify-start w-full px-2 sm:px-0">
              <div className="relative group/card">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl sm:rounded-2xl blur opacity-30 group-hover/card:opacity-50 transition-opacity"></div>
                <div className="relative flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-xs sm:text-sm font-bold bg-slate-800/90 backdrop-blur-xl p-4 sm:p-5 rounded-xl sm:rounded-2xl border border-blue-500/20 shadow-xl">
                  <div className="flex -space-x-2 sm:-space-x-3">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div key={i} className="relative group/avatar">
                        <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full blur opacity-0 group-hover/avatar:opacity-75 transition-opacity"></div>
                        <img
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i + 444}`}
                          className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-slate-700 shadow-lg bg-slate-900 hover:scale-110 transition-transform"
                          alt="Teacher"
                        />
                      </div>
                    ))}
                  </div>
                  <span className="max-w-full sm:max-w-[200px] md:max-w-[260px] leading-snug text-center sm:text-left text-slate-200">
                    Learn English with quality teachers from all over{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 font-extrabold">
                      Tamil Nadu!
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Hero Image */}
          <div className="relative hidden lg:block">
            <div className="relative group/hero">
              {/* Glowing border */}
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 rounded-3xl xl:rounded-[4rem] blur-2xl opacity-40 group-hover/hero:opacity-60 transition-opacity animate-gradient-x"></div>

              {/* Main image container */}
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 p-3 xl:p-4 rounded-3xl xl:rounded-[4rem] border border-blue-500/20 shadow-2xl overflow-hidden">
                <img
                  src={heroImage}
                  alt="Confident Students Learning English"
                  className="w-full h-[450px] xl:h-[550px] 2xl:h-[650px] object-cover rounded-2xl xl:rounded-[3rem]"
                  loading="eager"
                />

                {/* Confidence badge */}
                <div className="absolute top-6 xl:top-10 right-6 xl:right-10 group/badge">
                  <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl xl:rounded-3xl blur opacity-50 group-hover/badge:opacity-75 transition-opacity"></div>
                  <div className="relative p-4 xl:p-6 bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-2xl xl:rounded-3xl shadow-2xl font-black text-center border border-blue-400/30 backdrop-blur-sm">
                    <div className="text-2xl xl:text-3xl">100%</div>
                    <div className="text-[9px] xl:text-[10px] uppercase tracking-widest font-bold text-blue-100">
                      Confidence
                    </div>
                  </div>
                </div>

                {/* Feature card */}
                <div className="absolute bottom-6 xl:bottom-10 left-6 xl:left-10 right-6 xl:right-10 group/feature">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl xl:rounded-[3rem] blur opacity-30 group-hover/feature:opacity-50 transition-opacity"></div>
                  <div className="relative p-5 xl:p-8 bg-slate-900/95 backdrop-blur-xl rounded-2xl xl:rounded-[3rem] shadow-2xl border border-emerald-500/20">
                    <div className="flex items-center gap-4 xl:gap-6">
                      <div className="relative w-12 h-12 xl:w-16 xl:h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl xl:rounded-2xl flex items-center justify-center text-white shadow-xl flex-shrink-0 group-hover/feature:scale-110 group-hover/feature:rotate-12 transition-transform">
                        <div className="absolute inset-0 bg-emerald-400 rounded-xl xl:rounded-2xl blur opacity-50"></div>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className="relative h-7 w-7 xl:h-10 xl:w-10"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={3}
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-black text-lg xl:text-2xl text-white mb-1 leading-none">
                          Fear-Free Speaking
                        </h4>
                        <p className="text-sm xl:text-base text-slate-300 font-semibold">
                          Expert Tamil teachers guiding you daily
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
