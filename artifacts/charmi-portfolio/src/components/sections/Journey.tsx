import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const MILESTONES = [
  {
    year: "2022",
    title: "The Beginning",
    description: "Passed 10th Standard — Started the journey toward Computer Engineering.",
    isFuture: false
  },
  {
    year: "2022-2025",
    title: "Diploma in Computer Engineering",
    description: "Completed Diploma in Computer Engineering under Gujarat Technological University (GTU). Developed strong foundations in programming, databases, networking, and software development.",
    isFuture: false
  },
  {
    year: "2024",
    title: "React.js Internship",
    description: "Successfully completed a 45-day internship focused on React.js. Worked with components, routing, APIs, state management, responsive UI, and frontend development best practices.",
    isFuture: false
  },
  {
    year: "2025-Present",
    title: "B.Tech in Computer Engineering",
    description: "Currently pursuing B.Tech in Computer Engineering under GTU. Continuously learning advanced frontend development, backend technologies, cloud computing, and AI.",
    isFuture: false
  },
  {
    year: "Future ✦",
    title: "Next Opportunity",
    description: "Open to Internship and Full-Time Software Development Opportunities.",
    isFuture: true
  }
];

export function Journey() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const lineHeight = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  return (
    <section id="journey" className="py-24 relative w-full border-t border-white/5" ref={containerRef}>
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-20 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-orbitron text-3xl md:text-5xl font-bold text-white mb-4"
          >
            MY JOURNEY
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-mono text-primary text-sm tracking-widest uppercase"
          >
            // Milestones in the Timeline
          </motion.p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Central Spine */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/5 -translate-x-1/2 rounded-full overflow-hidden">
            <motion.div 
              className="w-full bg-gradient-to-b from-secondary via-primary to-accent"
              style={{ height: lineHeight, originY: 0 }}
            />
          </div>

          <div className="space-y-12">
            {MILESTONES.map((milestone, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className="relative flex flex-col md:flex-row items-center w-full">
                  {/* Timeline Node/Planet */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-background border-2 border-primary z-10 -translate-x-1/2 shadow-[0_0_15px_rgba(0,212,255,0.8)]">
                    {milestone.isFuture && (
                      <div className="absolute inset-[-4px] rounded-full border border-accent animate-[pulse-ring_2s_infinite]"></div>
                    )}
                  </div>

                  {/* Card Content */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, type: "spring", bounce: 0.4 }}
                    className={`w-full md:w-1/2 pl-12 md:pl-0 ${isEven ? 'md:pr-16 md:text-right' : 'md:pl-16 md:ml-auto'}`}
                  >
                    <div className="glass p-6 rounded-xl border border-white/5 hover:border-primary/30 transition-colors group relative overflow-hidden">
                      {/* Subtle hover gradient */}
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                      
                      <div className={`font-mono text-sm mb-2 ${milestone.isFuture ? 'text-accent font-bold' : 'text-primary'}`}>
                        {milestone.year}
                      </div>
                      <h3 className="font-orbitron text-xl text-white mb-3">
                        {milestone.title}
                      </h3>
                      <p className="font-sans text-muted-foreground text-sm leading-relaxed">
                        {milestone.description}
                      </p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
