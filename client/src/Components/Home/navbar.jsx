"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ThemeToggle } from "./theme-toggle"

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("")
  const [scrolled, setScrolled] = useState(false)

  const navLinks = [
    { href: "#", label: "Home", icon: HomeIcon },
    { href: "#about", label: "About", icon: UserIcon },
    { href: "#skills", label: "Skills", icon: WrenchIcon },
    { href: "#vlog", label: "Vlog", icon: VideoIcon },
    { href: "#projects", label: "Projects", icon: BriefcaseIcon },
    { href: "#contact", label: "Contact", icon: MailIcon },
  ]

  useEffect(() => {
    const handleScroll = () => {
      // Check if page is scrolled
      setScrolled(window.scrollY > 20)

      // Determine active section
      const sections = navLinks.map((link) => link.href.replace("#", "")).filter(Boolean)

      for (const section of sections.reverse()) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 100) {
            setActiveSection(section)
            break
          }
        }
      }

      // If at the top, set Home as active
      if (window.scrollY < 100) {
        setActiveSection("")
      }
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll() // Initial check

    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  // Handle smooth scrolling
  const handleLinkClick = (e, href) => {
    e.preventDefault()
    setIsOpen(false)

    const targetId = href.replace("#", "")
    const element = targetId ? document.getElementById(targetId) : document.body

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "py-2 backdrop-blur-xl bg-white/60 dark:bg-gray-900/60 shadow-lg shadow-black/5 dark:shadow-white/5 border-b border-white/10 dark:border-gray-800/30"
          : "py-4 bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 flex items-center justify-between">
        <a
          href="#"
          className="flex items-center gap-2 text-xl font-bold"
          onClick={(e) => handleLinkClick(e, "#")}
          aria-label="Go to home section"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-rose-500 to-blue-500 rounded-full blur-sm animate-pulse"></div>
            <div className="relative bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-full p-1.5 border border-rose-200/20 dark:border-rose-500/20">
              <svg
                className="h-5 w-5 text-rose-500"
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
            </div>
          </div>
          <div className="relative overflow-hidden">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-rose-500 to-blue-500 animate-gradient">
              Sinthia
            </span>
            <motion.span
              className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-rose-500 to-blue-500"
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: scrolled ? 0 : 1 }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-4">
          <nav className="flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive =
                (link.href === "#" && activeSection === "") ||
                (link.href !== "#" && activeSection === link.href.replace("#", ""))

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`relative px-3 py-2 text-sm rounded-md transition-all duration-300 overflow-hidden group ${
                    isActive
                      ? "text-rose-500 font-medium"
                      : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100"
                  }`}
                  aria-label={`Go to ${link.label} section`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span className="relative z-10">{link.label}</span>
                  <span
                    className={`absolute inset-0 bg-gradient-to-r from-rose-500/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${isActive ? "opacity-100" : ""}`}
                  ></span>
                  {isActive && (
                    <motion.div
                      layoutId="navbar-indicator"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-rose-500 to-blue-500 mx-3"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </a>
              )
            })}
          </nav>

          <ThemeToggle />
        </div>

        {/* Mobile Menu Button and Theme Toggle */}
        <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />

          <button
            className="relative overflow-hidden p-2 rounded-full bg-white/10 dark:bg-gray-800/20 backdrop-blur-lg border border-white/20 dark:border-gray-700/30 text-gray-700 dark:text-gray-300 hover:text-rose-500 dark:hover:text-rose-400 transition-all duration-300 group"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
          >
            <span className="absolute inset-0 bg-gradient-to-tr from-rose-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
            <span className="relative z-10 flex">
              <AnimatePresence mode="wait">
                <motion.div
                  key={isOpen ? "close" : "menu"}
                  initial={{ opacity: 0, rotate: isOpen ? -90 : 90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: isOpen ? 90 : -90 }}
                  transition={{ duration: 0.3 }}
                >
                  {isOpen ? (
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M6 18L18 6M6 6l12 12"
                      ></path>
                    </svg>
                  ) : (
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M4 6h16M4 12h16M4 18h16"
                      ></path>
                    </svg>
                  )}
                </motion.div>
              </AnimatePresence>
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Navigation - Improved Design */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden fixed inset-x-0 top-[60px] z-40 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl overflow-auto border-t border-white/10 dark:border-gray-800/30 max-h-[calc(100vh-60px)] rounded-b-2xl shadow-xl"
          >
            <div className="flex flex-col py-4 px-4">
              <nav className="grid grid-cols-2 gap-3">
                {navLinks.map((link, index) => {
                  const isActive =
                    (link.href === "#" && activeSection === "") ||
                    (link.href !== "#" && activeSection === link.href.replace("#", ""))
                  const Icon = link.icon

                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <a
                        href={link.href}
                        onClick={(e) => handleLinkClick(e, link.href)}
                        className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl transition-all duration-300 ${
                          isActive
                            ? "bg-gradient-to-r from-rose-500/20 to-blue-500/20 text-rose-500 font-medium"
                            : "hover:bg-gradient-to-r hover:from-rose-500/10 hover:to-blue-500/10 text-gray-800 dark:text-gray-200"
                        }`}
                        aria-label={`Go to ${link.label} section`}
                        aria-current={isActive ? "page" : undefined}
                      >
                        <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-rose-200/10 dark:border-rose-500/10 shadow-lg shadow-rose-500/10 dark:shadow-rose-500/5">
                          <motion.div
                            animate={{
                              scale: isActive ? [1, 1.1, 1] : 1,
                            }}
                            transition={{
                              duration: 0.5,
                              repeat: isActive ? Number.POSITIVE_INFINITY : 0,
                              repeatDelay: 3,
                            }}
                          >
                            <Icon className="h-5 w-5 text-rose-500" />
                          </motion.div>
                        </div>
                        <span className="text-sm font-medium">{link.label}</span>
                      </a>
                    </motion.div>
                  )
                })}
              </nav>

              <div className="mt-6 px-2">
                <a
                  href="#contact"
                  className="w-full group relative overflow-hidden px-6 py-3 rounded-xl bg-gradient-to-r from-rose-500 to-blue-500 text-white font-medium text-base flex items-center justify-center shadow-lg shadow-rose-500/20 dark:shadow-blue-500/20"
                  onClick={(e) => handleLinkClick(e, "#contact")}
                  aria-label="Go to contact section"
                >
                  <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="absolute -inset-x-full inset-y-0 w-[200%] bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-shimmer" />
                  <span className="relative z-10 flex items-center">
                    Get In Touch
                    <svg
                      className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      ></path>
                    </svg>
                  </span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

// Icon components
function HomeIcon({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
      <polyline points="9 22 9 12 15 12 15 22"></polyline>
    </svg>
  )
}

function UserIcon({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
      <circle cx="12" cy="7" r="4"></circle>
    </svg>
  )
}

function WrenchIcon({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
    </svg>
  )
}

function VideoIcon({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="m22 8-6 4 6 4V8Z"></path>
      <rect width="14" height="12" x="2" y="6" rx="2" ry="2"></rect>
    </svg>
  )
}

function BriefcaseIcon({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="14" x="2" y="7" rx="2" ry="2"></rect>
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
    </svg>
  )
}

function MailIcon({ className }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="16" x="2" y="4" rx="2"></rect>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
    </svg>
  )
}

