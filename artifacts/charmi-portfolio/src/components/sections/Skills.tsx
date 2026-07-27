import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const SKILLS = [
  // Frontend (Cyan)
  { name: "HTML5", category: "frontend", x: 20, y: 20 },
  { name: "CSS3", category: "frontend", x: 35, y: 15 },
  { name: "JavaScript", category: "frontend", x: 50, y: 10 },
  { name: "TypeScript", category: "frontend", x: 65, y: 25 },
  { name: "React.js", category: "frontend", x: 45, y: 35 },
  { name: "Next.js", category: "frontend", x: 25, y: 45 },
  { name: "Tailwind CSS", category: "frontend", x: 10, y: 35 },
  { name: "Three.js", category: "frontend", x: 80, y: 40 },
  { name: "Framer Motion", category: "frontend", x: 60, y: 50 },
  
  // Backend/DB (Violet)
  { name: "Node.js", category: "backend", x: 20, y: 75 },
  { name: "Express.js", category: "backend", x: 35, y: 65 },
  { name: "MongoDB", category: "backend", x: 50, y: 80 },
  { name: "MySQL", category: "backend", x: 65, y: 70 },
  { name: "REST APIs", category: "backend", x: 40, y: 85 },
  
  // Languages (Green)
  { name: "Python", category: "language", x: 80, y: 85 },
  { name: "Java", category: "language", x: 90, y: 70 },
  { name: "C++", category: "language", x: 85, y: 20 },
  
  // Tools (Orange)
  { name: "Git", category: "tool", x: 10, y: 60 },
  { name: "GitHub", category: "tool", x: 15, y: 90 },
];

const COLORS = {
  frontend: '#00D4FF', // Cyan
  backend: '#7C3AED',  // Violet
  language: '#00FF88', // Green
  tool: '#FF6B00'      // Orange
};

export function Skills() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView || !canvasRef.current || !containerRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = containerRef.current.clientWidth;
    let height = containerRef.current.clientHeight;
    
    canvas.width = width;
    canvas.height = height;

    // Scale nodes to fit canvas
    const nodes = SKILLS.map(skill => ({
      ...skill,
      cx: (skill.x / 100) * width,
      cy: (skill.y / 100) * height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: 4,
      targetRadius: 4,
      hover: false
    }));

    let animationFrameId: number;
    let mouseX = -1000;
    let mouseY = -1000;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    canvas.addEventListener('mousemove', handleMouseMove);

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Update nodes
      nodes.forEach(node => {
        // Subtle floating
        node.cx += node.vx;
        node.cy += node.vy;
        
        // Bounds checking
        if (node.cx < 0 || node.cx > width) node.vx *= -1;
        if (node.cy < 0 || node.cy > height) node.vy *= -1;
        
        // Hover detection
        const dist = Math.hypot(node.cx - mouseX, node.cy - mouseY);
        node.hover = dist < 50;
        node.targetRadius = node.hover ? 8 : 4;
        node.radius += (node.targetRadius - node.radius) * 0.1;
      });

      // Draw connections (only within distance)
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].cx - nodes[j].cx;
          const dy = nodes[i].cy - nodes[j].cy;
          const dist = Math.hypot(dx, dy);
          
          if (dist < 150) {
            const opacity = 1 - (dist / 150);
            
            // If either node is hovered, highlight connection
            if (nodes[i].hover || nodes[j].hover) {
              ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.8})`;
              ctx.lineWidth = 1.5;
            } else {
              ctx.strokeStyle = `rgba(255, 255, 255, ${opacity * 0.15})`;
              ctx.lineWidth = 1;
            }
            
            ctx.beginPath();
            ctx.moveTo(nodes[i].cx, nodes[i].cy);
            ctx.lineTo(nodes[j].cx, nodes[j].cy);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      nodes.forEach(node => {
        const color = COLORS[node.category as keyof typeof COLORS];
        
        // Glow effect
        ctx.shadowBlur = node.hover ? 20 : 10;
        ctx.shadowColor = color;
        
        ctx.beginPath();
        ctx.arc(node.cx, node.cy, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        
        ctx.shadowBlur = 0; // reset
        
        // Label (show always for large screens, or just on hover for dense areas? Let's show all with low opacity, full on hover)
        ctx.fillStyle = node.hover ? '#ffffff' : 'rgba(255, 255, 255, 0.5)';
        ctx.font = `${node.hover ? 'bold 14px' : '12px'} "Space Mono"`;
        ctx.textAlign = 'center';
        ctx.fillText(node.name, node.cx, node.cy - 15);
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    const handleResize = () => {
      width = containerRef.current?.clientWidth || window.innerWidth;
      height = containerRef.current?.clientHeight || 600;
      canvas.width = width;
      canvas.height = height;
      
      // Reset positions based on new size
      nodes.forEach((node, i) => {
        node.cx = (SKILLS[i].x / 100) * width;
        node.cy = (SKILLS[i].y / 100) * height;
      });
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
    };
  }, [isInView]);

  return (
    <section id="skills" className="py-24 relative w-full border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-12 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-orbitron text-3xl md:text-5xl font-bold text-white mb-4"
          >
            SKILL MATRIX
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-mono text-primary text-sm tracking-widest uppercase"
          >
            // Neural Network Visualization
          </motion.p>
        </div>

        <div className="relative w-full h-[600px] glass rounded-xl border border-white/5 overflow-hidden" ref={containerRef}>
          <canvas ref={canvasRef} className="absolute inset-0 block"></canvas>
          
          {/* Legend */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap justify-center gap-4 bg-background/80 backdrop-blur-md p-3 rounded-lg border border-white/10 z-10 pointer-events-none">
            {Object.entries(COLORS).map(([key, color]) => (
              <div key={key} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full shadow-md" style={{ backgroundColor: color, boxShadow: `0 0 10px ${color}` }}></div>
                <span className="text-xs font-mono text-muted-foreground uppercase">{key}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
