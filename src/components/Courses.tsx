
import React from 'react';
import { COURSES, BUSINESS_CONFIG } from '../utils/constants';
import { redirectToWhatsApp } from '../services/whatsappService';

const Courses: React.FC = () => {
  return (
    <section
      id="courses"
      className="py-12 sm:py-16 md:py-20 lg:py-24 bg-slate-50"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-8 sm:mb-12 md:mb-16 gap-4 sm:gap-6 text-center md:text-left">
          <div className="max-w-full md:max-w-2xl">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-3 sm:mb-4 leading-tight">
              Explore Our Courses
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-slate-600 px-4 sm:px-0">
              Tailored learning paths based on your current proficiency level.
              Not sure where you fit? Take our level test.
            </p>
          </div>
          <button
            onClick={() =>
              document.getElementById("level-test")?.scrollIntoView()
            }
            className="text-blue-600 font-bold text-sm sm:text-base border-b-2 border-blue-600 pb-1 hover:text-blue-700 transition-colors whitespace-nowrap"
          >
            Not sure? Check your level
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
          {COURSES.map((course) => (
            <div
              key={course.id}
              className={`bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 border-2 ${course.accent} shadow-xl hover:shadow-2xl transition-all flex flex-col`}
            >
              <div
                className={`w-12 h-12 sm:w-14 sm:h-14 ${course.color} rounded-xl sm:rounded-2xl mb-4 sm:mb-5 md:mb-6 flex items-center justify-center text-white shadow-lg flex-shrink-0`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                  />
                </svg>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2 sm:mb-3 leading-tight">
                {course.name}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 mb-4 sm:mb-5 flex-grow leading-relaxed">
                {course.description}
              </p>

              <div className="bg-slate-50 rounded-xl p-3 sm:p-4 mb-5 sm:mb-6 md:mb-8">
                <span className="text-[10px] sm:text-xs font-bold uppercase text-slate-400 block mb-1 tracking-wider">
                  Target Learners
                </span>
                <p className="text-xs sm:text-sm font-semibold text-slate-700 leading-snug">
                  {course.target}
                </p>
              </div>

              <button
                onClick={() =>
                  redirectToWhatsApp(BUSINESS_CONFIG.levelTestMessage)
                }
                className={`w-full py-3 sm:py-3.5 md:py-4 rounded-xl font-bold text-white text-sm sm:text-base shadow-md hover:scale-[1.02] active:scale-[0.98] transition-all ${course.color}`}
              >
                Attend Level Test
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
