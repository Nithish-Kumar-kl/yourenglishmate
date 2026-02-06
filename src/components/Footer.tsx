
import React from 'react';
import { BUSINESS_CONFIG } from '../utils/constants';

const Footer: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Calculate offset for the fixed header
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-white border-t border-slate-200 pt-8 md:pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 mb-8 md:mb-16">
          {/* Logo and About Section */}
          <div className="md:col-span-2 space-y-4 md:space-y-6">
            <div className="flex items-center gap-2 md:gap-3">
              <svg
                width="32"
                height="32"
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="md:w-10 md:h-10 flex-shrink-0"
              >
                <path
                  d="M20 35C20 32.2386 22.2386 30 25 30H75C77.7614 30 80 32.2386 80 35V65C80 67.7614 77.7614 70 75 70H55L45 80V70H25C22.2386 70 20 67.7614 20 65V35Z"
                  fill="#1e40af"
                />
                <path
                  d="M30 40H70V60H30V40Z"
                  fill="#3b82f6"
                  fillOpacity="0.8"
                />
                <circle cx="50" cy="50" r="15" fill="white" />
                <text
                  x="50"
                  y="56"
                  fontSize="20"
                  fontWeight="bold"
                  fill="#1e40af"
                  textAnchor="middle"
                  fontFamily="Arial"
                >
                  e
                </text>
              </svg>
              <h1 className="font-bold text-xl md:text-2xl text-slate-900">
                {BUSINESS_CONFIG.name}
              </h1>
            </div>

            <div className="space-y-3 md:space-y-4">
              <h4 className="font-bold text-blue-600 uppercase tracking-widest text-xs md:text-sm">
                About YourEnglishMate
              </h4>
              <p className="text-slate-600 text-sm md:text-base max-w-full md:max-w-sm leading-relaxed">
                We are a dedicated community helping Tamil speakers master
                English. Our mission is to remove the fear of speaking and
                empower everyone to communicate globally with confidence.
              </p>
            </div>

            <div className="space-y-3 md:space-y-4">
              <h4 className="font-bold text-slate-900 text-xs md:text-sm">
                Follow our daily tips:
              </h4>
              <div className="flex flex-wrap gap-3 md:gap-4">
                <a
                  href={BUSINESS_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white px-3 md:px-4 py-2 rounded-xl shadow-lg hover:scale-105 transition-all font-bold text-xs md:text-sm"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    fill="currentColor"
                    viewBox="0 0 16 16"
                    className="md:w-[18px] md:h-[18px] flex-shrink-0"
                  >
                    <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.9 3.9 0 0 0-1.417.923A3.9 3.9 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.9 3.9 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.9 3.9 0 0 0-.923-1.417A3.9 3.9 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0zm-.003 1.44c2.144 0 2.396.008 3.243.047.784.036 1.21.166 1.494.276.377.146.647.32.93.603.283.282.456.551.602.928.11.284.24.71.276 1.494.039.847.047 1.099.047 3.243s-.008 2.396-.047 3.243c-.036.784-.166 1.21-.276 1.494-.146.377-.32.647-.603.929-.282.283-.551.456-.928.602-.284.11-.71.24-1.494.276-.847.039-1.099.047-3.243.047s-2.396-.008-3.243-.047c-.784-.036-1.21-.166-1.494-.276a2.47 2.47 0 0 1-.929-.602 2.47 2.47 0 0 1-.602-.928c-.11-.284-.24-.71-.276-1.494-.039-.847-.047-1.099-.047-3.243s.008-2.396.047-3.243c.036-.784.166-1.21.276-1.494.146-.377.32-.647.603-.929.282-.283.551-.456.928-.602.284-.11.71-.24 1.494-.276.847-.039 1.099-.047 3.243-.047ZM12.127 3.012a.946.946 0 1 0 0 1.892.946.946 0 0 0 0-1.892ZM8 3.891a4.11 4.11 0 1 0 0 8.22 4.11 4.11 0 0 0 0-8.22ZM8 10.68a2.569 2.569 0 1 1 0-5.138 2.569 2.569 0 0 1 0 5.138z" />
                  </svg>
                  <span className="whitespace-nowrap">Instagram</span>
                </a>
                <a
                  href={BUSINESS_CONFIG.social.facebook}
                  target="_blank"
                  className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all shadow-sm flex-shrink-0"
                >
                  <span className="capitalize text-[10px] font-black font-sans">
                    f
                  </span>
                </a>
                <a
                  href={BUSINESS_CONFIG.social.youtube}
                  target="_blank"
                  className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-red-50 flex items-center justify-center text-red-600 hover:bg-red-600 hover:text-white transition-all shadow-sm flex-shrink-0"
                >
                  <span className="capitalize text-[10px] font-black font-sans">
                    y
                  </span>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-slate-900 mb-4 md:mb-6 uppercase tracking-wider text-xs md:text-sm">
              Quick Links
            </h4>
            <ul className="space-y-3 md:space-y-4">
              {["Home", "Why Us", "Courses", "AI Mate", "Level Test"].map(
                (link) => (
                  <li key={link}>
                    <button
                      onClick={() =>
                        scrollToSection(link.toLowerCase().replace(" ", "-"))
                      }
                      className="text-slate-600 hover:text-blue-600 transition-colors font-medium text-left text-sm md:text-base"
                    >
                      {link}
                    </button>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="font-bold text-slate-900 mb-4 md:mb-6 uppercase tracking-wider text-xs md:text-sm">
              Contact Us
            </h4>
            <ul className="space-y-3 md:space-y-4 text-slate-600 font-medium text-sm md:text-base">
              <li className="flex items-start md:items-center gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors flex-shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <span className="break-all">
                  +{BUSINESS_CONFIG.whatsappNumber}
                </span>
              </li>
              <li className="flex items-start md:items-center gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors flex-shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <span className="break-all">
                  yourenglishmateofficial@gmail.com
                </span>
              </li>
              <li className="flex items-start md:items-center gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-600 group-hover:bg-slate-600 group-hover:text-white transition-colors flex-shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <span>Tamil Nadu, India</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 md:pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs md:text-sm text-slate-500 font-medium">
          <p className="text-center md:text-left">
            © {new Date().getFullYear()} {BUSINESS_CONFIG.name}. All rights
            reserved.
          </p>
          <div className="flex gap-4 md:gap-6">
            <a href="#" className="hover:text-blue-600 whitespace-nowrap">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-blue-600 whitespace-nowrap">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
