"use client";
import { motion } from "framer-motion";
import {
  LayoutGrid,
  Server,
  Database,
  Activity,
  Paintbrush,
  Wrench,
  Cloud,
  Box,
} from "lucide-react";

const skills = [
  {
    category: "Frontend",
    icon: <LayoutGrid className="w-5 h-5 text-cyan-400" />,
    color: "from-cyan-500/20 to-transparent",
    border: "group-hover:border-cyan-500/50",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Responsive Design",
    ],
  },
  {
    category: "Backend",
    icon: <Server className="w-5 h-5 text-purple-400" />,
    color: "from-purple-500/20 to-transparent",
    border: "group-hover:border-purple-500/50",
    items: ["Node.js", "NestJS", "REST APIs", "Microservices"],
  },
  {
    category: "Databases & State",
    icon: <Database className="w-5 h-5 text-blue-400" />,
    color: "from-blue-500/20 to-transparent",
    border: "group-hover:border-blue-500/50",
    items: ["PostgreSQL", "MongoDB", "Redis", "TanStack Query", "Zustand"],
  },
  {
    category: "Infra & Cloud",
    icon: <Cloud className="w-5 h-5 text-teal-400" />,
    color: "from-teal-500/20 to-transparent",
    border: "group-hover:border-teal-500/50",
    items: ["AWS Amplify", "BullMQ", "Socket.io"],
  },
  {
    category: "Styling",
    icon: <Paintbrush className="w-5 h-5 text-pink-400" />,
    color: "from-pink-500/20 to-transparent",
    border: "group-hover:border-pink-500/50",
    items: ["Tailwind CSS", "PrimeReact", "Ant Design"],
  },
  {
    category: "DevOps & Tools",
    icon: <Wrench className="w-5 h-5 text-yellow-400" />,
    color: "from-yellow-500/20 to-transparent",
    border: "group-hover:border-yellow-500/50",
    items: ["Vite", "Webpack", "Git/GitHub", "Sentry", "PostHog", "Grafana"],
  },
];

export function SkillsSection() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto min-h-[70vh] relative z-10 flex flex-col justify-center">
      <div className="text-center mb-16 md:mb-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-md w-fit mb-6"
        >
          <Box className="w-4 h-4 text-cyan-400" />
          <span className="text-cyan-300 text-xs sm:text-sm font-semibold tracking-wide uppercase">
            Technical Arsenal
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-white text-5xl md:text-7xl font-black tracking-tight mb-6"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600">
            CORE EXPERTISE
          </span>
        </motion.h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {skills.map((skill, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className={`group bg-[#0f172a]/80 backdrop-blur-xl rounded-[32px] p-8 border border-white/5 relative overflow-hidden transition-all duration-500 hover:-translate-y-2 shadow-xl ${skill.border} hover:shadow-2xl`}
          >
            {/* Hover Gradient Background */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${skill.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
            ></div>

            <div className="relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform duration-500">
                {skill.icon}
              </div>

              <h3 className="text-white text-xl font-bold mb-6 tracking-tight">
                {skill.category}
              </h3>

              <div className="flex flex-wrap gap-2">
                {skill.items.map((item, i) => (
                  <span
                    key={i}
                    className="px-3 py-1.5 bg-[#060b11]/50 border border-white/10 rounded-lg text-sm text-zinc-300 group-hover:border-white/20 transition-colors"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[1000px] h-[600px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>
    </section>
  );
}
