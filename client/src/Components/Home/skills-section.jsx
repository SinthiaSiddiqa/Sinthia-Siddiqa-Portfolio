"use client"

import { useRef, useEffect } from "react"
import { motion, useAnimation, useInView } from "framer-motion"
import { Code, Github, ChefHat, Youtube, Zap, Lightbulb } from "lucide-react"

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
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.1,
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
    <section id="skills" ref={ref} className="py-24 px-4 relative overflow-hidden">
      {/* Animated background - keeping as is */}
      <div className="absolute inset-0 bg-gradient-to-t from-white/0 dark:from-slate-900/0 via-blue-500/5 dark:via-blue-500/5 to-white/0 dark:to-slate-900/0" />
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-gradient-to-br from-purple-500/10 to-blue-500/10 rounded-full blur-3xl animate-blob animation-delay-4000"></div>

      <div className="max-w-6xl mx-auto relative">
        <motion.div variants={fadeIn} initial="hidden" animate={controls} className="flex flex-col items-center mb-16">
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300 mb-4"
          >
            <Code className="h-3.5 w-3.5 text-blue-500" />
            <span>My Expertise</span>
          </motion.div>

          <motion.h2
            variants={item}
            className="text-4xl md:text-5xl font-bold text-center text-slate-900 dark:text-white mb-4"
          >
            Skills & Capabilities
          </motion.h2>

          <motion.div
            variants={item}
            className="w-24 h-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mb-6"
          />

          <motion.p variants={item} className="text-lg text-center text-slate-600 dark:text-slate-400 max-w-2xl mb-8">
            A diverse set of skills spanning technical programming and creative culinary arts
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <SkillCard
            title="Programming Languages"
            skills={["C", "Java", "Python", "JavaScript"]}
            delay={0.1}
            icon={<Code className="h-6 w-6" />}
            variants={item}
            color="blue"
          />
          <SkillCard
            title="Web Development"
            skills={["HTML", "CSS", "JavaScript", "React"]}
            delay={0.2}
            icon={<Github className="h-6 w-6" />}
            variants={item}
            color="indigo"
          />
          <SkillCard
            title="Computer Science"
            skills={["Data Structures", "Algorithms", "Problem Solving", "OOP"]}
            delay={0.3}
            icon={<Zap className="h-6 w-6" />}
            variants={item}
            color="purple"
          />
          <SkillCard
            title="Culinary Arts"
            skills={["Asian Cuisine", "Baking", "Desserts", "Food Styling"]}
            delay={0.4}
            icon={<ChefHat className="h-6 w-6" />}
            variants={item}
            color="rose"
          />
          <SkillCard
            title="Content Creation"
            skills={["Food Photography", "Video Editing", "Recipe Development", "Storytelling"]}
            delay={0.5}
            icon={<Youtube className="h-6 w-6" />}
            variants={item}
            color="amber"
          />
          <SkillCard
            title="Soft Skills"
            skills={["Communication", "Teamwork", "Time Management", "Creativity"]}
            delay={0.6}
            icon={<Lightbulb className="h-6 w-6" />}
            variants={item}
            color="emerald"
          />
        </div>
      </div>
    </section>
  )
}

function SkillCard({ title, skills, delay = 0, icon, variants, color }) {
  const colorMap = {
    blue: "text-blue-500 dark:text-blue-400 group-hover:text-blue-600 dark:group-hover:text-blue-300 from-blue-500 to-blue-400 bg-blue-500/10 dark:bg-blue-500/20 hover:bg-blue-500/20 dark:hover:bg-blue-500/30 border-blue-200/30 dark:border-blue-500/30",
    indigo:
      "text-indigo-500 dark:text-indigo-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-300 from-indigo-500 to-indigo-400 bg-indigo-500/10 dark:bg-indigo-500/20 hover:bg-indigo-500/20 dark:hover:bg-indigo-500/30 border-indigo-200/30 dark:border-indigo-500/30",
    purple:
      "text-purple-500 dark:text-purple-400 group-hover:text-purple-600 dark:group-hover:text-purple-300 from-purple-500 to-purple-400 bg-purple-500/10 dark:bg-purple-500/20 hover:bg-purple-500/20 dark:hover:bg-purple-500/30 border-purple-200/30 dark:border-purple-500/30",
    rose: "text-rose-500 dark:text-rose-400 group-hover:text-rose-600 dark:group-hover:text-rose-300 from-rose-500 to-rose-400 bg-rose-500/10 dark:bg-rose-500/20 hover:bg-rose-500/20 dark:hover:bg-rose-500/30 border-rose-200/30 dark:border-rose-500/30",
    amber:
      "text-amber-500 dark:text-amber-400 group-hover:text-amber-600 dark:group-hover:text-amber-300 from-amber-500 to-amber-400 bg-amber-500/10 dark:bg-amber-500/20 hover:bg-amber-500/20 dark:hover:bg-amber-500/30 border-amber-200/30 dark:border-amber-500/30",
    emerald:
      "text-emerald-500 dark:text-emerald-400 group-hover:text-emerald-600 dark:group-hover:text-emerald-300 from-emerald-500 to-emerald-400 bg-emerald-500/10 dark:bg-emerald-500/20 hover:bg-emerald-500/20 dark:hover:bg-emerald-500/30 border-emerald-200/30 dark:border-emerald-500/30",
  }

  const colorClasses = colorMap[color] || colorMap.blue
  const [textColorClass, gradientClass, bgColorClass, borderColorClass] = colorClasses.split(" ")

  return (
    <motion.div
      variants={variants}
      whileHover={{ y: -5 }}
      className="h-full backdrop-blur-xl bg-white/30 dark:bg-slate-800/30 rounded-2xl p-6 border border-white/30 dark:border-slate-700/30 hover:border-blue-300/50 dark:hover:border-blue-500/30 transition-all duration-500 hover:shadow-xl hover:shadow-blue-500/5 dark:hover:shadow-blue-500/5 group"
    >
      <div className="flex items-center mb-4">
        <div className={`p-3 rounded-xl ${bgColorClass} mr-4`}>
          <motion.span
            className={textColorClass}
            initial={{ rotate: 0 }}
            whileHover={{ rotate: 15 }}
            transition={{ duration: 0.3 }}
          >
            {icon}
          </motion.span>
        </div>
        <h3 className={`${textColorClass} text-xl font-bold`}>
          <span className="relative">
            {title}
            <motion.span
              className={`absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r ${gradientClass} group-hover:w-full`}
              transition={{ duration: 0.3 }}
            />
          </span>
        </h3>
      </div>
      <div>
        <div className="flex flex-wrap gap-2 mt-3">
          {skills.map((skill, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: delay + index * 0.1 }}
              className={`${bgColorClass} transition-all duration-300 px-3 py-1.5 rounded-full text-sm text-slate-700 dark:text-slate-300 ${borderColorClass}`}
              whileHover={{ y: -2, scale: 1.05 }}
            >
              {skill}
            </motion.span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

