"use client"

import { useRef, useEffect } from "react"
import { motion, useAnimation, useInView } from "framer-motion"
import {
  Github,
  Eye,
  Bookmark,
  Brain,
  Coffee,
  Database,
  ShoppingCart,
  Smartphone,
  Download,
} from "lucide-react"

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
            description="A responsive food discovery platform that helps users explore foods, restaurants, categories, and popular dishes with a clean, user-friendly interface. This is where we sell spices, featuring different types of masalas and spices."
            tags={["HTML", "CSS", "Bootstrap", "JavaScript"]}
            link="https://github.com"
            demoLink="https://sinthiasiddiqa.github.io/food-hunter/index.html"
            delay={0.1}
            variants={item}
            color="amber"
            icon={<ShoppingCart className="h-5 w-5" />}
            image="https://res.cloudinary.com/dwj5oqpqz/image/upload/v1779805277/Screenshot_2026-05-26_202058_yd73bd.png"
          />

          <ProjectCard
            title="Appointment App - Soul Sync"
            description="An appointment booking platform designed for smooth scheduling, service discovery, and user-friendly appointment management."
            tags={["PHP", "MySQL", "HTML", "CSS", "JavaScript"]}
            link="https://github.com"
            demoLink="https://soul-sync.infinityfree.me/"
            delay={0.2}
            variants={item}
            color="purple"
            icon={<Brain className="h-5 w-5" />}
            image="https://res.cloudinary.com/dwj5oqpqz/image/upload/v1779804334/Screenshot_2026-05-26_200437_kaqbrj.png"
          />

          <ProjectCard
            title="Shop Wave E-commerce"
            description="A modern e-commerce web application with product browsing, shopping flow, and a clean customer-focused buying experience."
            tags={["Laravel", "PHP", "MySQL", "Blade", "Tailwind CSS"]}
            link="https://github.com"
            demoLink="https://shop-wave-master-ybkjzs.free.laravel.cloud/"
            delay={0.3}
            variants={item}
            color="blue"
            icon={<Database className="h-5 w-5" />}
            image="https://res.cloudinary.com/dwj5oqpqz/image/upload/v1779793658/Screenshot_2026-05-26_170722_gupyu6.png"
          />

          <ProjectCard
            title="Nutrio Mobile App"
            description="A cross-platform mobile app for iOS and Android focused on nutrition, healthy lifestyle tracking, and admin panel based content management."
            tags={["Flutter", "Dart", "mongodb","React", "node js","express js", "iOS", "Android"]}
            link="https://github.com/SinthiaSiddiqa/nutrio"
            demoLink="https://nutrio-admin.vercel.app/"
            installLink="https://drive.google.com/drive/folders/1CuMDyY_2pTE6dUUGaHiLwUa7TbZDa0C0?usp=sharing"
            delay={0.4}
            variants={item}
            color="indigo"
            icon={<Smartphone className="h-5 w-5" />}
            image="https://res.cloudinary.com/dwj5oqpqz/image/upload/v1779805712/ChatGPT_Image_May_26_2026_08_28_14_PM_k854j1.png"
          />

          <ProjectCard
            title="Magnet Theft"
            description="A 2D game development project built with C++ and FreeGLUT. The game focuses on interactive gameplay, object movement, collision logic, and classic computer graphics concepts."
            tags={["C++", "FreeGLUT", "OpenGL", "Game Development"]}
            link="https://github.com/SinthiaSiddiqa/magnet-theft"
            demoLink="https://github.com/SinthiaSiddiqa/magnet-theft"
            delay={0.5}
            variants={item}
            color="rose"
            icon={<Coffee className="h-5 w-5" />}
            image="https://res.cloudinary.com/dwj5oqpqz/image/upload/v1779805829/photo_2026-04-17_15-56-23_vfvcgy.jpg"
          />

          <ProjectCard
            title="Healix"
            description="A health condition prediction chatbot that helps users understand possible health issues through an AI-powered chat experience using machine learning and a Python Flask backend."
            tags={["Next.js", "Tailwind CSS", "React Icons", "Framer Motion", "Python", "Flask", "Machine Learning"]}
            link="https://github.com/SinthiaSiddiqa/healix-chatbot"
            demoLink="https://github.com/SinthiaSiddiqa/healix-chatbot"
            delay={0.6}
            variants={item}
            color="emerald"
            icon={<Bookmark className="h-5 w-5" />}
            image="https://res.cloudinary.com/dwj5oqpqz/image/upload/v1779806125/Screenshot_2026-05-26_203512_v099g8.png"
          />
        </div>
      </div>
    </section>
  )
}

function ProjectCard({
  title,
  description,
  tags,
  link,
  demoLink,
  installLink,
  delay = 0,
  variants,
  color,
  icon,
  image,
}) {
  const colorMap = {
    blue: {
      text: "text-blue-500 dark:text-blue-400",
      gradient: "from-blue-500 to-blue-400",
      border: "border-blue-200/30 dark:border-blue-500/30",
      hover: "hover:bg-blue-500/10 dark:hover:bg-blue-500/20",
    },
    indigo: {
      text: "text-indigo-500 dark:text-indigo-400",
      gradient: "from-indigo-500 to-indigo-400",
      border: "border-indigo-200/30 dark:border-indigo-500/30",
      hover: "hover:bg-indigo-500/10 dark:hover:bg-indigo-500/20",
    },
    purple: {
      text: "text-purple-500 dark:text-purple-400",
      gradient: "from-purple-500 to-purple-400",
      border: "border-purple-200/30 dark:border-purple-500/30",
      hover: "hover:bg-purple-500/10 dark:hover:bg-purple-500/20",
    },
    rose: {
      text: "text-rose-500 dark:text-rose-400",
      gradient: "from-rose-500 to-rose-400",
      border: "border-rose-200/30 dark:border-rose-500/30",
      hover: "hover:bg-rose-500/10 dark:hover:bg-rose-500/20",
    },
    amber: {
      text: "text-amber-500 dark:text-amber-400",
      gradient: "from-amber-500 to-amber-400",
      border: "border-amber-200/30 dark:border-amber-500/30",
      hover: "hover:bg-amber-500/10 dark:hover:bg-amber-500/20",
    },
    emerald: {
      text: "text-emerald-500 dark:text-emerald-400",
      gradient: "from-emerald-500 to-emerald-400",
      border: "border-emerald-200/30 dark:border-emerald-500/30",
      hover: "hover:bg-emerald-500/10 dark:hover:bg-emerald-500/20",
    },
  }

  const colorClasses = colorMap[color] || colorMap.blue

  return (
    <motion.div
      variants={variants}
      whileHover={{ y: -5 }}
      className="h-full flex flex-col backdrop-blur-xl bg-white/30 dark:bg-slate-800/30 rounded-2xl border border-white/30 dark:border-slate-700/30 hover:border-blue-300/50 dark:hover:border-blue-500/30 transition-all duration-500 hover:shadow-xl hover:shadow-blue-500/10 dark:hover:shadow-blue-500/5 group overflow-hidden"
    >
      <div className="relative h-48 overflow-hidden rounded-t-2xl">
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>

        <img
          src={image || "/placeholder.svg"}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />

        <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2">
          <div className={`p-2 rounded-lg bg-white/20 backdrop-blur-md ${colorClasses.text}`}>{icon}</div>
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

      <div className={`p-6 mt-auto border-t border-slate-200/30 dark:border-slate-700/30 grid gap-3 ${installLink ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-2"}`}>
        <ProjectButton href={link} icon={<Github className="h-4 w-4" />} text="View Code" color={color} />

        <ProjectButton href={demoLink} icon={<Eye className="h-4 w-4" />} text="Live Demo" color={color} isOutline />

        {installLink && (
          <ProjectButton href={installLink} icon={<Download className="h-4 w-4" />} text="Install App" color={color} isOutline />
        )}
      </div>
    </motion.div>
  )
}

function ProjectButton({ href, icon, text, color, isOutline = false }) {
  const colorMap = {
    blue: {
      text: "text-blue-500 dark:text-blue-400",
      gradient: "from-blue-500 to-blue-400",
      border: "border-blue-200/30 dark:border-blue-500/30",
      hover: "hover:bg-blue-500/10 dark:hover:bg-blue-500/20",
    },
    indigo: {
      text: "text-indigo-500 dark:text-indigo-400",
      gradient: "from-indigo-500 to-indigo-400",
      border: "border-indigo-200/30 dark:border-indigo-500/30",
      hover: "hover:bg-indigo-500/10 dark:hover:bg-indigo-500/20",
    },
    purple: {
      text: "text-purple-500 dark:text-purple-400",
      gradient: "from-purple-500 to-purple-400",
      border: "border-purple-200/30 dark:border-purple-500/30",
      hover: "hover:bg-purple-500/10 dark:hover:bg-purple-500/20",
    },
    rose: {
      text: "text-rose-500 dark:text-rose-400",
      gradient: "from-rose-500 to-rose-400",
      border: "border-rose-200/30 dark:border-rose-500/30",
      hover: "hover:bg-rose-500/10 dark:hover:bg-rose-500/20",
    },
    amber: {
      text: "text-amber-500 dark:text-amber-400",
      gradient: "from-amber-500 to-amber-400",
      border: "border-amber-200/30 dark:border-amber-500/30",
      hover: "hover:bg-amber-500/10 dark:hover:bg-amber-500/20",
    },
    emerald: {
      text: "text-emerald-500 dark:text-emerald-400",
      gradient: "from-emerald-500 to-emerald-400",
      border: "border-emerald-200/30 dark:border-emerald-500/30",
      hover: "hover:bg-emerald-500/10 dark:hover:bg-emerald-500/20",
    },
  }

  const colorClasses = colorMap[color] || colorMap.blue

  if (isOutline) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`flex items-center justify-center gap-2 py-2 px-4 rounded-xl ${colorClasses.border} ${colorClasses.text} border ${colorClasses.hover} transition-all duration-300 text-sm font-medium`}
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
      className={`flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-gradient-to-r ${colorClasses.gradient} text-white border-none transition-all duration-300 text-sm font-medium`}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
    >
      {icon}
      <span>{text}</span>
    </motion.a>
  )
}