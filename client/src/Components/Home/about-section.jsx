"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useAnimation, useInView } from "framer-motion"
import { User, GraduationCap, Heart, Award, BookOpen, Code, Coffee, Moon, Sun } from "lucide-react"

export function AboutSection() {
  const controls = useAnimation()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })
  const [isDark, setIsDark] = useState(
    document.documentElement.classList.contains("dark") ||
      (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches),
  )

  useEffect(() => {
    if (isInView) {
      controls.start("visible")
    }
  }, [controls, isInView])

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [isDark])

  const toggleDarkMode = () => {
    setIsDark(!isDark)
  }

  const fadeIn = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section
      id="about"
      ref={ref}
      className="py-24 px-4 relative overflow-hidden bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-800 transition-colors duration-500"
    >
   

      {/* Background pattern - same as hero section */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMTIxMjEiIGZpbGwtb3BhY2l0eT0iMC4wNCI+PHBhdGggZD0iTTM2IDM0djJoLTJ2LTJoMnptMC00aDJ2MmgtMnYtMnptLTQgMHYyaC0ydi0yaDJ6bTIgMGgydjJoLTJ2LTJ6bS0yIDRoMnYyaC0ydi0yek0zNCAzMHYyaC0ydi0yaDJ6bTAtNHYyaC0ydi0yaDJ6bTQgMHYyaC0ydi0yaDJ6bTAgNHYyaC0ydi0yaDJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50"></div>

      {/* Gradient orbs - similar to hero section but with adjusted positions */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-rose-500/10 to-rose-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/3 right-1/4 w-64 h-64 bg-gradient-to-br from-yellow-500/10 to-pink-500/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 left-1/3 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-blue-500/5 rounded-full blur-3xl"></div>
      </div>

      {/* Animated particles - similar to hero section */}
      <div className="absolute inset-0">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-slate-400 dark:bg-slate-300"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.1,
            }}
            animate={{
              y: [0, Math.random() * -30 - 10],
              opacity: [Math.random() * 0.5 + 0.1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Number.POSITIVE_INFINITY,
              repeatType: "loop",
              ease: "easeInOut",
              delay: Math.random() * 5,
            }}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative">
        <motion.div variants={fadeIn} initial="hidden" animate={controls} className="flex flex-col items-center mb-16">
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300 mb-4"
          >
            <User className="h-3.5 w-3.5 text-rose-500" />
            <span>About Me</span>
          </motion.div>

          <motion.h2
            variants={item}
            className="text-4xl md:text-5xl font-bold text-center text-slate-900 dark:text-white mb-4"
          >
            Get to know me better
          </motion.h2>

          <motion.div
            variants={item}
            className="w-24 h-1.5 bg-gradient-to-r from-rose-500 to-blue-500 rounded-full mb-6"
          />

          <motion.p variants={item} className="text-lg text-center text-slate-600 dark:text-slate-400 max-w-2xl">
            I'm passionate about technology, problem-solving, and creating delicious culinary experiences.
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left column - Bio */}
          <motion.div variants={fadeIn} initial="hidden" animate={controls} className="relative">
            <div className="absolute -left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-rose-500 via-purple-500 to-blue-500 rounded-full"></div>

            <motion.div variants={item} className="mb-8">
              <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-rose-500" />
                My Story
              </h3>

              <p className="text-lg mb-4 text-slate-700 dark:text-slate-300 leading-relaxed">
                I'm a Computer Science and Engineering student with a passion for solving complex problems through
                elegant code solutions. My journey in programming began with C and has since expanded to include various
                languages and technologies.
              </p>

              <p className="text-lg mb-4 text-slate-700 dark:text-slate-300 leading-relaxed">
                I focus on creating efficient, scalable solutions and continuously expanding my knowledge in the field
                of computer science. I believe in the power of technology to transform lives and make the world a better
                place.
              </p>

              <p className="text-lg text-slate-700 dark:text-slate-300 leading-relaxed">
                Beyond coding, I have a deep passion for cooking and sharing culinary experiences. I find that cooking,
                like programming, is a creative process that requires precision, experimentation, and a willingness to
                learn from mistakes.
              </p>
            </motion.div>

            <motion.div variants={item}>
              <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white flex items-center gap-2">
                <Award className="h-5 w-5 text-blue-500" />
                Skills & Expertise
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <SkillBar skill="Problem Solving" percentage={90} color="rose" />
                <SkillBar skill="Web Development" percentage={85} color="purple" />
                <SkillBar skill="Data Structures" percentage={80} color="blue" />
                <SkillBar skill="Algorithms" percentage={75} color="indigo" />
                <SkillBar skill="Cooking" percentage={95} color="amber" />
                <SkillBar skill="Photography" percentage={70} color="emerald" />
              </div>
            </motion.div>
          </motion.div>

          {/* Right column - Education & Interests */}
          <motion.div variants={fadeIn} initial="hidden" animate={controls}>
            <motion.div
              variants={item}
              className="backdrop-blur-xl bg-white/30 dark:bg-slate-800/30 rounded-2xl p-8 shadow-xl shadow-rose-500/5 dark:shadow-blue-500/5 border border-white/30 dark:border-slate-700/30 hover:border-rose-300/50 dark:hover:border-rose-500/30 transition-all duration-500 group mb-8"
            >
              <h3 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-rose-500" />
                Education
              </h3>

              <div className="space-y-6">
                <TimelineItem
                  title="Bachelor of Science in Computer Science and Engineering"
                  place="Daffodil International University"
                  date="2022 - Present"
                  description="Focusing on algorithms, data structures, and software development. Maintaining a strong academic record while participating in coding competitions."
                />

                <TimelineItem
                  title="Higher Secondary Certificate (HSC)"
                  place="Rajbari Govt. College"
                  date="2018 - 2020"
                  description="Completed with focus on science and mathematics, laying the foundation for my computer science education."
                />
              </div>
            </motion.div>

            <motion.div
              variants={item}
              className="backdrop-blur-xl bg-white/30 dark:bg-slate-800/30 rounded-2xl p-8 shadow-xl shadow-rose-500/5 dark:shadow-blue-500/5 border border-white/30 dark:border-slate-700/30 hover:border-rose-300/50 dark:hover:border-rose-500/30 transition-all duration-500 group"
            >
              <h3 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white flex items-center gap-2">
                <Heart className="h-5 w-5 text-rose-500" />
                Interests & Hobbies
              </h3>

              <div className="flex flex-wrap gap-3">
                <Badge icon={<Code />}>Data Structures</Badge>
                <Badge icon={<Coffee />}>Algorithms</Badge>
                <Badge>Web Development</Badge>
                <Badge>Problem Solving</Badge>
                <Badge>Competitive Programming</Badge>
                <Badge>Cooking</Badge>
                <Badge>Food Photography</Badge>
                <Badge>Reading</Badge>
                <Badge>Travel</Badge>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function TimelineItem({ title, place, date, description }) {
  return (
    <div className="relative pl-8 pb-2">
      {/* Timeline dot */}
      <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-gradient-to-r from-rose-500 to-blue-500 flex items-center justify-center">
        <div className="w-2 h-2 rounded-full bg-white dark:bg-slate-900"></div>
      </div>

      {/* Timeline line */}
      <div className="absolute left-2 top-6 bottom-0 w-[1px] bg-gradient-to-b from-rose-500 to-blue-500/0"></div>

      <h4 className="font-semibold text-lg text-slate-900 dark:text-white">{title}</h4>
      <div className="flex items-center text-sm text-slate-600 dark:text-slate-400 mb-2">
        <span>{place}</span>
        <span className="mx-2">•</span>
        <span>{date}</span>
      </div>
      {description && <p className="text-slate-700 dark:text-slate-300">{description}</p>}
    </div>
  )
}

function SkillBar({ skill, percentage, color }) {
  const colorMap = {
    rose: "from-rose-500 to-rose-400",
    purple: "from-purple-500 to-purple-400",
    blue: "from-blue-500 to-blue-400",
    indigo: "from-indigo-500 to-indigo-400",
    amber: "from-amber-500 to-amber-400",
    emerald: "from-emerald-500 to-emerald-400",
  }

  const gradientClass = colorMap[color] || "from-rose-500 to-blue-500"

  return (
    <div className="mb-3">
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{skill}</span>
        <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">{percentage}%</span>
      </div>
      <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5">
        <motion.div
          className={`h-2.5 rounded-full bg-gradient-to-r ${gradientClass}`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1, delay: 0.5 }}
        />
      </div>
    </div>
  )
}

function Badge({ children, icon }) {
  return (
    <motion.span
      className="inline-flex items-center gap-1.5 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm hover:bg-gradient-to-r hover:from-rose-500/20 hover:to-blue-500/20 transition-all duration-300 px-3 py-1.5 rounded-full text-sm border border-slate-200/50 dark:border-slate-700/50 text-slate-700 dark:text-slate-300 shadow-sm hover:shadow-rose-500/10 dark:hover:shadow-blue-500/10"
      whileHover={{ scale: 1.05 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
    >
      {icon && <span className="text-rose-500">{icon}</span>}
      {children}
    </motion.span>
  )
}

