"use client";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function ToolsSection() {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Left Side Lists */}
        <div className="pt-10">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-white text-5xl font-bold mb-20 leading-[1.1]"
          >
            Development
            <br />
            Support Systems
          </motion.h2>

          <div className="space-y-16">
            {[
              {
                title: "Development\nEnvironment",
                desc: "Code editors and development environments used for writing, organizing, and maintaining clean, structured source code efficiently.",
              },
              {
                title: "Version\nControl",
                desc: "Version control systems that track changes, support collaboration, and preserve project history reliably.",
              },
              {
                title: "Development\nFrameworks",
                desc: "Frameworks and libraries that enable faster development, improved structure, and scalable application architecture.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="flex gap-10 group"
              >
                <div className="w-[140px] shrink-0">
                  <h3 className="text-white font-bold text-lg whitespace-pre-line leading-tight mb-4 group-hover:text-cyan-400 transition-colors">
                    {item.title}
                  </h3>
                  <div className="w-8 h-2.5 bg-cyan-400 rounded-full shadow-neon transition-all duration-300 group-hover:w-full opacity-80 group-hover:opacity-100"></div>
                </div>
                <p className="text-zinc-300 text-[17px] leading-relaxed max-w-sm pt-1">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Side Complex Images */}
        <div className="relative min-h-[700px] flex items-center justify-end">
          <div className="absolute top-10 right-20 w-20 h-20 rounded-full border border-cyan-400 flex items-center justify-center text-cyan-400 bg-surface z-30">
            <ArrowRight size={32} />
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="absolute top-0 right-0 w-[90%] h-[450px] rounded-[50px] rounded-bl-[120px] overflow-hidden border border-white/5 shadow-neon z-10"
          >
            <Image
              src="/images/tools_screen.png"
              alt="Tools"
              fill
              className="object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="absolute bottom-24 right-[25%] w-[80%] h-[350px] rounded-[50px] rounded-tl-[120px] overflow-hidden border border-white/10 shadow-neon z-20 drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
          >
            <Image
              src="/images/hero_workspace.png"
              alt="Workspace Overlay"
              fill
              className="object-cover"
            />
          </motion.div>

          <motion.h3
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="absolute -bottom-10 right-0 text-5xl md:text-6xl lg:text-7xl font-black text-white text-neon z-40 drop-shadow-2xl text-right tracking-tight leading-[1.05]"
          >
            TOOLS AND
            <br />
            TECHNOLOGIES
          </motion.h3>
        </div>
      </div>
    </section>
  );
}
