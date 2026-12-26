"use client";

import Image from "next/image";
import { ArrowRight, Terminal, Database } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export function HeroSection() {
  return (
    <section className="pt-32 sm:pt-40 pb-16 sm:pb-20 px-6 max-w-7xl mx-auto min-h-[90vh] flex flex-col justify-center overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center relative">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-8 relative z-10"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-md w-fit">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse shadow-neon"></span>
            <span className="text-cyan-300 text-xs sm:text-sm font-semibold tracking-wide uppercase">
              Available for new opportunities
            </span>
          </div>

          <h1 className="text-white font-black text-5xl sm:text-7xl lg:text-[5rem] leading-[1.1] tracking-tight">
            FULL STACK
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
              DEVELOPER
            </span>
          </h1>

          <p className="text-zinc-400 text-lg sm:text-xl leading-relaxed max-w-lg">
            Full Stack Software Engineer with 3+ years of experience building
            scalable SaaS applications using modern web technologies.
          </p>

          <div className="flex flex-wrap gap-4 mt-2">
            <Link
              href="#projects"
              className="flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-cyan-500 text-[#060b11] font-bold text-sm tracking-wide hover:bg-cyan-400 transition-all hover:scale-105 shadow-neon"
            >
              VIEW PROJECTS <ArrowRight size={18} />
            </Link>
            <Link
              href="#experience"
              className="flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-white/20 text-white font-bold text-sm tracking-wide hover:bg-white/10 transition-all"
            >
              EXPERIENCE
            </Link>
          </div>

          <div className="flex items-center gap-8 sm:gap-12 pt-8 mt-4 border-t border-white/10">
            <div className="flex flex-col">
              <span className="text-4xl font-black text-white mb-1 tracking-tighter">
                3+
              </span>
              <span className="text-zinc-500 text-[10px] sm:text-xs font-bold uppercase tracking-widest">
                Years Exp
              </span>
            </div>
            <div className="w-px h-12 bg-white/10"></div>
            <div className="flex flex-col">
              <span className="text-4xl font-black text-white mb-1 tracking-tighter">
                20+
              </span>
              <span className="text-zinc-500 text-[10px] sm:text-xs font-bold uppercase tracking-widest">
                Projects
              </span>
            </div>
            <div className="w-px h-12 bg-white/10"></div>
            <div className="flex flex-col">
              <span className="text-4xl font-black text-white mb-1 tracking-tighter">
                100%
              </span>
              <span className="text-zinc-500 text-[10px] sm:text-xs font-bold uppercase tracking-widest">
                Commitment
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right Content - Visuals */}
        <div className="relative h-[250px] sm:h-[400px] lg:h-[600px] w-full mt-10 lg:mt-0 lg:block flex justify-center items-center">
          {/* Main Large Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="absolute top-0 right-0 w-[85%] lg:w-[85%] h-full lg:h-[80%] rounded-[30px] lg:rounded-[40px] overflow-hidden border border-white/10 shadow-2xl z-20"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-[#060b11]/80 via-transparent to-cyan-500/20 mix-blend-overlay z-10 pointer-events-none"></div>
            <Image
              src="/images/saas_dashboard.png"
              alt="SaaS Dashboard Workspace"
              fill
              className="object-cover hover:scale-110 transition-transform duration-1000"
              priority
            />
          </motion.div>

          {/* Floating Small Image */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: [-10, 10, -10], opacity: 1 }}
            transition={{
              y: { repeat: Infinity, duration: 6, ease: "easeInOut" },
              opacity: { delay: 0.6, duration: 0.8 },
            }}
            className="absolute -bottom-10 lg:bottom-[5%] left-0 w-[60%] lg:w-[55%] aspect-[4/3] rounded-[24px] lg:rounded-[30px] overflow-hidden border border-white/10 shadow-neon z-30"
          >
            <Image
              src="/images/frontend_code.png"
              alt="Frontend Code"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Floating tech cards - Desktop Only to avoid clutter on mobile */}
          <motion.div
            initial={{ y: -15, opacity: 0 }}
            animate={{ y: [0, -15, 0], opacity: 1 }}
            transition={{
              y: { repeat: Infinity, duration: 5, ease: "easeInOut" },
              opacity: { delay: 1, duration: 0.8 },
            }}
            className="hidden lg:flex absolute top-[10%] -left-[5%] z-40 bg-[#060b11]/80 backdrop-blur-xl p-4 rounded-2xl border border-white/10 shadow-xl items-center gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
              <Terminal size={24} />
            </div>
            <div>
              <div className="text-white font-bold text-sm tracking-wide">
                Frontend
              </div>
              <div className="text-zinc-400 text-xs">React, Next.js</div>
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 15, opacity: 0 }}
            animate={{ y: [0, 15, 0], opacity: 1 }}
            transition={{
              y: { repeat: Infinity, duration: 4.5, ease: "easeInOut" },
              opacity: { delay: 0.8, duration: 0.8 },
            }}
            className="hidden lg:flex absolute bottom-[20%] -right-[5%] z-40 bg-[#060b11]/80 backdrop-blur-xl p-4 rounded-2xl border border-white/10 shadow-xl items-center gap-4"
          >
            <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center text-purple-400">
              <Database size={24} />
            </div>
            <div>
              <div className="text-white font-bold text-sm tracking-wide">
                Backend
              </div>
              <div className="text-zinc-400 text-xs">Node.js, NestJS</div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Background Glows */}
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-500/10 blur-[150px] rounded-full pointer-events-none -z-10"></div>
    </section>
  );
}
