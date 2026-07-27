import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Github, ExternalLink } from 'lucide-react';

const PROJECTS = [
  {
    id: "01",
    title: "GENESIS: From Nothing, Everything",
    description: "An immersive cinematic storytelling experience visualizing the evolution of the universe using HTML5 Canvas, procedural particle systems, and scroll-driven animations.",
    tech: ["HTML5", "CSS3", "JavaScript", "Canvas API"],
    github: "https://github.com/charmipatel12/genesis-universe",
    live: "https://genesis-universe.vercel.app/"
  },
  {
    id: "02",
    title: "Sky Veil Dreamscape",
    description: "A premium animated dream-inspired landing page featuring cinematic transitions, immersive visuals, and responsive modern UI.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/charmipatel12/sky-veil-dreamscape",
    live: "https://sky-veil-dreamscape.lovable.app/"
  },
  {
    id: "03",
    title: "Luminous Waves Story",
    description: "Interactive storytelling website featuring fluid animations, elegant transitions, and immersive visual effects.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/charmipatel12/luminous-waves-story",
    live: "https://luminous-waves-story.vercel.app/"
  },
  {
    id: "04",
    title: "Flower Artist AI",
    description: "AI-inspired web experience that showcases creative floral design concepts with modern responsive UI and interactive animations.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    github: "https://github.com/charmipatel12/flower-artist-ai",
    live: "https://flower-artist-ai.lovable.app/"
  }
];

function ProjectCard({ project, index }: { project: typeof PROJECTS[0], index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });
  
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="perspective-1000"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="relative h-full w-full glass rounded-xl border border-white/10 p-6 flex flex-col group overflow-hidden"
      >
        {/* Animated Holographic Border Gradient */}
        <div className="absolute inset-[-100%] rounded-full bg-[conic-gradient(from_90deg_at_50%_50%,#00000000_50%,#00D4FF_100%)] opacity-0 group-hover:opacity-30 group-hover:animate-spin transition-opacity duration-500 z-0"></div>
        <div className="absolute inset-[1px] bg-card rounded-xl z-10"></div>
        
        {/* Content */}
        <div className="relative z-20 flex-1 flex flex-col">
          <div className="flex justify-between items-start mb-6">
            <span className="font-orbitron text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white/20 to-white/5 drop-shadow-sm group-hover:from-primary/50 group-hover:to-transparent transition-all duration-300">
              {project.id}
            </span>
            <div className="flex gap-2">
              <a href={project.github} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 hover:text-primary transition-colors interactive">
                <Github size={18} />
              </a>
              <a href={project.live} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 hover:text-primary transition-colors interactive">
                <ExternalLink size={18} />
              </a>
            </div>
          </div>
          
          <h3 className="font-orbitron text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          
          <p className="font-sans text-muted-foreground text-sm leading-relaxed mb-6 flex-1">
            {project.description}
          </p>
          
          <div className="flex flex-wrap gap-2 mt-auto">
            {project.tech.map((t, i) => (
              <span key={i} className="px-2 py-1 bg-white/5 border border-white/10 rounded text-xs font-mono text-white/70 group-hover:border-primary/30 transition-colors">
                {t}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-24 relative w-full border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-orbitron text-3xl md:text-5xl font-bold text-white mb-4"
          >
            FEATURED PROJECTS
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-mono text-primary text-sm tracking-widest uppercase"
          >
            // Holographic Databank
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {PROJECTS.map((project, idx) => (
            <ProjectCard key={project.id} project={project} index={idx} />
          ))}
        </div>
      </div>
      
      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </section>
  );
}
