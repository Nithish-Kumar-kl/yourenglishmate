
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

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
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
    <section id="ai-mate" className="py-24 bg-slate-900 text-white overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-b from-white to-transparent opacity-5"></div>
      
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-block px-4 py-1 rounded-full bg-blue-500/20 text-blue-400 font-bold text-xs uppercase tracking-widest border border-blue-500/30">
              AI Powered Learning
            </div>
            
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
              Practice English with AI <br/>
              <span className="text-blue-400">Anytime, Anywhere</span>
            </h2>
            
            <p className="text-lg text-slate-400 leading-relaxed max-w-xl">
              Talk to your AI English Mate. No judgment, no fear. Available 24/7 to correct your sentences and explain grammar in Tamil.
            </p>

            {showKeyWarning && (
              <div className="bg-amber-500/20 border border-amber-500/50 p-4 rounded-2xl text-amber-200 text-sm">
                <p className="font-bold mb-1">⚠️ Setup Required</p>
                To use the AI chat, you need to add your API Key in <code className="bg-black/30 px-1 rounded">services/geminiService.ts</code>.
              </div>
            )}

            <div className="flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-blue-400 border border-slate-700">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-xl">24/7 Availability</h4>
                  <p className="text-slate-400 text-sm">Practice whenever you're free, day or night.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 flex items-center justify-center text-green-400 border border-slate-700">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-xl">Tamil Support</h4>
                  <p className="text-slate-400 text-sm">Get explanations in simple Tamil analogies.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="mx-auto w-full max-w-[380px] h-[600px] bg-slate-800 rounded-[3rem] border-8 border-slate-700 shadow-2xl overflow-hidden flex flex-col relative z-10">
              <div className="bg-slate-700/50 p-6 flex items-center justify-between border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center text-white font-bold">Y</div>
                  <div>
                    <h5 className="font-bold text-sm">AI English Mate</h5>
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">Online</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-slate-900 scrollbar-hide">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] p-4 rounded-2xl text-sm ${
                      msg.role === 'user' 
                        ? 'bg-blue-600 text-white rounded-tr-none shadow-lg' 
                        : 'bg-slate-800 text-slate-200 rounded-tl-none border border-slate-700'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-slate-800 p-4 rounded-2xl rounded-tl-none border border-slate-700 flex gap-1">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce delay-75"></div>
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce delay-150"></div>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              <div className="p-4 bg-slate-800/50 border-t border-white/5">
                <div className="flex items-center gap-2 bg-slate-900 rounded-2xl p-2 pl-4 border border-slate-700 focus-within:border-blue-500 transition-colors">
                  <input 
                    type="text" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Type in Tamil or English..." 
                    className="flex-grow bg-transparent outline-none text-sm text-white"
                  />
                  <button 
                    onClick={handleSend}
                    disabled={isTyping}
                    className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center text-white hover:scale-105 active:scale-95 transition-all disabled:opacity-50 shadow-lg"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 rotate-90" viewBox="0 0 20 20" fill="currentColor">
                      <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[110%] h-[110%] bg-blue-500/10 blur-[120px] rounded-full -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AISection;
