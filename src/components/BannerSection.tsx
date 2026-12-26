"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export function BannerSection() {
  return (
    <section className="relative w-full h-[50vh] min-h-[400px] mt-24 mb-10 overflow-hidden rounded-[40px] border border-white/5 mx-auto max-w-7xl px-6 group shadow-2xl">
      <div className="absolute inset-0 z-0 overflow-hidden rounded-[40px]">
        {/* Animated Background Image */}
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{
            duration: 10,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
          className="w-full h-full"
        >
          <Image
            src="/images/code_background.png"
            alt="Code Background"
            fill
            className="object-cover opacity-30 select-none pointer-events-none mix-blend-luminosity"
          />
        </motion.div>

        {/* Complex Gradient Overlays */}
        <div className="absolute inset-0 bg-blue-900/20 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-[#060b11]/60"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#060b11] via-transparent to-[#060b11]"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/30 via-transparent to-purple-900/30 mix-blend-screen"></div>

        {/* Animated Glow Elements */}
        <div className="absolute top-1/2 left-1/4 w-[300px] h-[300px] bg-cyan-500/20 blur-[100px] rounded-full mix-blend-screen group-hover:bg-cyan-500/30 transition-colors duration-1000 -translate-y-1/2"></div>
        <div className="absolute top-1/2 right-1/4 w-[300px] h-[300px] bg-purple-500/20 blur-[100px] rounded-full mix-blend-screen group-hover:bg-purple-500/30 transition-colors duration-1000 -translate-y-1/2"></div>
      </div>

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="px-6 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-md mb-8"
        >
          <span className="text-cyan-300 text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
            Let&apos;s build something amazing
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/50 text-5xl md:text-7xl lg:text-[7rem] font-black tracking-[0.1em] text-center mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]"
        >
          WEB
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 drop-shadow-[0_0_30px_rgba(34,211,238,0.5)]">
            DEVELOPER
          </span>
        </motion.h2>

        <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full shadow-[0_0_15px_rgba(34,211,238,0.5)] mt-4"></div>
      </div>

      <div className="absolute bottom-8 w-full text-center z-10 px-6">
        <div className="flex items-center justify-center gap-4">
          <div className="h-px bg-white/20 w-12 md:w-24"></div>
          <p className="text-zinc-400 font-bold tracking-[0.4em] text-xs uppercase">
            PORTFOLIO
          </p>
          <div className="h-px bg-white/20 w-12 md:w-24"></div>
        </div>
      </div>
    </section>
  );
}
