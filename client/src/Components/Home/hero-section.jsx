"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useAnimation, useInView } from "framer-motion"
import { ArrowRight, Github, Linkedin, Mail, Youtube, ChevronDown, Code, Utensils, Sparkles, Star } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"
import s from "../../images/s.jpg"

export function HeroSection() {
  const controls = useAnimation()
  const ref = useRef(null)
  const isInView = useInView(ref, { once: false, amount: 0.3 })
  const [theme, setTheme] = useState(localStorage.getItem("theme") === "dark" ? "dark" : "light")

  useEffect(() => {
    if (isInView) {
      controls.start("visible")
    }
  }, [controls, isInView])

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const slideUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  }

  const letterAnimation = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  }

  const nameText = "Sinthia Siddiqa"

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center px-4 py-16 overflow-hidden bg-gradient-to-br from-slate-50 to-white dark:from-slate-900 dark:to-slate-800 transition-colors duration-500"
    >
      <ThemeToggle />

      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
          <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <radialGradient id="gradient1" cx="0" cy="0" r="100%" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.15" />
                <stop offset="100%" stopColor="var(--color-background)" stopOpacity="0" />
              </radialGradient>
              <radialGradient id="gradient2" cx="100%" cy="100%" r="100%" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="var(--color-secondary)" stopOpacity="0.15" />
                <stop offset="100%" stopColor="var(--color-background)" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect x="0" y="0" width="100%" height="100%" fill="url(#gradient1)" />
            <rect x="0" y="0" width="100%" height="100%" fill="url(#gradient2)" />
          </svg>
        </div>

        {/* Animated particles */}
        <div className="absolute inset-0">
          {[...Array(20)].map((_, i) => (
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
      </div>

      {/* Main content */}
      <div className="container mx-auto max-w-7xl z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left column - Image */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate={controls}
            className="order-1 lg:order-1 flex-1 flex justify-center"
          >
            <motion.div
              variants={slideUp}
              className="relative"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              {/* Custom hexagonal shape */}
              <div className="relative">
                {/* Hexagon background */}
                <div className="absolute inset-0 -z-10 animate-pulse">
                  <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="hexGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.7" />
                        <stop offset="50%" stopColor="var(--color-accent)" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="var(--color-secondary)" stopOpacity="0.7" />
                      </linearGradient>
                    </defs>
                    <polygon
                      points="50,0 93.3,25 93.3,75 50,100 6.7,75 6.7,25"
                      fill="url(#hexGradient)"
                      stroke="var(--color-primary)"
                      strokeWidth="0.5"
                    />
                  </svg>
                </div>

                {/* Image container */}
                <div className="w-72 h-72 md:w-80 md:h-80 relative overflow-hidden">
                  <svg viewBox="0 0 100 100" width="100%" height="100%" preserveAspectRatio="none">
                    <clipPath id="hexClip">
                      <polygon points="50,3 91,28 91,72 50,97 9,72 9,28" />
                    </clipPath>
                    <image
                      href={s}
                      width="100%"
                      height="100%"
                      preserveAspectRatio="xMidYMid slice"
                      clipPath="url(#hexClip)"
                    />
                  </svg>
                </div>

                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 z-10">
                  <FloatingElement
                    className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white"
                    icon={<Code className="h-5 w-5 text-rose-500" />}
                    text="Developer"
                  />
                </div>
                <div className="absolute -bottom-4 -left-4 z-10">
                  <FloatingElement
                    className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white"
                    icon={<Utensils className="h-5 w-5 text-blue-500" />}
                    text="Foodie"
                  />
                </div>

                {/* Decorative stars */}
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                      transform: `rotate(${Math.random() * 360}deg)`,
                    }}
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.7, 1, 0.7],
                    }}
                    transition={{
                      duration: Math.random() * 2 + 2,
                      repeat: Number.POSITIVE_INFINITY,
                      repeatType: "reverse",
                      ease: "easeInOut",
                      delay: Math.random() * 2,
                    }}
                  >
                    <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right column - Text content */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate={controls}
            className="order-2 lg:order-2 flex-1 text-left"
          >
            <motion.div
              variants={slideUp}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 backdrop-blur-sm border border-slate-200 dark:border-slate-700 text-sm text-slate-600 dark:text-slate-300 mb-8"
            >
              <Sparkles className="h-3.5 w-3.5 text-rose-500" />
              <span>Welcome to my portfolio</span>
            </motion.div>

            <motion.h1
              variants={slideUp}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight text-slate-900 dark:text-white"
            >
              <span className="block mb-2">Hi, I'm</span>
              <div className="overflow-hidden">
                <div className="flex">
                  {nameText.split("").map((letter, index) => (
                    <motion.span
                      key={index}
                      custom={index}
                      variants={letterAnimation}
                      className="inline-block"
                      style={{
                        color: `hsl(${index * 10 + 330}, 80%, ${theme === "dark" ? "60%" : "50%"})`,
                      }}
                    >
                      {letter === " " ? "\u00A0" : letter}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.h1>

            <motion.p
              variants={slideUp}
              className="text-xl md:text-2xl text-slate-600 dark:text-slate-300 mb-8 max-w-xl leading-relaxed"
            >
              I'm a passionate{" "}
              <span className="font-medium text-slate-900 dark:text-white">Computer Science student</span> with a love
              for programming, problem-solving, and creating delicious food experiences.
            </motion.p>

            <motion.div variants={slideUp} className="flex flex-wrap gap-3 mb-10">
              <Badge icon={<Code className="h-3.5 w-3.5" />} text="Programming" />
              <Badge icon={<Utensils className="h-3.5 w-3.5" />} text="Food Enthusiast" />
              <Badge text="CSE Student" />
            </motion.div>

            <motion.div variants={slideUp} className="flex flex-wrap gap-4 mb-12">
              <PrimaryButton href="#projects" text="View Projects" icon={<ArrowRight className="h-4 w-4" />} />
              <SecondaryButton
                href="#vlog"
                text="Explore My Vlog"
                icon={
                  <svg
                    className="w-4 h-4 text-rose-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                    ></path>
                  </svg>
                }
              />
            </motion.div>

            <motion.div variants={slideUp} className="flex gap-4">
              <SocialButton href="https://github.com" icon={<Github />} label="GitHub Profile" />
              <SocialButton href="https://linkedin.com" icon={<Linkedin />} label="LinkedIn Profile" />
              <SocialButton href="https://youtube.com" icon={<Youtube />} label="YouTube Channel" />
              <SocialButton href="mailto:contact@example.com" icon={<Mail />} label="Email Me" />
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, transition: { delay: 1.5 } }}
      >
        <span className="text-sm text-slate-500 dark:text-slate-400">Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown className="h-5 w-5 text-rose-500" />
        </motion.div>
      </motion.div>
    </section>
  )
}

function Badge({ icon, text }) {
  return (
    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-sm text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-rose-300 dark:hover:border-rose-700 transition-colors duration-300">
      {icon && <span className="text-rose-500">{icon}</span>}
      <span>{text}</span>
    </div>
  )
}

function PrimaryButton({ href, text, icon }) {
  return (
    <a
      href={href}
      className="group relative overflow-hidden px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 via-purple-500 to-blue-500 text-white font-medium text-base flex items-center gap-2 shadow-lg shadow-rose-500/10 hover:shadow-rose-500/20 transition-shadow duration-300"
    >
      <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <span className="absolute -inset-x-full inset-y-0 w-[200%] bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-shimmer" />
      <span className="relative z-10 flex items-center gap-2">
        {text}
        <motion.span
          className="flex items-center"
          whileHover={{ x: 3 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          {icon}
        </motion.span>
      </span>
    </a>
  )
}

function SecondaryButton({ href, text, icon }) {
  return (
    <a
      href={href}
      className="px-6 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-rose-300 dark:hover:border-rose-700 transition-all duration-300 text-slate-800 dark:text-white font-medium text-base flex items-center gap-2 shadow-sm hover:shadow-md"
    >
      <span className="text-rose-500">{icon}</span>
      {text}
    </a>
  )
}

function SocialButton({ href, icon, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="relative p-3 h-12 w-12 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-rose-300 dark:hover:border-rose-700 text-slate-600 dark:text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 transition-all duration-300 shadow-sm hover:shadow-md flex items-center justify-center"
    >
      <motion.span whileHover={{ scale: 1.15 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
        {icon}
      </motion.span>
    </a>
  )
}

function FloatingElement({ className, icon, text }) {
  return (
    <motion.div
      className={`flex items-center gap-2 px-4 py-2 rounded-full shadow-lg ${className}`}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.8 }}
      whileHover={{ y: -5 }}
    >
      {icon}
      <span className="text-sm font-medium">{text}</span>
    </motion.div>
  )
}

