import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, Download, Printer, X } from 'lucide-react';

export function Resume() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <section id="resume" className="py-24 relative w-full border-t border-white/5">
        <div className="container mx-auto px-6 md:px-12 flex flex-col items-center">
          <div className="mb-12 text-center">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-orbitron text-3xl md:text-5xl font-bold text-white mb-4"
            >
              RESUME
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-mono text-primary text-sm tracking-widest uppercase"
            >
              // Documentation
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="w-full max-w-3xl glass p-1 rounded-xl border border-white/10 hover:border-primary/30 transition-colors shadow-2xl relative overflow-hidden group"
          >
            {/* Animated background glow */}
            <div className="absolute inset-[-50%] bg-[conic-gradient(from_0deg,transparent_0_340deg,rgba(0,212,255,0.4)_360deg)] animate-spin-slow opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="relative bg-card rounded-lg p-8 sm:p-12 z-10 flex flex-col items-center text-center">
              <h3 className="font-orbitron text-3xl font-black text-white mb-2">CHARMI PATEL</h3>
              <p className="font-mono text-primary text-sm mb-6">Computer Engineering Student | Frontend Developer</p>
              
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-muted-foreground text-sm font-sans mb-10">
                <span>Gujarat, India</span>
                <span>charmipatel6@gmail.com</span>
                <span>github.com/charmipatel12</span>
              </div>

              <div className="w-full max-w-md space-y-4">
                <button 
                  onClick={() => setModalOpen(true)}
                  className="w-full py-4 glass border border-white/10 hover:border-primary/50 text-white font-mono font-bold tracking-widest text-sm flex items-center justify-center gap-3 interactive group transition-all"
                >
                  <Eye size={18} className="group-hover:text-primary transition-colors" />
                  PREVIEW RESUME
                </button>
                
                <a 
                  href="/resume.pdf" 
                  target="_blank"
                  className="w-full py-4 bg-white/5 border border-white/10 hover:border-secondary/50 text-white font-mono font-bold tracking-widest text-sm flex items-center justify-center gap-3 interactive group transition-all"
                >
                  <Download size={18} className="group-hover:text-secondary transition-colors" />
                  DOWNLOAD PDF
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Resume Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="w-full max-w-4xl max-h-[90vh] glass border border-white/20 rounded-xl overflow-hidden flex flex-col relative shadow-[0_0_50px_rgba(0,0,0,0.5)]"
            >
              <div className="flex items-center justify-between p-4 border-b border-white/10 bg-card">
                <span className="font-mono text-primary text-sm tracking-widest">RESUME_VIEWER_v1.0</span>
                <div className="flex gap-2">
                  <button className="p-2 text-muted-foreground hover:text-white interactive" aria-label="Print">
                    <Printer size={18} />
                  </button>
                  <button onClick={() => setModalOpen(false)} className="p-2 text-muted-foreground hover:text-white interactive" aria-label="Close">
                    <X size={18} />
                  </button>
                </div>
              </div>
              
              <div className="flex-1 overflow-y-auto p-8 sm:p-12 bg-[#fafafa] text-black font-sans scrollbar-thin">
                {/* Mock Resume Content for Preview */}
                <div className="max-w-2xl mx-auto space-y-8">
                  <div className="text-center border-b-2 border-black/10 pb-6">
                    <h1 className="text-4xl font-bold mb-2 tracking-tight">CHARMI PATEL</h1>
                    <p className="text-lg text-black/70 mb-2">Computer Engineering Student & Frontend Developer</p>
                    <p className="text-sm text-black/50">Gujarat, India • charmipatel6@gmail.com • github.com/charmipatel12</p>
                  </div>
                  
                  <div>
                    <h2 className="text-xl font-bold mb-3 tracking-wide uppercase">Education</h2>
                    <div className="mb-4">
                      <div className="flex justify-between font-bold">
                        <span>B.Tech in Computer Engineering</span>
                        <span>2025 - Present</span>
                      </div>
                      <p className="text-sm">Gujarat Technological University (GTU)</p>
                    </div>
                    <div>
                      <div className="flex justify-between font-bold">
                        <span>Diploma in Computer Engineering</span>
                        <span>2022 - 2025</span>
                      </div>
                      <p className="text-sm">Gujarat Technological University (GTU)</p>
                    </div>
                  </div>

                  <div>
                    <h2 className="text-xl font-bold mb-3 tracking-wide uppercase">Experience</h2>
                    <div>
                      <div className="flex justify-between font-bold">
                        <span>Frontend Developer Intern (React.js)</span>
                        <span>2024</span>
                      </div>
                      <p className="text-sm mt-1">45-day internship focused on React.js, responsive UI, APIs, and state management.</p>
                    </div>
                  </div>

                  <div>
                    <h2 className="text-xl font-bold mb-3 tracking-wide uppercase">Technical Skills</h2>
                    <p className="text-sm"><strong>Languages:</strong> JavaScript, TypeScript, Python, Java, C++, HTML5, CSS3</p>
                    <p className="text-sm mt-1"><strong>Technologies:</strong> React.js, Next.js, Node.js, Express.js, MongoDB, MySQL, Three.js</p>
                    <p className="text-sm mt-1"><strong>Tools:</strong> Git, GitHub, Framer Motion, GSAP, Tailwind CSS</p>
                  </div>

                  <div>
                    <h2 className="text-xl font-bold mb-3 tracking-wide uppercase">Projects</h2>
                    <ul className="list-disc pl-5 text-sm space-y-2">
                      <li><strong>GENESIS:</strong> Cinematic storytelling experience visualizing universe evolution (Canvas, JS)</li>
                      <li><strong>Sky Veil Dreamscape:</strong> Premium animated landing page with immersive visuals</li>
                      <li><strong>Flower Artist AI:</strong> AI-inspired web experience with modern UI/UX</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h2 className="text-xl font-bold mb-3 tracking-wide uppercase">Certifications</h2>
                    <ul className="list-disc pl-5 text-sm space-y-1">
                      <li>Microsoft Azure (FICE & Microsoft Learn)</li>
                      <li>Deloitte Cyber Job Simulation</li>
                      <li>Google Gemini Certified Student</li>
                      <li>TATA Cybersecurity Analyst</li>
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
