
import React from 'react';
import { ArrowRight, Play, GraduationCap, Building } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-slate-50 dark:bg-[#0a0a0a]">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-slate-50/20 dark:via-[#0a0a0a]/20 to-slate-50 dark:to-[#0a0a0a] z-10" />
        
        {/* Animated Globe Container */}
        <div className="absolute right-[-10%] top-[-10%] w-[120%] h-[120%] opacity-20 dark:opacity-30 pointer-events-none">
          <motion.div
            initial={{ rotate: 0, scale: 0.8, opacity: 0 }}
            animate={{ rotate: 360, scale: 1, opacity: 1 }}
            transition={{ 
              rotate: { duration: 120, repeat: Infinity, ease: "linear" },
              scale: { duration: 2, ease: "easeOut" },
              opacity: { duration: 2 }
            }}
            className="relative w-full h-full flex items-center justify-center"
          >
            <svg viewBox="0 0 800 800" className="w-full h-full max-w-[1200px] text-[#00B300]">
              <defs>
                <radialGradient id="globeGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="currentColor" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                </radialGradient>
              </defs>
              <circle cx="400" cy="400" r="380" fill="url(#globeGlow)" />
              
              {[...Array(12)].map((_, i) => (
                <ellipse 
                  key={`v-${i}`}
                  cx="400" cy="400" 
                  rx={350 * Math.cos((i * Math.PI) / 6)} 
                  ry="350" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="0.5" 
                  strokeOpacity="0.3"
                />
              ))}
              
              {[...Array(8)].map((_, i) => (
                <ellipse 
                  key={`h-${i}`}
                  cx="400" 
                  cy={400 + (i - 3.5) * 80} 
                  rx={350 * Math.sqrt(1 - Math.pow((i - 3.5) * 80 / 350, 2))} 
                  ry={10 * Math.sqrt(1 - Math.pow((i - 3.5) * 80 / 350, 2))} 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="0.5" 
                  strokeOpacity="0.3"
                />
              ))}

              {[...Array(20)].map((_, i) => {
                const angle = (i / 20) * Math.PI * 2;
                const r = 350;
                const x = 400 + r * Math.cos(angle);
                const y = 400 + r * Math.sin(angle * 0.5);
                return (
                  <motion.circle
                    key={`node-${i}`}
                    cx={x}
                    cy={y}
                    r="3"
                    fill="currentColor"
                    animate={{
                      opacity: [0.2, 1, 0.2],
                      scale: [1, 1.5, 1],
                    }}
                    transition={{
                      duration: 3 + Math.random() * 2,
                      repeat: Infinity,
                      delay: Math.random() * 2
                    }}
                  />
                );
              })}
            </svg>
          </motion.div>
        </div>

        <div className="absolute inset-0 bg-grid-white opacity-20" />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
        <div className="max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-[#00B300]/10 border border-[#00B300]/20 rounded-full mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#00B300] animate-pulse" />
            <span className="text-[#00B300] text-xs font-bold uppercase tracking-wider">
              Pioneering Geospatial Intelligence
            </span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.9] mb-8 font-jakarta text-slate-900 dark:text-white"
          >
            MAP THE <br />
            <span className="text-[#00B300] relative">
              UNSEEN
              <svg className="absolute -bottom-2 left-0 w-full h-4 text-[#00B300]/20" viewBox="0 0 200 20">
                <path d="M0 10 Q 50 0 100 10 T 200 10" fill="none" stroke="currentColor" strokeWidth="8" />
              </svg>
            </span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-slate-600 dark:text-white/60 mb-10 leading-relaxed max-w-xl"
          >
            Geoneer delivers precision-engineered geospatial data, satellite imagery, and AI-driven insights to transform how organizations interact with the physical world.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <button className="px-8 py-4 bg-[#00B300] hover:bg-[#008000] text-white rounded-xl font-bold flex items-center justify-center gap-3 transition-all transform hover:scale-105 group shadow-xl shadow-[#00B300]/20">
              Explore Our Platform
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 bg-white/50 dark:bg-white/5 hover:bg-white/10 border border-slate-200 dark:border-white/10 text-slate-900 dark:text-white rounded-xl font-bold flex items-center justify-center gap-3 transition-all backdrop-blur-sm shadow-sm">
              <Play className="w-5 h-5 fill-[#00B300] text-[#00B300]" />
              Watch Demo
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 0.8 }}
            className="mt-16 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-12"
          >
            <span className="text-xs font-black tracking-[0.2em] uppercase text-slate-400 dark:text-white/30">
              STRATEGIC PARTNERS:
            </span>
            <div className="flex flex-wrap items-center gap-8 sm:gap-12">
                <div className="flex items-center gap-3 group grayscale hover:grayscale-0 transition-all cursor-pointer">
                    <div className="p-2 bg-slate-200 dark:bg-white/5 rounded-lg border border-slate-300 dark:border-white/10">
                        <GraduationCap className="w-6 h-6 text-slate-600 dark:text-white group-hover:text-[#00B300] transition-colors" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-black tracking-tighter text-slate-900 dark:text-white uppercase leading-tight group-hover:text-[#00B300] transition-colors">
                            PULCHOWK
                        </span>
                        <span className="text-[0.6rem] font-bold text-slate-500 dark:text-white/40 uppercase tracking-widest leading-none">
                            CAMPUS
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-3 group grayscale hover:grayscale-0 transition-all cursor-pointer">
                    <div className="p-2 bg-slate-200 dark:bg-white/5 rounded-lg border border-slate-300 dark:border-white/10">
                        <Building className="w-6 h-6 text-slate-600 dark:text-white group-hover:text-[#00B300] transition-colors" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-sm font-black tracking-tighter text-slate-900 dark:text-white uppercase leading-tight group-hover:text-[#00B300] transition-colors">
                            THAPATHALI
                        </span>
                        <span className="text-[0.6rem] font-bold text-slate-500 dark:text-white/40 uppercase tracking-widest leading-none">
                            CAMPUS
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-3 group grayscale hover:grayscale-0 transition-all cursor-pointer">
                    <div className="flex flex-col border-l-2 border-slate-300 dark:border-white/10 pl-4">
                        <span className="text-xs font-black text-slate-900 dark:text-white uppercase group-hover:text-[#00B300] transition-colors">
                            IOE / TU
                        </span>
                        <span className="text-[0.5rem] font-bold text-slate-500 dark:text-white/30 uppercase tracking-tighter">
                            INSTITUTE OF ENGINEERING
                        </span>
                    </div>
                </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
