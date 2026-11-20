"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Star, Briefcase, GraduationCap } from "lucide-react";

const experiences = [
  {
    type: "work",
    icon: <Briefcase size={16} />,
    role: "Flutter Developer",
    company: "TD TECH SOLUTIONS, Ahmedabad",
    period: "Dec 2024 – Present",
    description:
      "Build and release Flutter applications used in fintech, HR technology, community, IoT, and sports products.",
    achievements: [
      "Shipped 6+ production Flutter apps to real users",
      "Established MVVM and Clean Architecture patterns across projects",
      "Integrated Firebase, REST APIs, Bluetooth, and Google Maps",
      "Improved responsiveness through widget optimization and efficient state management",
      "Partnered with design and backend teams to deliver complete features",
    ],
    badge: { icon: <Star size={12} />, text: "Employee of the Quarter", color: "text-amber-400 border-amber-500/30 bg-amber-500/10" },
  },
  {
    type: "work",
    icon: <Briefcase size={16} />,
    role: "Flutter Developer",
    company: "BATSYS PVT LTD",
    period: "MARCH 2024 – SEPTEMBER 2024",
    description:
      "Improved existing Flutter applications by resolving technical debt, stabilizing state management, and delivering new product features.",
    achievements: [
      "Refactored legacy Provider code into a clearer BLoC architecture",
      "Resolved stability issues through systematic debugging",
      "Delivered new modules without disrupting existing functionality",
      "Worked in agile sprints with defined delivery timelines",
    ],
  },
{
  type: "work",
  icon: <Briefcase size={16} />,
  role: "Junior Flutter Developer",
  company: "IOTTIVE PVT LTD",
  period: "JANUARY 2023 – FEBRUARY 2024",
  description:
    "Built core Flutter features for real-world products, including real-time cricket data, REST API integrations, and IoT-related mobile workflows.",
  achievements: [
    "Developed and maintained Flutter applications using Provider and MVVM",
    "Built live cricket features using WebSocket data synchronization",
    "Integrated REST APIs and JSON data into production screens",
    "Contributed to IoT device communication workflows",
    "Participated in code reviews, debugging, and performance improvements",
  ],
},
  {
    type: "education",
    icon: <GraduationCap size={16} />,
    role: "MSc in Information Technology",
    company: "Gujarat University, Gujarat, India",
    period: "2021 – 2023",
    description:
      "Advanced study in software engineering, databases, networking, and mobile application development.",
    achievements: [
      "Focused on mobile application development",
      "Built a foundation in data structures and algorithms",
      "Completed project work in cross-platform mobile architecture",
    ],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" ref={ref} className="relative py-24 overflow-hidden">
      <div className="absolute right-0 bottom-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          data-motion-reveal
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-cyan-400 text-sm font-medium uppercase tracking-widest">Journey</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2">Experience & Education</h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-blue-600/30 to-transparent hidden sm:block" />

          <div className="space-y-8">
            {experiences.map((exp, i) => (
              <motion.div
          data-motion-reveal
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="relative sm:pl-16"
              >
                {/* Timeline dot */}
                <div className="absolute left-5 top-6 w-5 h-5 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white hidden sm:flex z-10 -translate-x-2 -translate-y-2">
                  {exp.icon}
                </div>

                <div className="glass-card rounded-2xl p-6 border border-white/8 hover:border-cyan-500/20 transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="font-bold text-white text-lg font-heading">{exp.role}</h3>
                      <p className="text-cyan-400 text-sm mt-0.5">{exp.company}</p>
                    </div>
                    <div className="flex items-center gap-3 flex-wrap">
                      {exp.badge && (
                        <span className={`flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full border font-medium ${exp.badge.color}`}>
                          {exp.badge.icon}
                          {exp.badge.text}
                        </span>
                      )}
                      <span className="text-slate-500 text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10">
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <p className="text-slate-400 text-sm leading-relaxed mb-5">{exp.description}</p>

                  <ul className="grid sm:grid-cols-2 gap-2">
                    {exp.achievements.map((achievement, ai) => (
                      <li key={ai} className="flex items-start gap-2 text-slate-400 text-sm">
                        <span className="text-cyan-500 mt-0.5 flex-shrink-0">▸</span>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
