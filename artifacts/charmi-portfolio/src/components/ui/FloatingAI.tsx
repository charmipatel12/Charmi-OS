import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BrainCircuit, X, ChevronRight, Terminal } from 'lucide-react';

export function FloatingAI() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'ai' | 'user'; text: string; id: number }[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      addAiMessage("Hello. I am CHARMI AI. How can I assist you with Charmi's profile?");
    }
  }, [isOpen, messages.length]);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const addAiMessage = (text: string) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [...prev, { role: 'ai', text, id: Date.now() }]);
      setIsTyping(false);
    }, 1000);
  };

  const handleCommand = (cmd: string, response: string) => {
    setMessages((prev) => [...prev, { role: 'user', text: cmd, id: Date.now() }]);
    addAiMessage(response);
  };

  const commands = [
    { label: "Tell me about Charmi", response: "Charmi Patel is a Computer Engineering student at GTU and a passionate Frontend Developer specializing in immersive web experiences, React, and modern UI/UX." },
    { label: "Show projects", response: "She has built over 10+ projects including GENESIS, Sky Veil Dreamscape, and Luminous Waves. Check out the Featured Projects section." },
    { label: "Show certifications", response: "Charmi holds certifications from Microsoft Azure, Deloitte, Google Gemini, and TATA. You can view them in the Certifications section." },
    { label: "Contact", response: "You can reach her at charmipatel6@gmail.com or via the Contact section below." }
  ];

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="absolute bottom-16 right-0 w-[340px] max-w-[calc(100vw-3rem)] glass rounded-xl border border-primary/20 shadow-[0_0_30px_rgba(0,212,255,0.1)] overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="bg-card border-b border-white/5 p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BrainCircuit className="text-primary w-5 h-5" />
                  <span className="font-orbitron text-sm font-semibold text-white tracking-wider">CHARMI AI</span>
                </div>
                <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-white transition-colors">
                  <X size={18} />
                </button>
              </div>

              {/* Chat Area */}
              <div className="flex-1 min-h-[250px] max-h-[300px] overflow-y-auto p-4 space-y-4 scrollbar-thin">
                {messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] rounded-lg p-3 text-sm font-sans ${
                      msg.role === 'user' 
                        ? 'bg-primary/20 text-white border border-primary/30 rounded-br-none' 
                        : 'bg-card border border-white/10 text-muted-foreground rounded-bl-none'
                    }`}>
                      {msg.role === 'ai' && <Terminal className="w-3 h-3 text-primary inline mr-2 -mt-0.5" />}
                      {msg.text}
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-card border border-white/10 rounded-lg p-3 rounded-bl-none">
                      <div className="flex gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:-0.3s]"></span>
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce [animation-delay:-0.15s]"></span>
                        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-bounce"></span>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Commands */}
              <div className="p-3 bg-card/50 border-t border-white/5">
                <p className="text-xs text-muted-foreground mb-2 font-mono">AVAILABLE COMMANDS:</p>
                <div className="flex flex-wrap gap-2">
                  {commands.map((cmd, i) => (
                    <button
                      key={i}
                      onClick={() => handleCommand(cmd.label, cmd.response)}
                      disabled={isTyping}
                      className="text-xs font-mono bg-white/5 hover:bg-primary/20 hover:text-primary border border-white/10 hover:border-primary/50 text-muted-foreground rounded px-2 py-1 transition-all flex items-center gap-1 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <ChevronRight size={12} />
                      {cmd.label}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full glass border border-primary/30 flex items-center justify-center text-primary shadow-[0_0_20px_rgba(0,212,255,0.3)] hover:scale-110 hover:shadow-[0_0_30px_rgba(0,212,255,0.5)] transition-all duration-300 relative group"
        >
          <div className="absolute inset-0 rounded-full border border-primary animate-[pulse-ring_2s_infinite]"></div>
          <BrainCircuit className="w-6 h-6 group-hover:animate-pulse" />
        </button>
      </div>
    </>
  );
}
