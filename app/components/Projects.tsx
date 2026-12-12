"use client";

import Image from "next/image";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Apple, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "DigiCash Wallet App",
    playStore: "https://play.google.com/store/apps/details?id=com.digicash.digital.digicash&hl=en_IN",
    playStoreLabel: "Merchant App",
    customerPlayStore: "https://play.google.com/store/apps/details?id=com.digicash.customerapp.digicash_customer&hl=en_IN",
    description:
      "A secure fintech wallet platform with dedicated Merchant and Customer apps. Includes wallet management, PIN reset flows, and biometric authentication, built with Provider and MVVM architecture.",
    tags: ["Flutter", "Provider", "MVVM", "Firebase", "Biometrics"],
    logo: "/images/digicash-logo.png",
    slug: "digicash",
    gradient: "from-green-500/20 to-emerald-600/20",  // ← cyan → green
  border: "border-green-500/30",                     // ← cyan → green
  accent: "#22c55e", 
    highlights: ["Secure authentication", "PIN management", "MVVM structure"],
  },
  {
    title: "SunooSakhi Community",
    playStore: "https://play.google.com/store/apps/details?id=com.sunoosakhi.app",
    appStore: "https://apps.apple.com/in/app/sunoosakhi/id6797490475",
    description:
      "Women-focused social and community platform enabling safe communication and connections. Available on Google Play and the App Store, built with a scalable Flutter architecture for rapid feature expansion.",
    tags: ["Flutter", "GetX", "Firebase", "Chat", "Community"],
    logo: "/images/sunoosakhi-logo.png",
    slug: "sunoosakhi",
    gradient: "from-pink-500/20 to-purple-600/20",
    border: "border-pink-500/30",
    accent: "#ec4899",
    highlights: ["Real-time chat", "Community features", "Scalable architecture"],
  },
  
  {
  title: "HRMS Employee App",
  playStore: "https://play.google.com/store/apps/details?id=com.newpraso.hrms",
  description:
    "Full-featured HR management app with persistent background location tracking — employee location is tracked continuously from check-in to check-out, even when the app is closed. Includes leave management, sales target tracking, client visit logging, and real-time admin notices.",
  tags: ["Flutter", "REST APIs", "Background Location", "HR Tech", "Foreground Service"],
  logo: "/images/praso-logo.png",  // ← emoji ki jagah
 slug: "hrms",
 gradient: "from-red-500/20 to-orange-600/20",
border: "border-red-500/30",
accent: "#ef4444",
  highlights: [
    "Background tracking — works even when app is closed",
    "Check-in / Check-out with live location",
    "Leave apply & sales target tracking",
  ],
},
{
  title: "CricPG - Live Cricket",
  playStore: "https://play.google.com/store/apps/details?id=com.iottive.cricket_app",
  appStore: "https://apps.apple.com/in/app/cricpg/id6468638424",
  description:
    "Real-time cricket score app with 5K+ downloads on Google Play. Built with WebSockets for instant live match updates, plus live scores, upcoming matches, and complete past match history on Android and iOS.",
  tags: ["Flutter", "WebSocket", "Real-time", "REST APIs", "Sports Tech"],
   logo: "/images/cricpg-logo.png",
 slug: "cricpg",
 gradient: "from-blue-500/20 to-indigo-600/20",
border: "border-blue-500/30",
accent: "#3b82f6",
  highlights: [
    "5K+ downloads on Google Play",
    "WebSocket — live scores without polling",
    "Available on Google Play and the App Store",
  ],
},

];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" ref={ref} className="relative py-24 overflow-hidden">
      <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[600px] h-[300px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          data-motion-reveal
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-cyan-400 text-sm font-medium uppercase tracking-widest">Portfolio</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">Featured Projects</h2>
          <p className="text-slate-400 mt-3 max-w-xl">
            Production-level Flutter applications built with modern architecture and real users in mind.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <motion.div
          data-motion-reveal
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={`glass-card rounded-2xl p-6 border ${project.border} hover:shadow-xl transition-all duration-300 group cursor-default relative overflow-hidden`}
              style={{
                background: `radial-gradient(circle at top right, ${
                  project.gradient.includes("cyan")
                    ? "rgba(6,182,212,0.05)"
                    : project.gradient.includes("pink")
                    ? "rgba(236,72,153,0.05)"
                    : project.gradient.includes("indigo")
                    ? "rgba(99,102,241,0.05)"
                    : project.gradient.includes("emerald")
                    ? "rgba(16,185,129,0.05)"
                    : project.gradient.includes("orange")
                    ? "rgba(249,115,22,0.05)"
                    : "rgba(148,163,184,0.05)"
                }, transparent 60%)`,
              }}
            >
              {/* Top bar */}
              <div className="flex items-start justify-between mb-5">
                 <div className="w-12 h-12 rounded-xl overflow-hidden border border-white/10">
    <Image
      src={project.logo}
      alt={`${project.title} app logo`}
      width={48}
      height={48}
      className="w-full h-full object-cover"
    />
  </div>
                <div className="flex gap-2 opacity-100 [@media(hover:hover)_and_(pointer:fine)]:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_a:focus-visible]:outline-cyan-400">
                  {project.playStore && (
                    <a href={project.playStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-green-400 transition-colors"
                      title="View on Google Play"
                      aria-label={`View ${project.title} on Google Play`}
                    >
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                  {project.appStore && (
                    <a
                      href={project.appStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                      title="View on the App Store"
                      aria-label={`View ${project.title} on the App Store`}
                    >
                      <Apple size={14} />
                    </a>
                  )}
                </div>
              </div>

              <h3 className="font-bold text-white text-lg mb-2 font-heading">
                <a href={`/projects/${project.slug}`} className="hover:text-cyan-300 transition-colors">
                  {project.title}
                </a>
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-5">{project.description}</p>

              {/* Highlights */}
              <ul className="mb-5 space-y-1.5">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2 text-slate-400 text-xs">
                    <span className="w-1 h-1 rounded-full" style={{ background: project.accent }} />
                    {h}
                  </li>
                ))}
              </ul>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 rounded-md text-xs font-medium bg-white/5 text-slate-400 border border-white/8"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {project.playStore && (
                  <a
                    href={project.playStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors"
                    style={{ background: "rgba(1,135,80,0.15)", color: "#4ade80", border: "1px solid rgba(74,222,128,0.2)" }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M3 20.5v-17c0-.83 1-.83 1.5-.5l15 8.5-15 8.5c-.5.33-1.5.33-1.5-.5z" />
                    </svg>
                    {project.playStoreLabel ?? "Google Play"}
                  </a>
                )}
                {project.customerPlayStore && (
                  <a
                    href={project.customerPlayStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors"
                    style={{ background: "rgba(1,135,80,0.15)", color: "#4ade80", border: "1px solid rgba(74,222,128,0.2)" }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M3 20.5v-17c0-.83 1-.83 1.5-.5l15 8.5-15 8.5c-.5.33-1.5.33-1.5-.5z" />
                    </svg>
                    Customer App
                  </a>
                )}
                {project.appStore && (
                  <a
                    href={project.appStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10"
                  >
                    <Apple size={12} aria-hidden="true" />
                    App Store
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
