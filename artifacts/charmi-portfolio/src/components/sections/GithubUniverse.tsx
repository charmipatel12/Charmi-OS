import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BookMarked } from 'lucide-react';

interface GitHubStats {
  followers: number;
  following: number;
  public_repos: number;
  public_gists: number;
  avatar_url: string;
}

export function GithubUniverse() {
  const [stats, setStats] = useState<GitHubStats | null>(null);

  useEffect(() => {
    // Fetch stats (no auth needed for public profile)
    fetch('https://api.github.com/users/charmipatel12')
      .then(res => res.json())
      .then(data => {
        if (!data.message) {
          setStats(data);
        }
      })
      .catch(console.error);
  }, []);

  // Generate a fake contribution graph for visual effect
  const generateGraph = () => {
    const weeks = 52;
    const days = 7;
    const grid = [];
    for (let w = 0; w < weeks; w++) {
      const col = [];
      for (let d = 0; d < days; d++) {
        // Random intensity 0-4
        const intensity = Math.random() > 0.6 ? Math.floor(Math.random() * 4) + 1 : 0;
        col.push(intensity);
      }
      grid.push(col);
    }
    return grid;
  };
  
  const [graph] = useState(generateGraph());

  const getColor = (intensity: number) => {
    if (intensity === 0) return 'bg-white/5 border border-white/5';
    if (intensity === 1) return 'bg-primary/30 border border-primary/20 shadow-[0_0_5px_rgba(0,212,255,0.2)]';
    if (intensity === 2) return 'bg-primary/60 border border-primary/40 shadow-[0_0_8px_rgba(0,212,255,0.4)]';
    if (intensity === 3) return 'bg-primary border border-primary/80 shadow-[0_0_10px_rgba(0,212,255,0.6)]';
    return 'bg-white border border-white shadow-[0_0_15px_rgba(255,255,255,0.8)]';
  };

  const statCards = [
    { label: "Repositories", value: stats?.public_repos || 15 },
    { label: "Followers", value: stats?.followers || 5 },
    { label: "Following", value: stats?.following || 10 },
    { label: "Public Gists", value: stats?.public_gists || 0 },
  ];

  return (
    <section id="github" className="py-24 relative w-full border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12">
        <div className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-orbitron text-3xl md:text-5xl font-bold text-white mb-4"
          >
            GITHUB UNIVERSE
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-mono text-primary text-sm tracking-widest uppercase"
          >
            // Open Source Contributions
          </motion.p>
        </div>

        <div className="max-w-5xl mx-auto">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            {statCards.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass rounded-xl p-6 text-center border border-white/10 hover:border-primary/50 transition-colors group"
              >
                <div className="font-orbitron text-3xl md:text-4xl font-bold text-white mb-2 group-hover:text-primary transition-colors group-hover:drop-shadow-[0_0_10px_rgba(0,212,255,0.8)]">
                  {stat.value}
                </div>
                <div className="font-mono text-xs text-muted-foreground uppercase tracking-widest">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Abstract Contribution Graph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass rounded-xl p-8 border border-white/10 overflow-x-auto scrollbar-thin mb-12"
          >
            <div className="flex items-center gap-2 mb-6 text-sm font-mono text-primary">
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
              COMMITS MATRIX [SIMULATED]
            </div>
            
            <div className="flex gap-1 min-w-max">
              {graph.map((col, w) => (
                <div key={w} className="flex flex-col gap-1">
                  {col.map((intensity, d) => (
                    <motion.div
                      key={`${w}-${d}`}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: (w * 0.01) + (d * 0.05) }}
                      className={`w-3 h-3 rounded-[2px] transition-all duration-300 hover:scale-150 ${getColor(intensity)}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </motion.div>
          
          <div className="flex justify-center">
            <a 
              href="https://github.com/charmipatel12" 
              target="_blank" 
              rel="noreferrer"
              className="group px-8 py-4 bg-white/5 border border-white/10 hover:border-primary text-white font-mono font-bold tracking-widest text-sm transition-all duration-300 flex items-center justify-center gap-3 interactive"
            >
              VIEW GITHUB PROFILE
              <BookMarked size={16} className="group-hover:text-primary transition-colors" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
