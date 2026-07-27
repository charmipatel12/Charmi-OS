import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative w-full border-t border-white/10 pt-20 pb-8 overflow-hidden bg-background">
      {/* Decorative background element */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-primary/5 rounded-[100%] blur-3xl pointer-events-none"></div>
      
      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center text-center">
        
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-orbitron text-4xl md:text-6xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-white/80 to-white/20 mb-6 tracking-tighter"
        >
          CHARMI PATEL
        </motion.h2>
        
        <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 font-mono text-xs sm:text-sm text-primary mb-12 uppercase tracking-widest">
          <span>Computer Engineering Student</span>
          <span className="hidden sm:inline text-white/20">•</span>
          <span>Frontend Developer</span>
          <span className="hidden sm:inline text-white/20">•</span>
          <span>Creative UI Engineer</span>
        </div>

        <div className="flex gap-6 mb-16">
          <a href="https://github.com/charmipatel12" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-white transition-colors interactive">
            <Github size={24} />
          </a>
          <a href="https://www.linkedin.com/in/charmipatel12" target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-white transition-colors interactive">
            <Linkedin size={24} />
          </a>
          <a href="mailto:charmipatel6@gmail.com" className="text-muted-foreground hover:text-white transition-colors interactive">
            <Mail size={24} />
          </a>
        </div>

        <div className="w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8"></div>

        <div className="flex flex-col md:flex-row items-center justify-between w-full font-sans text-xs text-muted-foreground space-y-4 md:space-y-0">
          <p>© 2024 Charmi Patel. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <span className="text-red-500">♥</span> using React, Three.js & Framer Motion
          </p>
          <p>Designed & Developed by Charmi Patel</p>
        </div>
      </div>
      
      {/* Absolute thin glowing line at very bottom */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent shadow-[0_0_10px_#00D4FF]"></div>
    </footer>
  );
}
