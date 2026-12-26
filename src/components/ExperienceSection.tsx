"use client";

import { motion } from "framer-motion";
import {
  Cloud,
  Code2,
  Calendar,
  Briefcase,
  TerminalSquare,
} from "lucide-react";

const experiences = [
  {
    id: "astraops",
    role: "Software Engineer – Full-Stack Developer",
    company: "AstraOps",
    period: "Nov 2024 – Present",
    icon: (
      <Cloud className="w-6 h-6 text-cyan-400 group-hover:text-black transition-colors" />
    ),
    responsibilities: [
      "Contributed to a multi-cloud SaaS platform by developing scalable frontend features using React.js, TypeScript, and Vite.",
      "Built drag-and-drop infrastructure workflows using React Flow for visual cloud resource orchestration.",
      "Developed backend APIs with NestJS to support AWS and Azure infrastructure provisioning.",
      "Implemented real-time deployment status updates using Socket.io for live infrastructure monitoring.",
      "Improved performance using Redis caching and BullMQ for asynchronous background job processing.",
      "Integrated PostHog feature flags and monitoring tools like Sentry and Grafana for observability and controlled releases.",
    ],
  },
  {
    id: "pirai",
    role: "Software Engineer – Frontend Developer",
    company: "Pirai Infotech Pvt Ltd",
    period: "Feb 2023 – Nov 2024",
    icon: (
      <Code2 className="w-6 h-6 text-purple-400 group-hover:text-black transition-colors" />
    ),
    responsibilities: [
      "Developed responsive web applications using React.js and Next.js, building scalable and maintainable frontend architectures.",
      "Built mobile-first UI components using HTML, CSS, and Tailwind CSS, ensuring cross-browser and cross-device compatibility.",
      "Integrated REST APIs and optimized data fetching and routing (Next.js Pages & App Router) to improve application performance.",
      "Collaborated with backend teams and used Git/GitHub for version control, code reviews, and efficient team collaboration.",
    ],
  },
];

export function ExperienceSection() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto min-h-screen relative z-10">
      <div className="text-center mb-20 md:mb-32">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-white text-5xl md:text-7xl font-black tracking-tight mb-6"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
            EXPERIENCE
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto"
        >
          My professional journey building scalable software systems and leading
          technical initiatives.
        </motion.p>
      </div>

      <div className="relative isolate">
        {/* Timeline Desktop Line */}
        <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-cyan-500/30 to-transparent -translate-x-1/2"></div>
        {/* Timeline Mobile Line */}
        <div className="lg:hidden absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-cyan-500/30 to-transparent"></div>

        <div className="flex flex-col gap-16 md:gap-24 relative">
          {experiences.map((exp, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.1,
                  ease: "easeOut",
                }}
                className={`relative flex flex-col lg:flex-row items-center gap-8 lg:gap-16 w-full ${isEven ? "lg:flex-row-reverse" : ""}`}
              >
                {/* Timeline Node Desktop */}
                <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-y-1/2 -translate-x-1/2 w-16 h-16 items-center justify-center z-20">
                  <div className="w-14 h-14 rounded-full bg-[#060b11] border-2 border-cyan-400/50 shadow-[0_0_20px_rgba(34,211,238,0.3)] flex items-center justify-center group peer hover:bg-cyan-400 hover:scale-110 transition-all duration-300">
                    {exp.icon}
                  </div>
                </div>

                {/* Timeline Node Mobile */}
                <div className="lg:hidden absolute left-8 top-12 -translate-x-1/2 w-12 h-12 flex items-center justify-center z-20">
                  <div className="w-10 h-10 rounded-full bg-[#060b11] border-2 border-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.3)] flex items-center justify-center">
                    {exp.icon}
                  </div>
                </div>

                {/* Content Card Wrapper */}
                <div
                  className={`w-full lg:w-1/2 pl-20 lg:pl-0 ${isEven ? "lg:pr-16 text-left lg:text-right" : "lg:pl-16 text-left"}`}
                >
                  <div className="bg-surface/50 backdrop-blur-xl rounded-[32px] p-8 md:p-12 border border-white/10 hover:border-cyan-500/50 shadow-2xl relative overflow-hidden group transition-all duration-500 hover:shadow-neon">
                    {/* Minimal decorative glows */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 blur-[100px] rounded-full pointer-events-none group-hover:bg-cyan-500/10 transition-colors duration-700"></div>

                    <div className="relative z-10 flex flex-col gap-6">
                      <div
                        className={`flex flex-col gap-4 ${isEven ? "lg:items-end" : "items-start"}`}
                      >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-xs font-bold text-zinc-300 backdrop-blur-sm shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
                          <Calendar size={14} className="text-cyan-400" />
                          {exp.period}
                        </div>

                        <div>
                          <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight mb-2">
                            {exp.company}
                          </h3>
                          <div
                            className={`text-cyan-400 font-bold text-lg md:text-xl flex items-center gap-2 ${isEven ? "lg:justify-end" : ""}`}
                          >
                            <Briefcase size={20} />
                            {exp.role}
                          </div>
                        </div>
                      </div>

                      <div className="w-full h-px bg-gradient-to-r from-white/10 via-white/5 to-transparent"></div>

                      <ul className="flex flex-col gap-4">
                        {exp.responsibilities.map((resp, i) => (
                          <li
                            key={i}
                            className={`flex ${isEven ? "lg:flex-row-reverse lg:text-right" : ""} gap-4 group/item items-start`}
                          >
                            <div className="mt-1.5 shrink-0 flex items-center justify-center">
                              <TerminalSquare
                                size={16}
                                className="text-cyan-500/50 group-hover/item:text-cyan-400 transition-colors"
                              />
                            </div>
                            <span className="text-zinc-400 text-sm md:text-[15px] leading-relaxed group-hover/item:text-zinc-200 transition-colors">
                              {resp}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Spacer for empty side of timeline on Desktop */}
                <div className="hidden lg:block lg:w-1/2"></div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
