"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useAnimation, useInView } from "framer-motion"
import {
  Mail,
  Send,
  User,
  MessageSquare,
  Briefcase,
  CheckCircle,
  Loader2,
  ArrowRight,
  Phone,
  MapPin,
} from "lucide-react"

export function ContactSection() {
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
    <section id="contact" ref={ref} className="py-24 px-4 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/0 dark:from-slate-900/0 via-rose-500/5 dark:via-rose-500/5 to-white/0 dark:to-slate-900/0" />
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-gradient-to-br from-rose-500/10 to-pink-500/10 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-1/4 right-1/3 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl animate-blob animation-delay-4000"></div>

      <div className="max-w-6xl mx-auto relative">
        <motion.div variants={fadeIn} initial="hidden" animate={controls} className="flex flex-col items-center mb-16">
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300 mb-4"
          >
            <Mail className="h-3.5 w-3.5 text-rose-500" />
            <span>Get In Touch</span>
          </motion.div>

          <motion.h2
            variants={item}
            className="text-4xl md:text-5xl font-bold text-center text-slate-900 dark:text-white mb-4"
          >
            Contact Me
          </motion.h2>

          <motion.div
            variants={item}
            className="w-24 h-1.5 bg-gradient-to-r from-rose-500 to-blue-500 rounded-full mb-6"
          />

          <motion.p variants={item} className="text-lg text-center text-slate-600 dark:text-slate-400 max-w-2xl mb-8">
            Have a question or want to work together? Feel free to reach out!
          </motion.p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Contact Info - 2 columns */}
          <motion.div variants={fadeIn} initial="hidden" animate={controls} className="md:col-span-2">
            <motion.div variants={item}>
              <div className="backdrop-blur-xl bg-white/30 dark:bg-slate-800/30 rounded-2xl p-8 border border-white/30 dark:border-slate-700/30 hover:border-rose-300/50 dark:hover:border-rose-500/30 transition-all duration-500 h-full">
                <h3 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">Let's Connect</h3>

                <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                  I'm always open to discussing new projects, creative ideas or opportunities to be part of your vision.
                </p>

                <div className="space-y-6">
                  <ContactInfoItem
                    icon={<Phone className="h-5 w-5 text-rose-500" />}
                    title="Phone"
                    content="+880 1776566595"
                  />

                  <ContactInfoItem
                    icon={<Mail className="h-5 w-5 text-blue-500" />}
                    title="Email"
                    content="siddiqa15-6415@s.diu.edu.bd"
                  />

                  <ContactInfoItem
                    icon={<MapPin className="h-5 w-5 text-purple-500" />}
                    title="Savar"
                    content="Dhaka, Bangladesh"
                  />
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200/30 dark:border-slate-700/30">
                  <h4 className="text-lg font-semibold mb-4 text-slate-900 dark:text-white">Follow Me</h4>
                  <div className="flex gap-3">
                    <SocialButton icon="github" />
                    <SocialButton icon="linkedin" />
                    <SocialButton icon="twitter" />
                    <SocialButton icon="instagram" />
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form - 3 columns */}
          <motion.div variants={fadeIn} initial="hidden" animate={controls} className="md:col-span-3">
            <motion.div variants={item}>
              <ContactForm />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function ContactInfoItem({ icon, title, content }) {
  return (
    <div className="flex items-start group">
      <div className="p-3 rounded-xl bg-slate-100/50 dark:bg-slate-700/50 mr-4 group-hover:bg-rose-500/10 transition-colors duration-300">
        {icon}
      </div>
      <div>
        <h4 className="font-medium text-slate-900 dark:text-white">{title}</h4>
        <p className="text-slate-600 dark:text-slate-400">{content}</p>
      </div>
    </div>
  )
}

function SocialButton({ icon }) {
  const iconMap = {
    github: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
    linkedin: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
    twitter: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
      </svg>
    ),
    instagram: (
      <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  }

  return (
    <motion.a
      href="#"
      className="p-3 rounded-xl bg-slate-100/50 dark:bg-slate-700/50 text-slate-600 dark:text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 transition-colors duration-300"
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 400, damping: 10 }}
    >
      {iconMap[icon]}
    </motion.a>
  )
}

function ContactForm() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormState((prev) => ({
      ...prev,
      [name]: value,
    }))

    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formState.name.trim()) {
      newErrors.name = "Name is required"
    }

    if (!formState.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^\S+@\S+\.\S+$/.test(formState.email)) {
      newErrors.email = "Email is invalid"
    }

    if (!formState.subject.trim()) {
      newErrors.subject = "Subject is required"
    }

    if (!formState.message.trim()) {
      newErrors.message = "Message is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    // Simulate form submission
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500))
      setIsSubmitted(true)
      setFormState({
        name: "",
        email: "",
        subject: "",
        message: "",
      })
    } catch (error) {
      console.error("Error submitting form:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="backdrop-blur-xl bg-white/30 dark:bg-slate-800/30 rounded-2xl p-8 border border-white/30 dark:border-slate-700/30 hover:border-rose-300/50 dark:hover:border-rose-500/30 transition-all duration-500 h-full">
      {isSubmitted ? (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center p-6 h-full flex flex-col items-center justify-center"
        >
          <div className="mb-6 flex justify-center">
            <div className="rounded-full p-4 bg-rose-500/10">
              <CheckCircle className="h-10 w-10 text-rose-500" />
            </div>
          </div>
          <h3 className="text-2xl font-bold mb-3 text-slate-900 dark:text-white">Message Sent!</h3>
          <p className="text-slate-600 dark:text-slate-400 mb-8 max-w-md">
            Thank you for reaching out. I'll get back to you as soon as possible.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="px-6 py-3 rounded-xl bg-white/50 dark:bg-slate-700/50 border border-slate-200/50 dark:border-slate-600/50 hover:bg-rose-500/10 text-slate-900 dark:text-white transition-all duration-300 flex items-center gap-2"
          >
            <Send className="h-4 w-4" />
            Send Another Message
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <h3 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">Send a Message</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="name"
                className={`block mb-2 text-sm font-medium flex items-center gap-1 ${errors.name ? "text-rose-500" : "text-slate-900 dark:text-white"}`}
              >
                <User className="h-4 w-4" /> Your Name
              </label>
              <input
                id="name"
                name="name"
                value={formState.name}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-xl backdrop-blur-sm bg-white/50 dark:bg-slate-700/50 border ${
                  errors.name
                    ? "border-rose-500"
                    : "border-slate-200/50 dark:border-slate-600/50 focus:border-rose-300 dark:focus:border-rose-500"
                } outline-none transition-all duration-300 text-slate-900 dark:text-white`}
                placeholder="Your name here"
                disabled={isSubmitting}
              />
              {errors.name && <p className="text-rose-500 text-sm mt-1">{errors.name}</p>}
            </div>

            <div>
              <label
                htmlFor="email"
                className={`block mb-2 text-sm font-medium flex items-center gap-1 ${errors.email ? "text-rose-500" : "text-slate-900 dark:text-white"}`}
              >
                <Mail className="h-4 w-4" /> Your Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={formState.email}
                onChange={handleChange}
                className={`w-full px-4 py-3 rounded-xl backdrop-blur-sm bg-white/50 dark:bg-slate-700/50 border ${
                  errors.email
                    ? "border-rose-500"
                    : "border-slate-200/50 dark:border-slate-600/50 focus:border-rose-300 dark:focus:border-rose-500"
                } outline-none transition-all duration-300 text-slate-900 dark:text-white`}
                placeholder="your.email@example.com"
                disabled={isSubmitting}
              />
              {errors.email && <p className="text-rose-500 text-sm mt-1">{errors.email}</p>}
            </div>
          </div>

          <div>
            <label
              htmlFor="subject"
              className={`block mb-2 text-sm font-medium flex items-center gap-1 ${errors.subject ? "text-rose-500" : "text-slate-900 dark:text-white"}`}
            >
              <Briefcase className="h-4 w-4" /> Subject
            </label>
            <input
              id="subject"
              name="subject"
              value={formState.subject}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-xl backdrop-blur-sm bg-white/50 dark:bg-slate-700/50 border ${
                errors.subject
                  ? "border-rose-500"
                  : "border-slate-200/50 dark:border-slate-600/50 focus:border-rose-300 dark:focus:border-rose-500"
              } outline-none transition-all duration-300 text-slate-900 dark:text-white`}
              placeholder="What's this about?"
              disabled={isSubmitting}
            />
            {errors.subject && <p className="text-rose-500 text-sm mt-1">{errors.subject}</p>}
          </div>

          <div>
            <label
              htmlFor="message"
              className={`block mb-2 text-sm font-medium flex items-center gap-1 ${errors.message ? "text-rose-500" : "text-slate-900 dark:text-white"}`}
            >
              <MessageSquare className="h-4 w-4" /> Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formState.message}
              onChange={handleChange}
              className={`w-full px-4 py-3 rounded-xl backdrop-blur-sm bg-white/50 dark:bg-slate-700/50 border ${
                errors.message
                  ? "border-rose-500"
                  : "border-slate-200/50 dark:border-slate-600/50 focus:border-rose-300 dark:focus:border-rose-500"
              } outline-none transition-all duration-300 text-slate-900 dark:text-white min-h-[150px]`}
              placeholder="Your message here..."
              disabled={isSubmitting}
            />
            {errors.message && <p className="text-rose-500 text-sm mt-1">{errors.message}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full relative overflow-hidden group px-6 py-4 rounded-xl bg-gradient-to-r from-rose-500 to-blue-500 text-white font-medium text-base flex items-center justify-center transition-all duration-300 hover:shadow-lg hover:shadow-rose-500/20"
          >
            <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="absolute -inset-x-full inset-y-0 w-[200%] bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-shimmer" />
            <span className="relative z-10 flex items-center">
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Send Message
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </span>
          </button>
        </form>
      )}
    </div>
  )
}

