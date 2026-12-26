"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Users,
  MessageSquare,
  MousePointer2,
  Save,
  Palette,
  Paintbrush,
  Link as LinkIcon,
  Github,
} from "lucide-react";
import Link from "next/link";

export function ProjectSection() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto min-h-[80vh] flex flex-col justify-center relative z-10">
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] h-[600px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>

      <div className="text-center mb-16 md:mb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 backdrop-blur-md w-fit mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse shadow-[0_0_10px_rgba(192,132,252,0.8)]"></span>
          <span className="text-purple-300 text-xs sm:text-sm font-semibold tracking-wide uppercase">
            Featured Highlight
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white text-5xl md:text-7xl font-black tracking-tight mb-6"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-600">
            CollabBoard
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto font-medium"
        >
          A real-time whiteboard where multiple users draw, ideate, and create
          together seamlessly.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 auto-rows-[minmax(180px,auto)]">
        {/* Main Product Image (Spans Custom Layout) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-12 lg:col-span-8 row-span-2 rounded-[32px] overflow-hidden border border-white/10 relative group bg-[#0f172a] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)]"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-[#060b11] via-transparent to-transparent opacity-80 z-10"></div>

          <Image
            src="/images/collabboard.png"
            alt="CollabBoard Real-time Whiteboard"
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />

          {/* CSS Fallback UI (retained from original) */}
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 bg-[#1a1b26] image-fallback z-0">
            <div className="w-20 h-20 bg-[#24283b] rounded-2xl border border-white/5 flex items-center justify-center mb-6 shadow-2xl">
              <Paintbrush className="w-10 h-10 text-[#7aa2f7]" />
            </div>
            <h3 className="text-3xl font-black text-white tracking-tight mb-3">
              Welcome to CollabBoard
            </h3>
            <p className="text-[#a9b1d6] text-center max-w-sm mb-10">
              Enter a name to join the canvas and start drawing with your team
              instantly.
            </p>

            <div className="w-full max-w-md p-6 bg-[#16161e]/80 backdrop-blur-md border border-white/5 rounded-2xl shadow-xl flex flex-col gap-5">
              <div className="space-y-1.5">
                <label className="text-xs text-[#565f89] font-bold tracking-widest uppercase">
                  Display Name
                </label>
                <div className="h-12 w-full bg-[#1a1b26] border border-[#292e42] rounded-xl flex items-center px-4 text-[#c0caf5]">
                  <span className="animate-pulse font-light">
                    Enter your name...
                  </span>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="flex-1 py-3.5 bg-gradient-to-r from-[#7aa2f7] to-[#bb9af7] bg-[length:200%_auto] text-[#1a1b26] font-black rounded-xl hover:bg-right transition-all duration-500 shadow-[0_0_20px_rgba(122,162,247,0.3)]">
                  Create Room
                </button>
              </div>
            </div>
          </div>

          <div className="absolute bottom-0 left-0 p-8 md:p-10 z-20 w-full flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 backdrop-blur-md border border-cyan-400/30 flex items-center justify-center">
                  <Palette className="text-cyan-400 w-5 h-5" />
                </div>
                <h3 className="text-white text-2xl font-bold">
                  Infinite Canvas
                </h3>
              </div>
              <p className="text-zinc-300 max-w-md">
                Synchronized drawing state engineered for low-latency visual
                collaboration.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4 self-start md:self-auto w-full md:w-auto">
              <a
                href="https://github.com/Dhanushkodi-Rajendran/Real-Time-Collaboration-Whiteboard/tree/main"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full md:w-auto items-center justify-center gap-2 px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white text-sm font-bold backdrop-blur-md transition-all hover:scale-105"
              >
                <Github size={16} /> Code
              </a>
              <Link
                href="#"
                className="flex w-full md:w-auto items-center justify-center gap-2 px-6 py-3 rounded-full bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 text-sm font-bold backdrop-blur-md transition-all hover:scale-105"
              >
                <LinkIcon size={16} /> Live Demo
              </Link>
            </div>
          </div>

          <style jsx>{`
            img[style*="display: none"] + .image-fallback {
              display: flex !important;
            }
            .image-fallback {
              display: none;
            }
          `}</style>
        </motion.div>

        {/* Features Bento Box */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="md:col-span-12 lg:col-span-4 bg-surface/40 backdrop-blur-xl rounded-[32px] border border-white/10 p-8 flex flex-col gap-6 shadow-xl hover:border-cyan-500/30 transition-colors"
        >
          <h3 className="text-white text-xl font-bold flex items-center gap-3 pb-4 border-b border-white/10">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]"></span>
            Core Features
          </h3>

          <div className="flex flex-col gap-5 flex-1 justify-center">
            {[
              { icon: <Paintbrush size={18} />, text: "Real-time drawing" },
              { icon: <Users size={18} />, text: "Multiplayer rooms" },
              {
                icon: <MousePointer2 size={18} />,
                text: "Live cursor presence",
              },
              { icon: <MessageSquare size={18} />, text: "Integrated Chat" },
              { icon: <Save size={18} />, text: "Save & export board" },
            ].map((feature, i) => (
              <div
                key={i}
                className="flex items-center gap-4 text-zinc-300 group"
              >
                <div className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:bg-cyan-500/20 group-hover:scale-110 transition-all">
                  {feature.icon}
                </div>
                <span className="font-medium">{feature.text}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Tech Stack Bento Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="md:col-span-6 lg:col-span-7 bg-surface/40 backdrop-blur-xl rounded-[32px] border border-white/10 p-8 flex flex-col justify-center gap-6 shadow-xl hover:border-purple-500/30 transition-colors"
        >
          <div className="flex items-center justify-between">
            <h3 className="text-white text-xl font-bold flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-400 shadow-[0_0_10px_rgba(192,132,252,0.8)]"></span>
              Architecture
            </h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {[
              "React",
              "Canvas API",
              "Node.js",
              "Express",
              "Socket.io",
              "Redis",
              "TypeScript",
            ].map((tech, i) => (
              <span
                key={i}
                className="px-5 py-2.5 bg-[#060b11] border border-white/10 rounded-xl text-sm font-semibold text-zinc-200 hover:border-purple-500/50 hover:text-purple-300 transition-colors shadow-inner"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

        {/* "Why it's good" Bento Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="md:col-span-6 lg:col-span-5 bg-gradient-to-br from-cyan-900/40 to-purple-900/40 backdrop-blur-xl rounded-[32px] border border-white/10 p-8 flex flex-col justify-center relative overflow-hidden group hover:border-white/30 transition-colors"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-transparent -translate-x-[100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>

          <h3 className="text-2xl font-black text-white mb-3 tracking-tight">
            The Impact
          </h3>
          <p className="text-cyan-100/70 text-base leading-relaxed font-medium">
            Demonstrates deep understanding of WebSockets for latency-critical
            applications, synchronized state management across clients, and
            advanced Canvas API manipulation in a modern React architecture.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
