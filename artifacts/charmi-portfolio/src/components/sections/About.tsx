import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

function Counter({ end, label, inView }: { end: number, label: string, inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView) {
      let start = 0;
      const duration = 2000; // 2 seconds
      const increment = end / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);
      
      return () => clearInterval(timer);
    }
  }, [inView, end]);

  return (
    <div className="flex flex-col">
      <div className="font-orbitron text-4xl font-bold text-primary mb-1 shadow-primary/20 drop-shadow-md">
        {count}+
      </div>
      <div className="font-mono text-xs text-muted-foreground uppercase tracking-wider">{label}</div>
    </div>
  );
}

export function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const tags = [
    "Frontend Development", "Creative Coding", "Artificial Intelligence", 
    "UI/UX", "Three.js", "Canvas Animations", "Responsive Design"
  ];

  return (
    <section id="about" ref={sectionRef} className="py-24 relative w-full border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Avatar Side */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative w-[300px] h-[350px] flex items-center justify-center group">
              {/* Corner brackets */}
              <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-primary/50 group-hover:border-primary transition-colors"></div>
              <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-primary/50 group-hover:border-primary transition-colors"></div>
              <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-primary/50 group-hover:border-primary transition-colors"></div>
              <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-primary/50 group-hover:border-primary transition-colors"></div>
              
              {/* Hexagon shape framing abstract avatar */}
              <div className="relative w-[260px] h-[300px] clip-hexagon bg-card border border-white/5 overflow-hidden glass flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 z-0 mix-blend-overlay"></div>
                
                {/* Abstract shapes representing identity */}
                <div className="relative z-10 w-full h-full flex flex-col items-center justify-center opacity-80">
                  <div className="w-20 h-20 rounded-full border-2 border-primary/80 absolute top-16 shadow-[0_0_15px_rgba(0,212,255,0.5)]"></div>
                  <div className="w-32 h-16 border-t-2 border-secondary/80 absolute bottom-24 rounded-[100%] shadow-[0_0_15px_rgba(124,58,237,0.5)]"></div>
                  <div className="w-1 h-full bg-gradient-to-b from-transparent via-primary/30 to-transparent absolute"></div>
                </div>

                {/* Scanline */}
                <div className="absolute top-0 left-0 w-full h-[2px] bg-primary shadow-[0_0_10px_#00D4FF] z-20 animate-scanline"></div>
              </div>
            </div>
          </div>

          {/* Data Side */}
          <div className="lg:col-span-7">
            <div className="glass p-8 rounded-xl border border-white/10 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-secondary to-transparent"></div>
              
              <h2 className="font-mono text-sm tracking-widest text-primary mb-6 flex items-center gap-2">
                <span className="w-2 h-2 bg-primary animate-pulse"></span>
                PROFILE DATA
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 font-mono text-sm text-muted-foreground mb-8">
                <div><span className="text-white/40">Name:</span> Charmi Patel</div>
                <div className="flex items-center gap-2">
                  <span className="text-white/40">Status:</span> 
                  <span className="text-accent flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse"></span>
                    ACTIVE
                  </span>
                </div>
                <div><span className="text-white/40">Role:</span> Computer Eng. Student</div>
                <div><span className="text-white/40">Spec:</span> Frontend Dev</div>
                <div><span className="text-white/40">Loc:</span> India, Gujarat</div>
                <div><span className="text-white/40">Uni:</span> GTU</div>
              </div>

              <div className="font-sans text-lg text-white/90 leading-relaxed mb-8 border-l-2 border-primary/30 pl-4">
                "Building immersive interactive web experiences using modern frontend technologies, animations, and AI-assisted development."
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-10">
                <Counter end={10} label="Projects" inView={isInView} />
                <Counter end={6} label="Certs" inView={isInView} />
                <Counter end={20} label="Techs" inView={isInView} />
                <Counter end={3} label="Deploys" inView={isInView} />
              </div>

              <div className="flex flex-wrap gap-2">
                {tags.map((tag, i) => (
                  <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-mono text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors cursor-default">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      
      {/* Custom hexagon utility just for this component */}
      <style>{`
        .clip-hexagon {
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
        }
      `}</style>
    </section>
  );
}
