import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';
import { ChevronDown, Download, Mail, ExternalLink } from 'lucide-react';

const BOOT_SEQUENCE = [
  "> Initializing CHARMI OS v2.0...",
  "> Loading neural pathways...",
  "> Scanning developer profile...",
  "> Calibrating creative matrices...",
  "> Neural network connected.",
  "> SYSTEM READY."
];

function BootSequence({ onComplete }: { onComplete: () => void }) {
  const [lines, setLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);

  useEffect(() => {
    if (currentLine >= BOOT_SEQUENCE.length) {
      setTimeout(onComplete, 800);
      return;
    }

    const text = BOOT_SEQUENCE[currentLine];
    if (currentChar < text.length) {
      const timeout = setTimeout(() => {
        setLines(prev => {
          const newLines = [...prev];
          if (newLines[currentLine]) {
            newLines[currentLine] += text[currentChar];
          } else {
            newLines.push(text[currentChar]);
          }
          return newLines;
        });
        setCurrentChar(prev => prev + 1);
      }, Math.random() * 20 + 20); // Fast typing
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setCurrentLine(prev => prev + 1);
        setCurrentChar(0);
      }, 200);
      return () => clearTimeout(timeout);
    }
  }, [currentLine, currentChar, onComplete]);

  return (
    <div className="fixed inset-0 bg-background z-[100] flex items-center justify-center p-6">
      <div className="max-w-3xl w-full">
        {lines.map((line, i) => (
          <div key={i} className="font-mono text-primary text-sm md:text-base lg:text-lg mb-2">
            {line}
            {i === currentLine && <span className="blinking-cursor">_</span>}
          </div>
        ))}
      </div>
    </div>
  );
}

function Scene() {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.mouse.x * 0.1;
      groupRef.current.rotation.x = -state.mouse.y * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      {/* Nebula blobs */}
      <mesh position={[-20, 10, -50]}>
        <sphereGeometry args={[15, 32, 32]} />
        <meshBasicMaterial color="#7C3AED" transparent opacity={0.1} fog={false} />
      </mesh>
      <mesh position={[20, -10, -40]}>
        <sphereGeometry args={[20, 32, 32]} />
        <meshBasicMaterial color="#00D4FF" transparent opacity={0.1} fog={false} />
      </mesh>
    </group>
  );
}

const ROLES = [
  "Computer Engineering Student",
  "Frontend Developer",
  "Creative UI Engineer",
  "AI Web Experience Designer"
];

export function Hero() {
  const [booting, setBooting] = useState(true);
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (booting) return;
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [booting]);

  return (
    <>
      {booting && <BootSequence onComplete={() => setBooting(false)} />}
      
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden" id="hero">
        {/* 3D Background */}
        {!booting && (
          <div className="absolute inset-0 z-0">
            <Canvas camera={{ position: [0, 0, 1] }}>
              <Scene />
            </Canvas>
          </div>
        )}

        {/* Content */}
        {!booting && (
          <div className="relative z-10 flex flex-col items-center text-center px-6 mt-16 max-w-5xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="font-mono text-primary text-xs md:text-sm tracking-[0.2em] mb-6 flex items-center gap-2"
            >
              <span className="opacity-50">[</span>
              INITIALIZING DEVELOPER PROFILE
              <span className="opacity-50">]</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 1, ease: "easeOut" }}
              className="font-orbitron text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter mb-4 filter drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]"
            >
              CHARMI PATEL
            </motion.h1>

            <div className="h-10 mb-6 flex items-center justify-center overflow-hidden w-full">
              <AnimatePresence mode="wait">
                <motion.p
                  key={roleIndex}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -20, opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="font-sans text-xl md:text-2xl text-muted-foreground font-light"
                >
                  {ROLES[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="font-mono text-sm md:text-base text-muted-foreground max-w-2xl mb-12 leading-relaxed"
            >
              I build immersive digital experiences where creativity meets technology.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4 sm:gap-6 w-full sm:w-auto"
            >
              <a 
                href="#projects" 
                className="group relative px-8 py-4 bg-primary text-primary-foreground font-mono font-bold tracking-widest text-sm overflow-hidden flex items-center justify-center gap-2"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative z-10">VIEW PROJECTS</span>
                <ExternalLink size={16} className="relative z-10" />
              </a>
              
              <a 
                href="/resume.pdf" 
                target="_blank"
                className="group px-8 py-4 glass border border-white/10 hover:border-primary/50 hover:text-primary text-white font-mono font-bold tracking-widest text-sm transition-all duration-300 flex items-center justify-center gap-2"
              >
                DOWNLOAD RESUME
                <Download size={16} />
              </a>
              
              <a 
                href="#contact" 
                className="group px-8 py-4 glass border border-white/10 hover:border-secondary/50 hover:text-secondary text-white font-mono font-bold tracking-widest text-sm transition-all duration-300 flex items-center justify-center gap-2"
              >
                CONTACT ME
                <Mail size={16} />
              </a>
            </motion.div>
          </div>
        )}

        {!booting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
          >
            <span className="font-mono text-xs tracking-widest uppercase">Scroll Sequence</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronDown size={20} className="text-primary" />
            </motion.div>
          </motion.div>
        )}
      </section>
    </>
  );
}
