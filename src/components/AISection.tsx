
import React, { useState, useRef, useEffect } from 'react';
import { chatWithGemini } from '../services/geminiService';
import { ChatMessage } from '../utils/types';

const AISection: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Vanakkam! I'm your AI English Mate. How can I help you practice today? You can ask me to translate or explain grammar.", timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showKeyWarning, setShowKeyWarning] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    // scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage: ChatMessage = { role: 'user', text: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    const history = messages.map(msg => ({
      role: msg.role,
      parts: [{ text: msg.text }]
    }));

    const response = await chatWithGemini(input, history);
    
    if (response === "AI_KEY_MISSING") {
      setShowKeyWarning(true);
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: "I'm ready to talk, but I need an API Key to start! Check the instructions to add your Gemini API Key.", 
        timestamp: new Date() 
      }]);
    } else {
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: response || "I'm having a small break. Let's talk in a bit!", 
        timestamp: new Date() 
      }]);
    }
    setIsTyping(false);
  };

  return (
    <section
      id="ai-mate"
      className="py-12 sm:py-16 md:py-20 lg:py-24 bg-slate-900 text-white overflow-hidden relative"
    >
      <div className="absolute top-0 left-0 w-full h-16 sm:h-20 md:h-24 bg-gradient-to-b from-white to-transparent opacity-5"></div>

      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-5 sm:space-y-6 md:space-y-8 order-2 lg:order-1">
            <div className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-blue-500/20 text-blue-400 font-bold text-[10px] sm:text-xs uppercase tracking-wider sm:tracking-widest border border-blue-500/30">
              AI Powered Learning
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight">
              Practice English with AI <br className="hidden sm:block" />
              <span className="text-blue-400">Anytime, Anywhere</span>
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-slate-400 leading-relaxed max-w-full lg:max-w-xl">
              Talk to your AI English Mate. No judgment, no fear. Available 24/7
              to correct your sentences and explain grammar in Tamil.
            </p>

            {showKeyWarning && (
              <div className="bg-amber-500/20 border border-amber-500/50 p-3 sm:p-4 rounded-xl sm:rounded-2xl text-amber-200 text-xs sm:text-sm">
                <p className="font-bold mb-1">⚠️ Setup Required</p>
                <p className="text-[11px] sm:text-sm">
                  To use the AI chat, you need to add your API Key in{" "}
                  <code className="bg-black/30 px-1 rounded text-[10px] sm:text-xs">
                    services/geminiService.ts
                  </code>
                  .
                </p>
              </div>
            )}

            <div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-slate-800 flex items-center justify-center text-blue-400 border border-slate-700 flex-shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 sm:h-6 sm:w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-base sm:text-lg md:text-xl mb-1">
                    24/7 Availability
                  </h4>
                  <p className="text-slate-400 text-xs sm:text-sm">
                    Practice whenever you're free, day or night.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-slate-800 flex items-center justify-center text-green-400 border border-slate-700 flex-shrink-0">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-5 sm:h-6 sm:w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-base sm:text-lg md:text-xl mb-1">
                    Tamil Support
                  </h4>
                  <p className="text-slate-400 text-xs sm:text-sm">
                    Get explanations in simple Tamil analogies.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Chat Interface */}
          <div className="relative order-1 lg:order-2">
            <div className="mx-auto w-full max-w-[320px] sm:max-w-[360px] md:max-w-[380px] h-[500px] sm:h-[550px] md:h-[600px] bg-slate-800 rounded-[2rem] sm:rounded-[2.5rem] md:rounded-[3rem] border-4 sm:border-6 md:border-8 border-slate-700 shadow-2xl overflow-hidden flex flex-col relative z-10">
              {/* Chat Header */}
              <div className="bg-slate-700/50 p-4 sm:p-5 md:p-6 flex items-center justify-between border-b border-white/5">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 gradient-bg rounded-lg sm:rounded-xl flex items-center justify-center text-white font-bold text-sm sm:text-base flex-shrink-0">
                    Y
                  </div>
                  <div>
                    <h5 className="font-bold text-xs sm:text-sm">
                      AI English Mate
                    </h5>
                    <div className="flex items-center gap-1">
                      <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-[9px] sm:text-[10px] text-slate-400 uppercase font-bold tracking-tighter">
                        Online
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="flex-grow overflow-y-auto p-3 sm:p-4 space-y-3 sm:space-y-4 bg-slate-900 scrollbar-hide">
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] p-3 sm:p-4 rounded-xl sm:rounded-2xl text-xs sm:text-sm leading-relaxed ${
                        msg.role === "user"
                          ? "bg-blue-600 text-white rounded-tr-none shadow-lg"
                          : "bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-slate-800 p-3 sm:p-4 rounded-xl sm:rounded-2xl rounded-tl-none border border-slate-700 flex gap-1">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce delay-75"></div>
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce delay-150"></div>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Chat Input */}
              <div className="p-3 sm:p-4 bg-slate-800/50 border-t border-white/5">
                <div className="flex items-center gap-2 bg-slate-900 rounded-xl sm:rounded-2xl p-2 pl-3 sm:pl-4 border border-slate-700 focus-within:border-blue-500 transition-colors">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSend()}
                    placeholder="Type in Tamil or English..."
                    className="flex-grow bg-transparent outline-none text-xs sm:text-sm text-white placeholder:text-slate-500"
                  />
                  <button
                    onClick={handleSend}
                    disabled={isTyping}
                    className="w-9 h-9 sm:w-10 sm:h-10 gradient-bg rounded-lg sm:rounded-xl flex items-center justify-center text-white hover:scale-105 active:scale-95 transition-all disabled:opacity-50 shadow-lg flex-shrink-0"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4 sm:h-5 sm:w-5 rotate-90"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Glow Effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-blue-500/10 blur-[80px] sm:blur-[100px] md:blur-[120px] rounded-full -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AISection;
