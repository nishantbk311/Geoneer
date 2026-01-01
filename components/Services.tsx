
import React from 'react';
import { SERVICES } from '../constants';
import { motion } from 'framer-motion';

const Services: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="services" className="py-24 bg-white dark:bg-[#0a0a0a] relative overflow-hidden transition-colors duration-300">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-[#00B300]/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8"
        >
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-black mb-6 font-jakarta text-slate-900 dark:text-white">
              PRECISION <span className="text-[#00B300]">SOLUTIONS</span>
            </h2>
            <p className="text-lg text-slate-500 dark:text-white/50 leading-relaxed">
              We provide an end-to-end geospatial ecosystem. From raw data acquisition to complex AI inference, our platform handles the heavy lifting of spatial computing.
            </p>
          </div>
          <button className="text-[#00B300] font-bold border-b-2 border-[#00B300]/30 hover:border-[#00B300] transition-all pb-1 mb-2">
            View All Services
          </button>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {SERVICES.map((service, index) => (
            <motion.div 
              key={service.title}
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="group p-8 bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/5 rounded-3xl hover:bg-white dark:hover:bg-white/[0.05] hover:border-[#00B300]/30 transition-all duration-500 relative overflow-hidden shadow-sm hover:shadow-xl"
            >
              <div className="absolute -right-8 -top-8 w-32 h-32 bg-[#00B300]/5 rounded-full blur-3xl group-hover:bg-[#00B300]/10 transition-all" />
              
              {/* Enhanced Neon Glow with Motion */}
              <motion.div 
                whileHover={{ 
                  scale: 1.15,
                  boxShadow: "0px 0px 25px rgba(0, 179, 0, 0.6)",
                  backgroundColor: "rgba(0, 179, 0, 0.3)"
                }}
                className="w-14 h-14 bg-[#00B300]/10 dark:bg-[#00B300]/20 rounded-2xl flex items-center justify-center text-[#00B300] mb-8 transition-all duration-300 relative z-10"
              >
                {service.icon}
                {/* Secondary glow layer for high-end look */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  className="absolute inset-0 rounded-2xl bg-[#00B300] blur-xl -z-10"
                />
              </motion.div>
              
              <h3 className="text-2xl font-bold mb-4 font-jakarta text-slate-900 dark:text-white">{service.title}</h3>
              <p className="text-slate-500 dark:text-white/40 leading-relaxed group-hover:text-slate-600 dark:group-hover:text-white/60 transition-colors">
                {service.description}
              </p>
              
              <div className="mt-8 flex items-center text-sm font-bold text-slate-400 dark:text-white/20 group-hover:text-[#00B300] transition-colors">
                LEARN MORE <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
