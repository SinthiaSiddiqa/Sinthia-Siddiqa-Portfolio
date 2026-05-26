"use client"

import { useEffect, useRef } from "react"
import { motion, useAnimation, useInView } from "framer-motion"
import { Code } from "lucide-react"
import {
  SiC,
  SiCplusplus,
  SiPython,
  SiJavascript,
  SiPhp,
  SiDart,
  SiLaravel,
  SiReact,
  SiFlutter,
  SiFlask,
} from "react-icons/si"
import { FaJava } from "react-icons/fa"

export function SkillsSection() {
  const controls = useAnimation()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.2 })

  useEffect(() => {
    if (isInView) {
      controls.start("visible")
    }
  }, [controls, isInView])

  const fadeIn = {
    hidden: { opacity: 0, y: 45 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.75,
        staggerChildren: 0.14,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 22 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55 },
    },
  }

  const marqueeSkills = [
    { name: "C", icon: <SiC />, tone: "blue" },
    { name: "C++", icon: <SiCplusplus />, tone: "indigo" },
    { name: "Java", icon: <FaJava />, tone: "orange" },
    { name: "Python", icon: <SiPython />, tone: "emerald" },
    { name: "JavaScript", icon: <SiJavascript />, tone: "amber" },
    { name: "PHP", icon: <SiPhp />, tone: "purple" },
    { name: "Dart", icon: <SiDart />, tone: "sky" },
    { name: "Laravel", icon: <SiLaravel />, tone: "rose" },
    { name: "React", icon: <SiReact />, tone: "cyan" },
    { name: "Flutter", icon: <SiFlutter />, tone: "blue" },
    { name: "Flask", icon: <SiFlask />, tone: "slate" },
  ]

  return (
    <section
      id="skills"
      ref={ref}
      className="py-24 px-4 relative overflow-hidden bg-gradient-to-b from-white to-slate-50 dark:from-slate-800 dark:to-slate-900 transition-colors duration-500"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMTIxMjEiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PHBhdGggZD0iTTM2IDM0djJoLTJ2LTJoMnptMC00aDJ2MmgtMnYtMnptLTQgMHYyaC0ydi0yaDJ6bTIgMGgydjJoLTJ2LTJ6bS0yIDRoMnYyaC0ydi0yek0zNCAzMHYyaC0ydi0yaDJ6bTAtNHYyaC0ydi0yaDJ6bTQgMHYyaC0ydi0yaDJ6bTAgNHYyaC0ydi0yaDJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />

      {/* Gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-20 left-1/4 w-96 h-96 bg-gradient-to-br from-rose-500/10 to-purple-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-gradient-to-br from-blue-500/10 to-indigo-500/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-gradient-to-br from-purple-500/10 to-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Section heading */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate={controls}
          className="flex flex-col items-center mb-14"
        >
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300 mb-4"
          >
            <Code className="h-3.5 w-3.5 text-rose-500" />
            <span>My Expertise</span>
          </motion.div>

          <motion.h2
            variants={item}
            className="text-4xl md:text-5xl font-bold text-center text-slate-900 dark:text-white mb-4"
          >
            Skills & Technologies
          </motion.h2>

          <motion.div
            variants={item}
            className="w-24 h-1.5 bg-gradient-to-r from-rose-500 via-purple-500 to-blue-500 rounded-full mb-6"
          />

          <motion.p
            variants={item}
            className="text-lg text-center text-slate-600 dark:text-slate-400 max-w-2xl"
          >
            Tools, languages, and frameworks I use to build modern web, backend,
            and mobile applications.
          </motion.p>
        </motion.div>

        {/* Main Technical Stack card only */}
        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate={controls}
          className="relative rounded-[2rem] overflow-hidden border border-white/50 dark:border-slate-700/50 bg-white/55 dark:bg-slate-800/45 backdrop-blur-xl shadow-xl shadow-rose-500/5 dark:shadow-blue-500/5"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-rose-500/5 via-purple-500/5 to-blue-500/5" />
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-rose-500/10 blur-3xl" />

          <div className="relative p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-7">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-slate-900 dark:text-white">
                  Main Technical Stack
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mt-2">
                  Programming languages and frameworks I work with.
                </p>
              </div>

              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200/70 dark:border-slate-700/70 bg-white/70 dark:bg-slate-900/40 px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                <Code className="h-4 w-4 text-blue-500" />
                Full Stack Focus
              </div>
            </div>

            <div className="relative overflow-hidden">
              <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-20 bg-gradient-to-r from-white/90 to-transparent dark:from-slate-800/90" />
              <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-20 bg-gradient-to-l from-white/90 to-transparent dark:from-slate-800/90" />

              <MarqueeRow skills={marqueeSkills} direction="left" />
              <MarqueeRow skills={[...marqueeSkills].reverse()} direction="right" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function MarqueeRow({ skills, direction = "left" }) {
  const repeated = [...skills, ...skills]

  return (
    <div className="relative flex overflow-hidden py-2">
      <motion.div
        className="flex min-w-max gap-3 pr-3"
        animate={{
          x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{
          duration: 28,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {repeated.map((skill, index) => (
          <TechPill key={`${skill.name}-${index}`} skill={skill} />
        ))}
      </motion.div>
    </div>
  )
}

function TechPill({ skill }) {
  const toneMap = {
    blue: "border-blue-200/70 dark:border-blue-500/30 bg-blue-500/10 dark:bg-blue-500/15 text-blue-700 dark:text-blue-300",
    indigo:
      "border-indigo-200/70 dark:border-indigo-500/30 bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300",
    purple:
      "border-purple-200/70 dark:border-purple-500/30 bg-purple-500/10 dark:bg-purple-500/15 text-purple-700 dark:text-purple-300",
    rose: "border-rose-200/70 dark:border-rose-500/30 bg-rose-500/10 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300",
    orange:
      "border-orange-200/70 dark:border-orange-500/30 bg-orange-500/10 dark:bg-orange-500/15 text-orange-700 dark:text-orange-300",
    emerald:
      "border-emerald-200/70 dark:border-emerald-500/30 bg-emerald-500/10 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300",
    amber:
      "border-amber-200/70 dark:border-amber-500/30 bg-amber-500/10 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300",
    sky: "border-sky-200/70 dark:border-sky-500/30 bg-sky-500/10 dark:bg-sky-500/15 text-sky-700 dark:text-sky-300",
    cyan: "border-cyan-200/70 dark:border-cyan-500/30 bg-cyan-500/10 dark:bg-cyan-500/15 text-cyan-700 dark:text-cyan-300",
    slate:
      "border-slate-200/70 dark:border-slate-500/30 bg-slate-500/10 dark:bg-slate-500/15 text-slate-700 dark:text-slate-300",
  }

  const toneClass = toneMap[skill.tone] || toneMap.blue

  return (
    <div
      className={`flex items-center gap-3 rounded-2xl border ${toneClass} px-4 py-3 min-w-[150px] shadow-sm`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/70 dark:bg-slate-900/45 text-lg">
        {skill.icon}
      </span>
      <span className="text-sm font-bold">{skill.name}</span>
    </div>
  )
}