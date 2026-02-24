"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Github, Twitter, Mail, Code2, Linkedin, Briefcase, Sparkles, Zap, Layers, Globe, Cpu, Palette } from "lucide-react";

const smoothEasing: [number, number, number, number] = [0.76, 0, 0.24, 1];

const skills = [
  { name: "React / Next.js", icon: Code2, level: 95 },
  { name: "TypeScript", icon: Layers, level: 90 },
  { name: "Framer Motion", icon: Sparkles, level: 88 },
  { name: "Tailwind CSS", icon: Palette, level: 92 },
  { name: "Node.js", icon: Cpu, level: 85 },
  { name: "Laravel", icon: Globe, level: 78 },
];

const experiences = [
  {
    year: "2024 — Present",
    role: "Senior Frontend Engineer",
    company: "Quantum Labs",
    description: "Leading the design system team, building scalable UI components and micro-interactions for a fintech platform serving 2M+ users.",
  },
  {
    year: "2022 — 2024",
    role: "Creative Developer",
    company: "Studio Noir",
    description: "Crafted award-winning interactive websites for luxury brands. Specialized in GSAP animations, WebGL experiences, and performance optimization.",
  },
  {
    year: "2021 — 2022",
    role: "Full-Stack Developer",
    company: "NovaTech",
    description: "Built and deployed SaaS products from concept to launch. Worked across the entire stack with React, Node.js, and PostgreSQL.",
  },
  {
    year: "2019 — 2021",
    role: "Junior Developer",
    company: "PixelWave Agency",
    description: "Started my career building responsive websites and learning modern JavaScript frameworks. Contributed to 30+ client projects.",
  },
];

const marqueeItems = ["Frontend", "Backend", "UI/UX", "Motion", "Design", "React", "Next.js", "TypeScript", "Three.js", "GSAP", "Tailwind", "Node.js"];

export default function Portfolio() {
  const [isLoading, setIsLoading] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    document.body.style.overflow = "hidden";
    const timer = setTimeout(() => {
      setIsLoading(false);
      document.body.style.overflow = "auto";
    }, 2400);
    return () => clearTimeout(timer);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    if (isTransitioning) return;

    document.body.style.overflow = "hidden";
    setIsTransitioning(true);

    setTimeout(() => {
      const target = document.getElementById(targetId);
      if (target) {
        document.documentElement.style.scrollBehavior = "auto";
        target.scrollIntoView();
        document.documentElement.style.scrollBehavior = "smooth";
      }
    }, 600);

    setTimeout(() => {
      setIsTransitioning(false);
      document.body.style.overflow = "auto";
    }, 600);
  };

  const navLinks = [
    { name: "Index", id: "hero" },
    { name: "Work", id: "work" },
    { name: "About", id: "about" },
    { name: "Skills", id: "skills" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-[#ededed] selection:bg-[#ff3333] selection:text-white font-sans overflow-x-hidden">

      {/* 1. EDITORIAL PRELOADER */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            key="preloader"
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#ededed] text-[#050505]"
            initial={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 1, ease: smoothEasing }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, ease: smoothEasing }}
              className="text-center"
            >
              <h1 className="text-6xl md:text-9xl font-black tracking-tighter uppercase">
                Loading
              </h1>
              <motion.div
                className="h-[2px] bg-[#050505] mt-8 mx-auto"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.8, ease: "easeInOut" }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. BRUTALIST WIPE TRANSITION */}
      <AnimatePresence>
        {isTransitioning && (
          <div className="fixed inset-0 z-[80] flex pointer-events-none">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="h-full flex-1 bg-[#ff3333]"
                initial={{ y: "100%" }}
                animate={{ y: "0%" }}
                exit={{ y: "-100%" }}
                transition={{ duration: 0.5, delay: i * 0.04, ease: smoothEasing }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* 3. FLOATING BOTTOM NAVBAR */}
      <motion.nav
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: isLoading ? 100 : 0, opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.8, delay: 0.8, ease: smoothEasing }}
      >
        <div className="flex items-center gap-1 md:gap-4 px-4 md:px-6 py-3 md:py-4 bg-[#111111]/80 backdrop-blur-xl border border-white/10 rounded-full shadow-2xl">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={(e) => handleNavClick(e, link.id)}
              className="text-[10px] md:text-sm font-medium uppercase tracking-widest text-neutral-400 hover:text-white transition-colors px-2 md:px-3 py-1 rounded-full hover:bg-white/10"
            >
              {link.name}
            </a>
          ))}
        </div>
      </motion.nav>

      <main className="px-4 md:px-12 pb-32">

        {/* ═══════════════════════════════════════════ */}
        {/* HERO: MASSIVE TYPOGRAPHY                    */}
        {/* ═══════════════════════════════════════════ */}
        <section id="hero" className="h-screen flex flex-col justify-center items-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={!isLoading && !isTransitioning ? { opacity: 1, scale: 1 } : {}}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: smoothEasing }}
            className="text-center w-full"
          >
            <h1 className="text-[12vw] leading-[0.85] font-black tracking-tighter uppercase">
              Creative
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ededed] to-[#555]">
                Developer
              </span>
            </h1>
            <p className="mt-8 text-neutral-400 text-lg md:text-2xl max-w-2xl mx-auto font-light">
              Crafting immersive digital experiences through code, motion, and design.
            </p>
          </motion.div>

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-12 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: isLoading ? 0 : 1 }}
            transition={{ delay: 2 }}
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2"
            >
              <div className="w-1 h-2 bg-white/40 rounded-full" />
            </motion.div>
          </motion.div>
        </section>


        {/* ═══════════════════════════════════════════ */}
        {/* WORK: BENTO BOX GRID                        */}
        {/* ═══════════════════════════════════════════ */}
        <section id="work" className="py-24 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: smoothEasing }}
          >
            <div className="flex items-end justify-between mb-12">
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase">Selected Work</h2>
              <p className="hidden md:block text-neutral-500 text-sm uppercase tracking-widest">2021 — 2025</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 auto-rows-[300px] md:auto-rows-[400px]">

            {/* Project 1 (Large Span) */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={!isTransitioning ? { opacity: 1, y: 0 } : {}}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, ease: smoothEasing }}
              className="md:col-span-2 bg-[#111] rounded-3xl border border-white/5 p-8 relative group overflow-hidden flex flex-col justify-between hover:border-[#ff3333]/50 transition-colors cursor-pointer"
            >
              <div className="flex justify-between items-start z-10">
                <div className="py-1 px-4 border border-white/20 rounded-full text-xs uppercase tracking-widest">E-Commerce</div>
                <ArrowUpRight size={32} className="text-neutral-500 group-hover:text-[#ff3333] group-hover:rotate-45 transition-all duration-300" />
              </div>
              <div className="z-10">
                <h3 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">Aura Studio</h3>
                <p className="text-neutral-400">Next.js • Framer Motion • Stripe</p>
              </div>
              <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-[#ff3333]/10 blur-3xl rounded-full group-hover:bg-[#ff3333]/20 transition-all duration-700" />
            </motion.div>

            {/* Project 2 (Square) */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={!isTransitioning ? { opacity: 1, y: 0 } : {}}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, delay: 0.1, ease: smoothEasing }}
              className="md:col-span-1 bg-[#111] rounded-3xl border border-white/5 p-8 relative group overflow-hidden flex flex-col justify-between hover:border-white/30 transition-colors cursor-pointer"
            >
              <div className="flex justify-between items-start z-10">
                <div className="py-1 px-4 border border-white/20 rounded-full text-xs uppercase tracking-widest">SaaS</div>
                <ArrowUpRight size={32} className="text-neutral-500 group-hover:text-white group-hover:rotate-45 transition-all duration-300" />
              </div>
              <div className="z-10">
                <h3 className="text-3xl font-bold tracking-tight mb-2">Vault.ai</h3>
                <p className="text-neutral-400">React • Tailwind • OpenAI</p>
              </div>
            </motion.div>

            {/* Project 3 (Square) */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={!isTransitioning ? { opacity: 1, y: 0 } : {}}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: smoothEasing }}
              className="md:col-span-1 bg-[#111] rounded-3xl border border-white/5 p-8 relative group overflow-hidden flex flex-col justify-between hover:border-white/30 transition-colors cursor-pointer"
            >
              <div className="flex justify-between items-start z-10">
                <div className="py-1 px-4 border border-white/20 rounded-full text-xs uppercase tracking-widest">Web3</div>
                <ArrowUpRight size={32} className="text-neutral-500 group-hover:text-white group-hover:rotate-45 transition-all duration-300" />
              </div>
              <div className="z-10">
                <h3 className="text-3xl font-bold tracking-tight mb-2">Nexus</h3>
                <p className="text-neutral-400">Solidity • Ethers.js</p>
              </div>
            </motion.div>

            {/* Project 4 (Large Span Bottom) */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={!isTransitioning ? { opacity: 1, y: 0 } : {}}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.8, delay: 0.3, ease: smoothEasing }}
              className="md:col-span-2 bg-neutral-200 text-neutral-950 rounded-3xl p-8 relative group overflow-hidden flex flex-col justify-between cursor-pointer"
            >
              <div className="flex justify-between items-start z-10">
                <div className="py-1 px-4 border border-black/20 rounded-full text-xs uppercase tracking-widest font-bold">Agency</div>
                <ArrowUpRight size={32} className="text-neutral-500 group-hover:text-black group-hover:rotate-45 transition-all duration-300" />
              </div>
              <div className="z-10">
                <h3 className="text-4xl md:text-5xl font-bold tracking-tight mb-2">Onyx Design</h3>
                <p className="text-neutral-600 font-medium">GSAP • Three.js • Next.js</p>
              </div>
            </motion.div>

          </div>
        </section>

        {/* ═══════════════════════════════════════════ */}
        {/* ABOUT ME                                    */}
        {/* ═══════════════════════════════════════════ */}
        <section id="about" className="py-32 max-w-7xl mx-auto border-t border-white/5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">
            {/* Left: Big heading + text */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: smoothEasing }}
            >
              <p className="text-[#ff3333] uppercase tracking-widest text-sm font-bold mb-6">About Me</p>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase leading-[0.9] mb-8">
                I build things <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff3333] to-[#ff6b6b]">
                  that inspire.
                </span>
              </h2>
              <div className="space-y-6 text-neutral-400 text-lg leading-relaxed">
                <p>
                  I'm a design-driven developer with 5+ years of experience turning complex ideas into elegant, performant digital products. I obsess over the details — from the easing curve of an animation to the architecture of a scalable system.
                </p>
                <p>
                  My approach blends creative design with technical precision. Every line of code I write aims to create interfaces that feel alive, purposeful, and delightful to use.
                </p>
                <p>
                  When I'm not coding, you'll find me exploring generative art, contributing to open-source projects, or experimenting with new web technologies.
                </p>
              </div>
            </motion.div>

            {/* Right: Stats + quick info */}
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2, ease: smoothEasing }}
              className="flex flex-col justify-center"
            >
              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-6 mb-12">
                {[
                  { number: "1", label: "Projects Completed" },
                  { number: "5+", label: "Years Experience" },
                  { number: "1", label: "Happy Clients" },
                  { number: "0", label: "Awards Won" },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 * i, ease: smoothEasing }}
                    className="bg-[#111] border border-white/5 rounded-2xl p-6 text-center hover:border-[#ff3333]/30 transition-colors"
                  >
                    <div className="text-4xl md:text-5xl font-black tracking-tight text-white mb-2">{stat.number}</div>
                    <div className="text-neutral-500 text-sm uppercase tracking-wider">{stat.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Quick info */}
              <div className="space-y-4 border-t border-white/5 pt-8">
                {[
                  { label: "Location", value: "Indonesia" },
                  { label: "Availability", value: "Open for Projects" },
                  { label: "Languages", value: "English, Indonesia" },
                ].map((info, i) => (
                  <div key={i} className="flex justify-between items-center py-3 border-b border-white/5">
                    <span className="text-neutral-500 uppercase tracking-wider text-sm">{info.label}</span>
                    <span className="text-white font-medium">{info.value}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════════════════════════ */}
        {/* SKILLS / TECH STACK                         */}
        {/* ═══════════════════════════════════════════ */}
        <section id="skills" className="py-32 max-w-7xl mx-auto border-t border-white/5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: smoothEasing }}
          >
            <p className="text-[#ff3333] uppercase tracking-widest text-sm font-bold mb-6">What I Do</p>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-16">Tech Stack //</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {skills.map((skill, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.08 * i, ease: smoothEasing }}
                className="group bg-[#111] border border-white/5 rounded-2xl p-8 hover:border-[#ff3333]/30 transition-all duration-500 relative overflow-hidden"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-[#ff3333]/10 transition-colors">
                    <skill.icon size={24} className="text-neutral-400 group-hover:text-[#ff3333] transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold tracking-tight">{skill.name}</h3>
                  </div>
                </div>
                {/* Progress bar */}
                <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#ff3333] to-[#ff6b6b] rounded-full"
                    initial={{ width: "0%" }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.3 + 0.08 * i, ease: smoothEasing }}
                  />
                </div>
                <div className="mt-3 flex justify-between text-sm">
                  <span className="text-neutral-600">Proficiency</span>
                  <span className="text-neutral-400 font-mono">{skill.level}%</span>
                </div>
                {/* Hover glow */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-[#ff3333]/0 group-hover:bg-[#ff3333]/5 blur-3xl rounded-full transition-all duration-700" />
              </motion.div>
            ))}
          </div>

          {/* Additional tools marquee */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-16 flex flex-wrap gap-3 justify-center"
          >
            {["Git", "Docker", "Figma", "AWS", "Prisma", "PostgreSQL", "Redis", "GraphQL", "REST API", "CI/CD", "Vercel", "Supabase"].map((tool, i) => (
              <span
                key={i}
                className="px-5 py-2.5 border border-white/10 rounded-full text-sm text-neutral-400 hover:text-white hover:border-[#ff3333]/50 hover:bg-[#ff3333]/5 transition-all duration-300 cursor-default"
              >
                {tool}
              </span>
            ))}
          </motion.div>
        </section>

        {/* ═══════════════════════════════════════════ */}
        {/* EXPERIENCE TIMELINE                         */}
        {/* ═══════════════════════════════════════════ */}
        <section className="py-32 max-w-7xl mx-auto border-t border-white/5">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: smoothEasing }}
          >
            <p className="text-[#ff3333] uppercase tracking-widest text-sm font-bold mb-6">Career Path</p>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase mb-16">Experience //</h2>
          </motion.div>

          <div className="space-y-0">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.7, delay: 0.1 * i, ease: smoothEasing }}
                className="group border-b border-white/5 py-10 md:py-12 hover:bg-white/[0.02] transition-colors px-4 -mx-4 rounded-xl cursor-default"
              >
                <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-12">
                  {/* Year Column */}
                  <div className="md:w-48 shrink-0">
                    <span className="text-[#ff3333] font-mono text-sm tracking-wider">{exp.year}</span>
                  </div>
                  {/* Role + Company */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-3">
                      <h3 className="text-2xl md:text-3xl font-bold tracking-tight">{exp.role}</h3>
                      <span className="hidden md:block text-neutral-600">—</span>
                      <span className="text-neutral-400 text-lg">{exp.company}</span>
                    </div>
                    <p className="text-neutral-500 leading-relaxed max-w-2xl">{exp.description}</p>
                  </div>
                  {/* Arrow */}
                  <div className="hidden md:flex items-center">
                    <Briefcase size={20} className="text-neutral-700 group-hover:text-[#ff3333] transition-colors" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>



        {/* ═══════════════════════════════════════════ */}
        {/* CONTACT                                     */}
        {/* ═══════════════════════════════════════════ */}
        <section id="contact" className="py-32 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-16 justify-between items-start md:items-end">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: smoothEasing }}
              className="max-w-xl"
            >
              <p className="text-[#ff3333] uppercase tracking-widest text-sm font-bold mb-6">Get in Touch</p>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mb-6">Let&apos;s Build <br />Something.</h2>
              <p className="text-neutral-400 text-xl leading-relaxed mb-8">
                Based in Indonesia. I&apos;m currently open for freelance opportunities and full-time roles in design-engineering.
              </p>
              <a href="mailto:hello@example.com" className="group inline-flex items-center gap-4 text-2xl font-bold uppercase tracking-wide hover:text-[#ff3333] transition-colors">
                Send an Email
                <span className="p-4 bg-white text-black rounded-full group-hover:bg-[#ff3333] group-hover:text-white transition-colors">
                  <ArrowUpRight size={24} />
                </span>
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, delay: 0.2, ease: smoothEasing }}
              className="flex flex-row md:flex-col gap-4"
            >
              {[
                { icon: Github, label: "GitHub", href: "#" },
                { icon: Linkedin, label: "LinkedIn", href: "#" },
                { icon: Twitter, label: "Twitter", href: "#" },
                { icon: Mail, label: "Mail", href: "mailto:hello@example.com" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  aria-label={social.label}
                  className="w-14 h-14 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300 group"
                >
                  <social.icon size={22} />
                </a>
              ))}
            </motion.div>
          </div>

          {/* Footer line */}
          <div className="mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-neutral-600 text-sm">
            <span>© 2025 Portfolio. All rights reserved.</span>
          </div>
        </section>

      </main>
    </div>
  );
}