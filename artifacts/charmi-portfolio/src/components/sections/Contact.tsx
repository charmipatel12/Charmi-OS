import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Github, Linkedin, Mail, MapPin } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      console.log('Form submitted:', formData);
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="contact" className="py-24 relative w-full border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-orbitron text-3xl md:text-5xl font-bold text-white mb-4"
          >
            INITIATE CONTACT
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-mono text-primary text-sm tracking-widest uppercase"
          >
            // Open Comm Channel
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto items-stretch">
          
          {/* Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-xl p-8 border border-white/10 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-orbitron text-2xl font-bold text-white mb-6 leading-relaxed">
                Let's build something <span className="text-primary">extraordinary</span> together.
              </h3>
              
              <div className="space-y-6 font-mono text-sm text-muted-foreground mt-12">
                <div className="flex items-center gap-4 group cursor-default">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-primary group-hover:text-primary transition-all">
                    <MapPin size={18} />
                  </div>
                  <span>India, Gujarat</span>
                </div>
                
                <a href="mailto:charmipatel6@gmail.com" className="flex items-center gap-4 group interactive w-fit">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-primary group-hover:text-primary transition-all shadow-[0_0_0_rgba(0,212,255,0)] group-hover:shadow-[0_0_15px_rgba(0,212,255,0.4)]">
                    <Mail size={18} />
                  </div>
                  <span className="group-hover:text-white transition-colors">charmipatel6@gmail.com</span>
                </a>
              </div>
            </div>

            <div className="mt-16 flex gap-4">
              <a href="https://github.com/charmipatel12" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center hover:border-primary hover:text-primary hover:scale-110 transition-all interactive group">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/charmipatel12" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full glass border border-white/10 flex items-center justify-center hover:border-primary hover:text-primary hover:scale-110 transition-all interactive group">
                <Linkedin size={20} />
              </a>
            </div>
          </motion.div>

          {/* Terminal Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#0D1117] rounded-xl p-8 border border-white/10 relative overflow-hidden font-mono text-sm"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent"></div>
            
            <div className="flex items-center gap-2 mb-8 text-muted-foreground border-b border-white/5 pb-4">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <span className="ml-2">guest@charmios:~/contact$</span>
              <span className="blinking-cursor text-white">_</span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {[
                { name: 'name', type: 'text', label: 'NAME' },
                { name: 'email', type: 'email', label: 'EMAIL' },
                { name: 'subject', type: 'text', label: 'SUBJECT' }
              ].map((field) => (
                <div key={field.name} className="relative group flex items-end">
                  <span className="text-primary mr-2 mb-2">{">"}</span>
                  <div className="flex-1 relative">
                    <input
                      type={field.type}
                      name={field.name}
                      id={field.name}
                      required
                      value={formData[field.name as keyof typeof formData]}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-white/20 focus:border-primary text-white py-2 outline-none transition-colors peer"
                      placeholder=" "
                    />
                    <label 
                      htmlFor={field.name}
                      className="absolute left-0 top-2 text-muted-foreground transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:text-primary peer-valid:-top-4 peer-valid:text-xs peer-valid:text-white/50"
                    >
                      {field.label}
                    </label>
                  </div>
                </div>
              ))}

              <div className="relative group flex items-start">
                <span className="text-primary mr-2 mt-2">{">"}</span>
                <div className="flex-1 relative mt-2">
                  <textarea
                    name="message"
                    id="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-transparent border border-white/20 focus:border-primary rounded p-2 text-white outline-none transition-colors peer resize-none"
                    placeholder=" "
                  ></textarea>
                  <label 
                    htmlFor="message"
                    className="absolute left-2 top-2 text-muted-foreground transition-all peer-focus:-top-6 peer-focus:-left-0 peer-focus:text-xs peer-focus:text-primary peer-valid:-top-6 peer-valid:-left-0 peer-valid:text-xs peer-valid:text-white/50"
                  >
                    MESSAGE_PAYLOAD
                  </label>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  disabled={status !== 'idle'}
                  className="group relative px-6 py-3 bg-primary/10 hover:bg-primary/20 border border-primary/50 text-primary font-bold tracking-widest text-xs transition-all overflow-hidden interactive disabled:opacity-50 flex items-center gap-2"
                >
                  {status === 'idle' && (
                    <>
                      <span>EXECUTE.SEND</span>
                      <Send size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                  {status === 'submitting' && <span className="animate-pulse">TRANSMITTING...</span>}
                  {status === 'success' && <span className="text-accent">DELIVERED</span>}
                  
                  {/* Glitch effect on hover */}
                  <div className="absolute inset-0 bg-primary/20 -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-[-20deg]" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
