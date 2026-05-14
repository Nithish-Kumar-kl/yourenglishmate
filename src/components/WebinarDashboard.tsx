import { useState, useEffect } from "react";

const learnItems = [
  { num: "01", icon: "🗣️", text: "Easy Speaking Technique — Start talking without fear" },
  { num: "02", icon: "⚡", text: "Fluency Building — Think & speak in English naturally" },
  { num: "03", icon: "💪", text: "Confidence Building — Overcome your hesitation forever" },
];

const Logo: React.FC = () => (
  <svg width="120" height="120" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M20 35C20 32.2386 22.2386 30 25 30H75C77.7614 30 80 32.2386 80 35V65C80 67.7614 77.7614 70 75 70H55L45 80V70H25C22.2386 70 20 67.7614 20 65V35Z" fill="#1e40af" />
    <path d="M30 40H70V60H30V40Z" fill="#3b82f6" fillOpacity="0.8" />
    <circle cx="50" cy="50" r="15" fill="white" />
    <text x="50" y="56" fontSize="20" fontWeight="bold" fill="#1e40af" textAnchor="middle" fontFamily="Arial">e</text>
  </svg>
);

function getNextSunday() {
  const now = new Date();
  const day = now.getDay();
  const daysUntilSunday = day === 0 ? 7 : 7 - day;
  const next = new Date(now);
  next.setDate(now.getDate() + daysUntilSunday);
  next.setHours(10, 0, 0, 0); // 10 AM
  return next;
}

function useCountdown(target: Date) {
  const calc = () => {
    const diff = Math.max(0, target.getTime() - Date.now());
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
      seconds: Math.floor((diff % 60000) / 1000),
    };
  };
  const [t, setT] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000);
    return () => clearInterval(id);
  }, []);
  return t;
}

const WebinarDashboard: React.FC = () => {
  const [joined, setJoined] = useState(false);
  const target = getNextSunday();
  const { days, hours, minutes, seconds } = useCountdown(target);
  const whatsappLink = "https://chat.whatsapp.com/Jk7Qus8TFgpD01yIqyWCND";

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="min-h-screen w-full bg-black text-white font-plusJakarta flex items-center justify-center px-4 py-8 relative overflow-x-hidden">

      {/* Background grid only on desktop */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[length:48px_48px]" />
      </div>

      {/* Split layout */}
      <div className="w-full max-w-6xl lg:grid lg:grid-cols-2 lg:gap-8">

        {/* Left: Webinar Info */}
        <div className="space-y-3 lg:space-y-6 animate-slideUp">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/30 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-red-400 animate-fadeIn">
              <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
              Live Webinar
            </div>
            <div className="inline-flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full px-3 py-1.5 text-xs font-bold text-emerald-400 tracking-wide">
              ✦ 100% Free
            </div>
          </div>

          <div className="flex items-center gap-3.5" onClick={() => window.location.href = '/'}>
            <Logo />
            <div>
              <div className="text-md lg:text-lg font-extrabold text-slate-100">YourEnglishMate</div>
              <div className="text-xs text-slate-400 mt-1 font-medium">Learn Spoken English Through Tamil</div>
            </div>
          </div>

          <div>
            <div className="text-xs text-center lg:text-left font-bold uppercase tracking-widest text-indigo-400 mb-2">Upcoming Free Session</div>
            <div className="font-poppins text-center lg:text-left text-lg lg:text-[clamp(26px,5.5vw,34px)] font-black text-slate-50 leading-tight tracking-tight">
              Speak English<br />
              <span className="bg-gradient-to-r from-indigo-400 to-emerald-400 bg-clip-text text-transparent">
                Fluently & Boldly
              </span>
            </div>
            <p className="text-center lg:text-left font-notoTamil text-xs lg:text-sm text-slate-400 mt-3">
              தமிழில் கத்துக்கணும்னா? இதுதான் உங்களுக்கான webinar! 🎯
            </p>
          </div>

          {/* Countdown */}
          <div className="bg-indigo-500/10 border border-indigo-500/30 rounded-xl p-5 text-center mt-5">
            <div className="text-xs font-bold uppercase tracking-widest text-indigo-400 mb-3">⏳ Next session starts in</div>
            <div className="flex justify-center gap-2">
              {[
                { num: pad(days), label: "Days" },
                { num: pad(hours), label: "Hours" },
                { num: pad(minutes), label: "Mins" },
                { num: pad(seconds), label: "Secs" },
              ].map((unit, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="font-poppins text-2xl font-black text-slate-200 bg-white/5 border border-white/10 rounded-md px-2 py-1 min-w-[44px] text-center">
                    {unit.num}
                  </div>
                  <div className="text-[10px] font-semibold text-slate-500 uppercase mt-1">{unit.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile CTA Button */}
          <span className="block text-2xl mb-1 animate-bounce lg:hidden text-center">👇</span>
          <p className="font-notoTamil text-xs lg:text-sm text-center lg:text-left text-slate-400 leading-relaxed lg:hidden">
            கீழே உள்ள button-ஐ click பண்ணி<br />
            உடனே WhatsApp Community-ல் join ஆங்க!
          </p>
          <a
            className="lg:hidden mt-4 w-full flex items-center justify-center gap-2 px-7 py-4 bg-gradient-to-br from-emerald-400 to-emerald-700 rounded-xl text-white font-plusJakarta font-extrabold text-base shadow-lg hover:brightness-110 transition relative overflow-hidden"
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setJoined(true)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="currentColor" viewBox="0 0 16 16">
              <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.06 3.973L0 16l4.104-1.076a7.863 7.863 0 0 0 3.88.998h.001c4.368 0 7.926-3.558 7.93-7.93a7.897 7.897 0 0 0-2.313-5.668zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
            </svg>
            {joined ? "Welcome! See you Sunday 🎉" : "Join WhatsApp Community"}
            {!joined && <span className="text-lg hover:scale-110 transition-transform duration-200">→</span>}
          </a>

          {/* Learn Items */}
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-slate-600 mb-3 mt-5">What you'll learn</div>
            <div className="flex flex-col gap-2">
              {learnItems.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-lg px-4 py-3 hover:bg-indigo-500/10 hover:border-indigo-500/40 transition"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-indigo-500/20 to-violet-500/20 border border-indigo-500/30 rounded-md flex items-center justify-center text-xs font-extrabold text-indigo-300">
                    {item.num}
                  </div>
                  <span className="text-lg">{item.icon}</span>
                  <div className="text-sm font-semibold text-slate-200">{item.text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: CTA Section (desktop only) */}
        <div className="flex flex-col items-center justify-center text-center space-y-6 mt-10 lg:mt-0 animate-fadeIn">
          {/* Hero Image (desktop only) */}
          <img
            src="webinar_logo.jfif"
            alt="Community Learning"
            className="hidden lg:block w-48 h-48 rounded-xl border border-white/10 object-cover shadow-lg animate-fadeIn hover:scale-105 transition-transform duration-500"
          />

          <span className="block text-2xl mb-1 animate-bounce hidden lg:block">👇</span>
          <p className="font-notoTamil text-sm text-slate-400 leading-relaxed hidden lg:block">
            கீழே உள்ள button-ஐ click பண்ணி<br />
            உடனே WhatsApp Community-ல் join ஆங்க!
          </p>

          {/* CTA Button (desktop only) */}
          <a
            className="hidden lg:flex w-full items-center justify-center gap-2 px-7 py-4 bg-gradient-to-br from-emerald-400 to-emerald-700 rounded-xl text-white font-plusJakarta font-extrabold text-base shadow-lg hover:brightness-110 transition relative overflow-hidden"
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setJoined(true)}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" fill="currentColor" viewBox="0 0 16 16">
              <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.06 3.973L0 16l4.104-1.076a7.863 7.863 0 0 0 3.88.998h.001c4.368 0 7.926-3.558 7.93-7.93a7.897 7.897 0 0 0-2.313-5.668zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z" />
            </svg>
            {joined ? "Welcome! See you Sunday 🎉" : "Join WhatsApp Community"}
            {!joined && <span className="text-lg hover:scale-110 transition-transform duration-200">→</span>}
          </a>

          {/* Footer */}
          <div className="text-xs text-slate-500 flex items-center justify-center gap-3 flex-wrap mt-6 animate-fadeIn">
            <span className="flex items-center gap-1">🔒 No spam</span>
            <span className="flex items-center gap-1">✦ Free forever</span>
            <span className="flex items-center gap-1">❌ Leave anytime</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default WebinarDashboard;

