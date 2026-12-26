"use client";

import { motion } from "framer-motion";
import { Phone, Mail, Github, Linkedin, ArrowUpRight } from "lucide-react";

export function ContactSection() {
  const contactLinks = [
    {
      title: "Email",
      value: "dhanushkodi392@gmail.com",
      href: "mailto:dhanushkodi392@gmail.com",
      icon: <Mail className="w-6 h-6 text-cyan-400" />,
      color:
        "hover:border-cyan-500/50 hover:shadow-[0_0_30px_rgba(34,211,238,0.2)]",
    },
    {
      title: "Phone",
      value: "9600325408",
      href: "tel:9600325408",
      icon: <Phone className="w-6 h-6 text-purple-400" />,
      color:
        "hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(192,132,252,0.2)]",
    },
    {
      title: "GitHub",
      value: "Dhanushkodi-Rajendran",
      href: "https://github.com/Dhanushkodi-Rajendran",
      icon: <Github className="w-6 h-6 text-white" />,
      color:
        "hover:border-white/50 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]",
    },
    {
      title: "LinkedIn",
      value: "Connect with me",
      href: "https://www.linkedin.com/in/dhanushkodi-r-4b6a161b7/",
      icon: <Linkedin className="w-6 h-6 text-blue-400" />,
      color:
        "hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]",
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 px-6 max-w-7xl mx-auto relative z-10 w-full mb-10"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] h-[600px] bg-cyan-500/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>

      <div className="text-center mb-16 md:mb-24">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-purple-500 mb-6 tracking-tight drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]"
        >
          LET&apos;S CONNECT
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-zinc-400 text-lg max-w-2xl mx-auto font-medium"
        >
          Open for opportunities, collaboration, and networking. Check out my
          links below.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        {contactLinks.map((link, idx) => (
          <motion.a
            key={idx}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className={`group bg-[#0f172a]/80 backdrop-blur-xl rounded-[32px] p-8 border border-white/5 relative overflow-hidden transition-all duration-500 hover:-translate-y-2 flex flex-col items-center text-center shadow-xl hover:shadow-2xl ${link.color}`}
          >
            <div className="absolute top-6 right-6 opacity-0 translate-x-4 -translate-y-4 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-500">
              <ArrowUpRight className="w-5 h-5 text-zinc-400 group-hover:text-white" />
            </div>

            <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform duration-500">
              {link.icon}
            </div>

            <h3 className="text-white text-xl font-bold mb-2 tracking-tight">
              {link.title}
            </h3>
            <p className="text-zinc-400 text-sm font-medium">{link.value}</p>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
