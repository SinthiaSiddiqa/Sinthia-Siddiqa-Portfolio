"use client"

import { useRef, useEffect } from "react"
import { motion, useAnimation, useInView } from "framer-motion"
import { Github, Eye, Bookmark, Heart, Brain, Coffee, Database, ShoppingCart } from "lucide-react"

export function ProjectsSection() {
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
    <section id="projects" ref={ref} className="py-24 px-4 relative overflow-hidden">
      {/* Animated background - keeping as is */}
      <div className="absolute inset-0 bg-gradient-to-t from-white/0 dark:from-slate-900/0 via-blue-500/5 dark:via-blue-500/5 to-white/0 dark:to-slate-900/0" />
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
      <div className="absolute bottom-1/4 left-1/3 w-72 h-72 bg-gradient-to-br from-indigo-500/10 to-blue-500/10 rounded-full blur-3xl animate-blob animation-delay-2000"></div>

      <div className="max-w-6xl mx-auto relative">
        <motion.div variants={fadeIn} initial="hidden" animate={controls} className="flex flex-col items-center mb-16">
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300 mb-4"
          >
            <Github className="h-3.5 w-3.5 text-blue-500" />
            <span>My Work</span>
          </motion.div>

          <motion.h2
            variants={item}
            className="text-4xl md:text-5xl font-bold text-center text-slate-900 dark:text-white mb-4"
          >
            Featured Projects
          </motion.h2>

          <motion.div
            variants={item}
            className="w-24 h-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full mb-6"
          />

          <motion.p variants={item} className="text-lg text-center text-slate-600 dark:text-slate-400 max-w-2xl mb-8">
            A collection of my recent work showcasing my technical skills and problem-solving abilities
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          <ProjectCard
            title="FOOD Hunter"
            description="A responsive food discovery platform that helps users find local restaurants and popular dishes. Features include restaurant listings, food categories, and user reviews."
            tags={["HTML", "CSS", "Bootstrap", "JavaScript"]}
            link="https://github.com"
            demoLink="https://example.com"
            delay={0.1}
            variants={item}
            color="amber"
            icon={<ShoppingCart className="h-5 w-5" />}
            image="https://images.unsplash.com/photo-1565299507177-b0ac66763828?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
          />
          <ProjectCard
            title="Mental Health Platform"
            description="A comprehensive mental health platform providing resources, self-assessment tools, and community support. Designed to raise awareness and provide accessible mental health information."
            tags={["HTML", "CSS", "Tailwind CSS", "PHP", "MySQL", "JavaScript"]}
            link="https://github.com"
            demoLink="https://example.com"
            delay={0.2}
            variants={item}
            color="purple"
            icon={<Brain className="h-5 w-5" />}
            image="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
          />
          <ProjectCard
            title="Student Management System"
            description="A comprehensive student management system built with Java. Features include student registration, course enrollment, grade tracking, and attendance management with detailed reporting."
            tags={["Java", "JavaFX", "MySQL", "JDBC"]}
            link="https://github.com"
            demoLink="https://example.com"
            delay={0.3}
            variants={item}
            color="blue"
            icon={<Database className="h-5 w-5" />}
            image="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
          />
          <ProjectCard
            title="Recipe Recommendation System"
            description="An intelligent recipe recommendation system using Python and machine learning. Suggests personalized recipes based on user preferences, dietary restrictions, and available ingredients."
            tags={["Python", "Flask", "TensorFlow", "MongoDB"]}
            link="https://github.com"
            demoLink="https://example.com"
            delay={0.4}
            variants={item}
            color="rose"
            icon={<Coffee className="h-5 w-5" />}
            image="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
          />
          <ProjectCard
            title="E-Learning Platform"
            description="A feature-rich e-learning platform with course management, interactive quizzes, progress tracking, and certificate generation. Supports video lectures and discussion forums."
            tags={["React", "Node.js", "Express", "MongoDB"]}
            link="https://github.com"
            demoLink="https://example.com"
            delay={0.5}
            variants={item}
            color="emerald"
            icon={<Bookmark className="h-5 w-5" />}
            image="https://images.unsplash.com/photo-1501504905252-473c47e087f8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
          />
          <ProjectCard
            title="Health Tracker App"
            description="A comprehensive health and fitness tracking application. Monitors daily activities, nutrition, sleep patterns, and workout routines. Provides personalized insights and recommendations."
            tags={["Flutter", "Dart", "Firebase", "Google Fit API"]}
            link="https://github.com"
            demoLink="https://example.com"
            delay={0.6}
            variants={item}
            color="indigo"
            icon={<Heart className="h-5 w-5" />}
            image="https://images.unsplash.com/photo-1576678927484-cc907957088c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
          />
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ title, description, tags, link, demoLink, delay = 0, variants, color, icon, image }) {
  const colorMap = {
    blue: "text-blue-500 dark:text-blue-400 from-blue-500 to-blue-400 border-blue-200/30 dark:border-blue-500/30 hover:bg-blue-500/10 dark:hover:bg-blue-500/20",
    indigo:
      "text-indigo-500 dark:text-indigo-400 from-indigo-500 to-indigo-400 border-indigo-200/30 dark:border-indigo-500/30 hover:bg-indigo-500/10 dark:hover:bg-indigo-500/20",
    purple:
      "text-purple-500 dark:text-purple-400 from-purple-500 to-purple-400 border-purple-200/30 dark:border-purple-500/30 hover:bg-purple-500/10 dark:hover:bg-purple-500/20",
    rose: "text-rose-500 dark:text-rose-400 from-rose-500 to-rose-400 border-rose-200/30 dark:border-rose-500/30 hover:bg-rose-500/10 dark:hover:bg-rose-500/20",
    amber:
      "text-amber-500 dark:text-amber-400 from-amber-500 to-amber-400 border-amber-200/30 dark:border-amber-500/30 hover:bg-amber-500/10 dark:hover:bg-amber-500/20",
    emerald:
      "text-emerald-500 dark:text-emerald-400 from-emerald-500 to-emerald-400 border-emerald-200/30 dark:border-emerald-500/30 hover:bg-emerald-500/10 dark:hover:bg-emerald-500/20",
  }

  const colorClasses = colorMap[color] || colorMap.blue
  const [textColorClass, gradientClass, borderColorClass, hoverBgClass] = colorClasses.split(" ")

  return (
    <motion.div
      variants={variants}
      whileHover={{ y: -5 }}
      className="h-full flex flex-col backdrop-blur-xl bg-white/30 dark:bg-slate-800/30 rounded-2xl border border-white/30 dark:border-slate-700/30 hover:border-blue-300/50 dark:hover:border-blue-500/30 transition-all duration-500 hover:shadow-xl hover:shadow-blue-500/10 dark:hover:shadow-blue-500/5 group overflow-hidden"
    >
      {/* Project image */}
      <div className="relative h-48 overflow-hidden rounded-t-2xl">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
        <img
          src={image || "/placeholder.svg"}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2">
          <div className={`p-2 rounded-lg bg-white/20 backdrop-blur-md ${textColorClass}`}>{icon}</div>
          <h3 className="text-xl font-bold text-white">{title}</h3>
        </div>
      </div>

      <div className="p-6">
        <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">{description}</p>
      </div>

      <div className="px-6 pt-0 flex-grow">
        <div className="flex flex-wrap gap-2">
          {tags.map((tag, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: delay + index * 0.1 }}
              className="bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm hover:bg-blue-500/10 dark:hover:bg-blue-500/20 transition-all duration-300 px-3 py-1.5 rounded-full text-sm border border-slate-200/50 dark:border-slate-700/50 text-slate-700 dark:text-slate-300 shadow-sm"
              whileHover={{ y: -2, scale: 1.05 }}
            >
              {tag}
            </motion.span>
          ))}
        </div>
      </div>

      <div className="p-6 mt-auto border-t border-slate-200/30 dark:border-slate-700/30 flex gap-3">
        <ProjectButton href={link} icon={<Github className="h-4 w-4" />} text="View Code" color={color} />
        <ProjectButton href={demoLink} icon={<Eye className="h-4 w-4" />} text="Live Demo" color={color} isOutline />
      </div>
    </motion.div>
  )
}

function ProjectButton({ href, icon, text, color, isOutline = false }) {
  const colorMap = {
    blue: "from-blue-500 to-blue-400 text-blue-500 dark:text-blue-400 border-blue-200/30 dark:border-blue-500/30 hover:bg-blue-500/10 dark:hover:bg-blue-500/20",
    indigo:
      "from-indigo-500 to-indigo-400 text-indigo-500 dark:text-indigo-400 border-indigo-200/30 dark:border-indigo-500/30 hover:bg-indigo-500/10 dark:hover:bg-indigo-500/20",
    purple:
      "from-purple-500 to-purple-400 text-purple-500 dark:text-purple-400 border-purple-200/30 dark:border-purple-500/30 hover:bg-purple-500/10 dark:hover:bg-purple-500/20",
    rose: "from-rose-500 to-rose-400 text-rose-500 dark:text-rose-400 border-rose-200/30 dark:border-rose-500/30 hover:bg-rose-500/10 dark:hover:bg-rose-500/20",
    amber:
      "from-amber-500 to-amber-400 text-amber-500 dark:text-amber-400 border-amber-200/30 dark:border-amber-500/30 hover:bg-amber-500/10 dark:hover:bg-amber-500/20",
    emerald:
      "from-emerald-500 to-emerald-400 text-emerald-500 dark:text-emerald-400 border-emerald-200/30 dark:border-emerald-500/30 hover:bg-emerald-500/10 dark:hover:bg-emerald-500/20",
  }

  const colorClasses = colorMap[color] || colorMap.blue
  const [gradientClass, textColorClass, borderColorClass, hoverBgClass] = colorClasses.split(" ")

  if (isOutline) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-xl ${borderColorClass} ${textColorClass} border ${hoverBgClass} transition-all duration-300`}
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
      >
        {icon}
        <span>{text}</span>
      </motion.a>
    )
  }

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-gradient-to-r ${gradientClass} text-white border-none transition-all duration-300`}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
    >
      {icon}
      <span>{text}</span>
    </motion.a>
  )
}

