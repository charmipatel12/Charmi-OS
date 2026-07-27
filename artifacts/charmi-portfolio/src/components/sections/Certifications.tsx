import { motion } from 'framer-motion';
import { Cloud, Shield, BarChart, Sparkles, Lock, TrendingUp } from 'lucide-react';

const CERTS = [
  {
    title: "Microsoft Azure",
    desc: "Completed a 25-hour Microsoft Azure course through Microsoft Learn in collaboration with FICE.",
    icon: <Cloud className="text-[#00D4FF]" size={32} />,
    color: "from-[#00D4FF]/20"
  },
  {
    title: "Cyber Job Simulation",
    desc: "Deloitte Certificate of Completion",
    icon: <Shield className="text-[#7C3AED]" size={32} />,
    color: "from-[#7C3AED]/20"
  },
  {
    title: "Data Analytics Job Simulation",
    desc: "Deloitte Certificate of Completion",
    icon: <BarChart className="text-[#7C3AED]" size={32} />,
    color: "from-[#7C3AED]/20"
  },
  {
    title: "Gemini Certified Student",
    desc: "Google Gemini Certification",
    icon: <Sparkles className="text-[#00D4FF]" size={32} />,
    color: "from-[#00D4FF]/20"
  },
  {
    title: "Cybersecurity Analyst",
    desc: "TATA Job Simulation Certificate of Completion",
    icon: <Lock className="text-[#00FF88]" size={32} />,
    color: "from-[#00FF88]/20"
  },
  {
    title: "Data Visualisation",
    desc: "Empowering Business with Effective Insights - TATA",
    icon: <TrendingUp className="text-[#FF6B00]" size={32} />,
    color: "from-[#FF6B00]/20"
  }
];

export function Certifications() {
  return (
    <section id="certifications" className="py-24 relative w-full border-t border-white/5 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="mb-16 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-orbitron text-3xl md:text-5xl font-bold text-white mb-4"
          >
            CERTIFICATIONS
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-mono text-primary text-sm tracking-widest uppercase"
          >
            // Verified Achievements
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {CERTS.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9, rotateX: 20 }}
              whileInView={{ opacity: 1, scale: 1, rotateX: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className={`glass rounded-xl p-6 border border-white/10 relative overflow-hidden group`}
            >
              <div className={`absolute top-0 left-0 w-full h-full bg-gradient-to-br ${cert.color} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              {/* Shimmer effect */}
              <div className="absolute top-0 left-[-100%] w-[50%] h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[-20deg] group-hover:animate-[shimmer_1.5s_infinite]"></div>

              <div className="relative z-10">
                <div className="w-14 h-14 rounded-lg bg-card border border-white/10 flex items-center justify-center mb-6 shadow-xl">
                  {cert.icon}
                </div>
                <h3 className="font-orbitron text-lg font-bold text-white mb-2 leading-tight">
                  {cert.title}
                </h3>
                <p className="font-sans text-sm text-muted-foreground leading-relaxed">
                  {cert.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      <style>{`
        @keyframes shimmer {
          100% {
            left: 200%;
          }
        }
      `}</style>
    </section>
  );
}
