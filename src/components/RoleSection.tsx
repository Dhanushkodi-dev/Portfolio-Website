"use client";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function RoleSection() {
  return (
    <section className="py-32 px-6 max-w-7xl mx-auto min-h-screen">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-white font-black text-5xl md:text-7xl mb-24 text-neon tracking-tight"
      >
        FULL-STACK
        <br />
        DEVELOPER ROLE
      </motion.h2>

      <div className="flex flex-col lg:flex-row gap-16 relative items-center">
        {/* Left Vertical Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="w-full lg:w-[450px] h-[650px] shrink-0 relative rounded-[40px] rounded-tr-[120px] rounded-bl-[60px] overflow-hidden border border-white/5 shadow-neon z-10"
        >
          <Image
            src="/images/profile_coding.png"
            alt="Full Stack Developer"
            fill
            className="object-cover hover:scale-105 transition-transform duration-700"
          />
        </motion.div>

        {/* Right Content Block overlaying slightly if on desktop */}
        <div className="flex-1 flex flex-col z-20">
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-6 mb-16 bg-surface p-6 rounded-[32px] rounded-br-none border border-white/10 shadow-xl"
          >
            <div className="w-16 h-16 rounded-full border border-cyan-400 flex items-center justify-center text-cyan-400 shrink-0">
              <ArrowRight size={26} />
            </div>
            <h3 className="text-white text-3xl md:text-4xl font-bold leading-tight">
              Combining Front-
              <br />
              End and Back-End
            </h3>
          </motion.div>

          <div className="space-y-16 pl-6">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="text-cyan-400 text-sm tracking-widest font-bold uppercase mb-4 opacity-90">
                Cross-Domain Responsibility
              </h4>
              <p className="text-white text-xl md:text-2xl font-semibold leading-relaxed max-w-2xl">
                Full-stack developers work across both front-end interfaces and
                back-end systems, managing workflows that connect user
                interactions with databases, servers, and application logic
                efficiently.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex gap-6"
            >
              <div className="w-12 h-2.5 bg-cyan-400 mt-2.5 rounded-full shadow-neon shrink-0"></div>
              <div>
                <h4 className="text-cyan-400 text-sm tracking-widest font-bold uppercase mb-4 opacity-90">
                  System Integration
                </h4>
                <p className="text-white text-xl md:text-2xl font-semibold leading-relaxed max-w-2xl">
                  They ensure seamless communication between system layers,
                  improving development efficiency, consistency, scalability,
                  and overall application reliability.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
