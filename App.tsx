import React, { useState, useEffect, lazy, Suspense } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Team from "./components/Team";
import { PORTFOLIO_ITEMS } from "./constants";
import {
  Linkedin,
  Twitter,
  Globe,
  ArrowUpRight,
  Send,
  Mail,
  User,
  MessageSquare,
} from "lucide-react";
import { motion } from "framer-motion";

// Lazy load the map to improve initial page load performance
const InteractiveMap = lazy(() => import("./components/InteractiveMap"));

const App: React.FC = () => {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="min-h-screen selection:bg-[#00B300] selection:text-white transition-colors duration-300">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero />

        {/* Portfolio Section */}
        <section
          id="portfolio"
          className="py-24 bg-white dark:bg-[#0a0a0a] relative"
        >
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center justify-between mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-black font-jakarta text-slate-900 dark:text-white">
                Portfolio <span className="text-[#00B300]">Metrics</span>
              </h2>
              <button className="hidden md:block text-[#00B300] font-bold border-b-2 border-[#00B300]/30 hover:border-[#00B300] transition-all pb-1">
                View All Stats
              </button>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PORTFOLIO_ITEMS.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  whileHover={{ y: -8 }}
                  className="group relative p-12 bg-slate-50 dark:bg-[#121212] border border-slate-200 dark:border-white/5 rounded-[2.5rem] transition-all duration-500 overflow-hidden shadow-sm hover:shadow-2xl hover:border-[#00B300]/20 flex flex-col items-center justify-center text-center"
                >
                  <div className="absolute -right-12 -top-12 w-48 h-48 bg-[#00B300]/5 dark:bg-[#00B300]/5 rounded-full blur-3xl group-hover:bg-[#00B300]/10 transition-all duration-700" />

                  <div className="w-16 h-16 bg-[#00B300]/10 dark:bg-[#00B300]/20 rounded-2xl flex items-center justify-center text-[#00B300] mb-8 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    {React.cloneElement(item.icon as React.ReactElement, {
                      strokeWidth: 2,
                      className: "w-8 h-8",
                    })}
                  </div>

                  <h3 className="text-6xl font-black text-slate-900 dark:text-white mb-4 font-jakarta tracking-tight">
                    {item.value}
                  </h3>

                  <p className="text-xl font-bold text-slate-500 dark:text-white/40 leading-snug mb-10">
                    {item.label}
                  </p>

                  <div className="flex items-center justify-center text-sm font-bold text-slate-400 dark:text-white/20 group-hover:text-[#00B300] transition-colors tracking-widest uppercase">
                    Learn More{" "}
                    <span className="ml-2 group-hover:translate-x-2 transition-transform">
                      →
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <Services />

        <Team />

        {/* Office Location & Contact Section */}
        <section
          id="tech"
          className="py-24 bg-white dark:bg-[#0a0a0a] overflow-hidden"
        >
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              {/* Left Side: Header and Map */}
              <div className="text-left">
                <motion.h2
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="text-4xl md:text-5xl font-black mb-12 font-jakarta text-slate-900 dark:text-white uppercase tracking-tight"
                >
                  FIND US <span className="text-[#00B300]">ON MAP</span>
                </motion.h2>

                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="absolute -inset-4 bg-[#00B300]/10 rounded-[2rem] blur-3xl opacity-30 pointer-events-none" />

                  <Suspense
                    fallback={
                      <div className="w-full h-[500px] bg-slate-100 dark:bg-white/5 rounded-3xl flex items-center justify-center animate-pulse border border-slate-200 dark:border-white/10">
                        <span className="text-slate-400 dark:text-white/20 font-bold uppercase tracking-widest">
                          Loading Precise Geodata...
                        </span>
                      </div>
                    }
                  >
                    <InteractiveMap theme={theme} />
                  </Suspense>

                  {/* Floating Map Label */}
                  <div className="absolute -bottom-6 -right-6 p-4 bg-white dark:bg-[#1a1a1a] rounded-2xl border border-slate-200 dark:border-white/10 shadow-2xl z-20 hidden md:block text-left">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#00B300]/20 flex items-center justify-center">
                        <Globe className="w-5 h-5 text-[#00B300]" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-tighter">
                          Corporate Office
                        </div>
                        <div className="text-xs text-[#00B300] flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00B300] animate-pulse" />
                          Nepal Operations Center
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right Side: Message Us Section */}
              <div className="h-full">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="p-10 md:p-12 bg-slate-50 dark:bg-[#121212] border border-slate-200 dark:border-white/5 rounded-[2.5rem] shadow-2xl h-full flex flex-col"
                >
                  <h3 className="text-3xl md:text-4xl font-black mb-8 font-jakarta text-slate-900 dark:text-white uppercase">
                    MESSAGE <span className="text-[#00B300]">US</span>
                  </h3>

                  <form className="space-y-6 flex-1">
                    <div className="relative group">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-white/20 group-focus-within:text-[#00B300] transition-colors" />
                      <input
                        type="text"
                        placeholder="Full Name"
                        className="w-full bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 rounded-2xl py-4 pl-12 pr-6 outline-none focus:border-[#00B300] focus:ring-4 focus:ring-[#00B300]/10 transition-all text-slate-900 dark:text-white"
                      />
                    </div>

                    <div className="relative group">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 dark:text-white/20 group-focus-within:text-[#00B300] transition-colors" />
                      <input
                        type="email"
                        placeholder="Email Address"
                        className="w-full bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 rounded-2xl py-4 pl-12 pr-6 outline-none focus:border-[#00B300] focus:ring-4 focus:ring-[#00B300]/10 transition-all text-slate-900 dark:text-white"
                      />
                    </div>

                    <div className="relative group">
                      <MessageSquare className="absolute left-4 top-6 w-5 h-5 text-slate-400 dark:text-white/20 group-focus-within:text-[#00B300] transition-colors" />
                      <textarea
                        rows={5}
                        placeholder="Tell us about your project or inquiry..."
                        className="w-full bg-white dark:bg-white/[0.03] border border-slate-200 dark:border-white/10 rounded-2xl py-4 pl-12 pr-6 outline-none focus:border-[#00B300] focus:ring-4 focus:ring-[#00B300]/10 transition-all text-slate-900 dark:text-white resize-none"
                      />
                    </div>

                    <button
                      type="button"
                      className="w-full py-5 bg-[#00B300] hover:bg-[#008000] text-white rounded-2xl font-black text-lg transition-all transform hover:scale-[1.02] active:scale-95 shadow-xl shadow-[#00B300]/20 flex items-center justify-center gap-3 group mt-4"
                    >
                      Send Message
                      <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </button>
                  </form>

                  <div className="mt-10 pt-10 border-t border-slate-200 dark:border-white/5 flex items-center justify-between text-sm">
                    <div className="text-slate-500 dark:text-white/40">
                      Response time:{" "}
                      <span className="text-[#00B300] font-bold">~2 hours</span>
                    </div>
                    <div className="flex gap-4">
                      <Globe className="w-5 h-5 text-slate-400 dark:text-white/20 hover:text-[#00B300] cursor-pointer transition-colors" />
                      <Linkedin className="w-5 h-5 text-slate-400 dark:text-white/20 hover:text-[#00B300] cursor-pointer transition-colors" />
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative bg-[#00B300] rounded-[3rem] p-12 md:p-20 overflow-hidden text-center"
            >
              <div className="absolute top-0 left-0 w-full h-full bg-grid-white opacity-20" />
              <div className="relative z-10 max-w-2xl mx-auto text-white">
                <h2 className="text-4xl md:text-6xl font-black mb-8 font-jakarta">
                  READY TO BUILD <br /> THE FUTURE?
                </h2>
                <p className="text-white/80 text-lg mb-12">
                  Join hundreds of forward-thinking companies using Geoneer to
                  map their path to success.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button className="px-10 py-5 bg-white text-[#00B300] rounded-2xl font-black text-xl hover:scale-105 transition-transform flex items-center justify-center gap-3 shadow-xl">
                    Contact Sales
                    <ArrowUpRight className="w-6 h-6" />
                  </button>
                  <button className="px-10 py-5 bg-black/20 text-white rounded-2xl font-bold text-xl hover:bg-black/30 transition-all backdrop-blur-sm">
                    Documentation
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-50 dark:bg-[#0a0a0a] pt-24 pb-12 border-t border-slate-200 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-3 mb-8">
                <div className="relative w-[150px] h-full">
                  <img src="/logo.png" alt="logo" />
                </div>
              </div>
              <p className="text-slate-500 dark:text-white/40 leading-relaxed mb-8 max-w-sm">
                Next-generation geospatial services for an increasingly complex
                world. Precision. Innovation. Sovereignty.
              </p>
              <div className="flex gap-4">
                {[Linkedin, Twitter, Globe].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 rounded-full border border-slate-200 dark:border-white/10 flex items-center justify-center text-slate-400 dark:text-white/40 hover:text-[#00B300] hover:border-[#00B300] transition-all"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-8 text-slate-900 dark:text-white">
                Quick Links
              </h4>
              <ul className="space-y-4 text-slate-500 dark:text-white/40">
                {["Home", "Solutions", "Technology", "About Us", "Contact"].map(
                  (link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="hover:text-[#00B300] transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  )
                )}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-8 text-slate-900 dark:text-white">
                Support
              </h4>
              <ul className="space-y-4 text-slate-500 dark:text-white/40">
                {[
                  "Knowledge Base",
                  "Developer Portal",
                  "System Status",
                  "Help Center",
                  "API Docs",
                ].map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="hover:text-[#00B300] transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-8 text-slate-900 dark:text-white">
                Newsletter
              </h4>
              <p className="text-sm text-slate-500 dark:text-white/40 mb-6">
                Receive the latest geospatial insights and platform updates.
              </p>
              <form className="relative">
                <input
                  type="email"
                  placeholder="name@company.com"
                  className="w-full bg-slate-200/50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl py-4 px-6 outline-none focus:border-[#00B300] transition-all text-slate-900 dark:text-white"
                />
                <button className="absolute right-2 top-2 bottom-2 px-4 bg-[#00B300] rounded-lg text-white font-bold text-sm hover:bg-[#008000] transition-colors">
                  Join
                </button>
              </form>
            </div>
          </div>

          <div className="pt-12 border-t border-slate-200 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-slate-400 dark:text-white/20 text-sm">
              © 2025 GEONEER Geospatial Service. All rights reserved.
            </div>
            <div className="flex gap-8 text-sm text-slate-400 dark:text-white/20">
              <a
                href="#"
                className="hover:text-slate-900 dark:hover:text-white"
              >
                Privacy Policy
              </a>
              <a
                href="#"
                className="hover:text-slate-900 dark:hover:text-white"
              >
                Terms of Service
              </a>
              <a
                href="#"
                className="hover:text-slate-900 dark:hover:text-white"
              >
                Cookies
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
