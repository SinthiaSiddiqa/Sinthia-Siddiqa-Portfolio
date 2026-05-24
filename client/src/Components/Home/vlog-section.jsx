"use client"

import { useRef, useEffect } from "react"
import { motion, useAnimation, useInView } from "framer-motion"
import { ArrowRight, Youtube, Clock, Calendar, ChefHat } from "lucide-react"

export function VlogSection() {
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
    <section id="vlog" ref={ref} className="py-24 px-4 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white/0 dark:from-slate-900/0 via-rose-500/5 dark:via-rose-500/5 to-white/0 dark:to-slate-900/0" />
      <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-gradient-to-br from-rose-500/10 to-pink-500/10 rounded-full blur-3xl animate-blob animation-delay-1000"></div>
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-gradient-to-br from-orange-500/10 to-rose-500/10 rounded-full blur-3xl animate-blob animation-delay-3000"></div>

      <div className="max-w-6xl mx-auto relative">
        <motion.div variants={fadeIn} initial="hidden" animate={controls} className="flex flex-col items-center mb-16">
          <motion.div
            variants={item}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm border border-slate-200 dark:border-slate-700 text-sm text-slate-700 dark:text-slate-300 mb-4"
          >
            <Youtube className="h-3.5 w-3.5 text-rose-500" />
            <span>Culinary Adventures</span>
          </motion.div>

          <motion.h2
            variants={item}
            className="text-4xl md:text-5xl font-bold text-center text-slate-900 dark:text-white mb-4"
          >
            My Cooking Vlog
          </motion.h2>

          <motion.div
            variants={item}
            className="w-24 h-1.5 bg-gradient-to-r from-rose-500 to-pink-500 rounded-full mb-6"
          />

          <motion.p variants={item} className="text-lg text-center text-slate-600 dark:text-slate-400 max-w-2xl mb-8">
            Welcome to my culinary journey! I share my passion for cooking through recipes, techniques, and stories that
            celebrate the joy of serving delicious food to people.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <VlogCard
            title="Homemade Pasta from Scratch"
            description="Learn how to make authentic Italian pasta with just flour and eggs. I'll show you the traditional techniques passed down through generations."
            date="March 15, 2023"
            duration="18:42"
            image="https://images.unsplash.com/photo-1556760544-74068565f05c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
            delay={0.1}
            variants={item}
            views="24.5K"
          />
          <VlogCard
            title="Perfect Chocolate Soufflé"
            description="Master this classic French dessert with my foolproof technique. Never worry about a collapsed soufflé again with these expert tips."
            date="April 22, 2023"
            duration="14:18"
            image="https://images.unsplash.com/photo-1610611424854-5e07032143d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
            delay={0.2}
            variants={item}
            views="18.7K"
          />
          <VlogCard
            title="Thai Street Food at Home"
            description="Bring the vibrant flavors of Thailand to your kitchen with these authentic recipes. From Pad Thai to Green Curry, experience the taste of Bangkok."
            date="May 10, 2023"
            duration="22:05"
            image="https://images.unsplash.com/photo-1569562211093-4ed0d0758f12?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
            delay={0.3}
            variants={item}
            views="32.1K"
          />
          <VlogCard
            title="Sourdough Bread Masterclass"
            description="A complete guide to creating your own sourdough starter and baking perfect bread. Learn the science behind the perfect crust and crumb."
            date="June 5, 2023"
            duration="28:37"
            image="https://images.unsplash.com/photo-1585478259715-876a6a81fc08?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
            delay={0.4}
            variants={item}
            views="41.3K"
          />
          <VlogCard
            title="Seasonal Summer Salads"
            description="Five refreshing salads that highlight the best produce of summer. These colorful, nutritious dishes are perfect for hot days and outdoor gatherings."
            date="July 18, 2023"
            duration="16:24"
            image="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
            delay={0.5}
            variants={item}
            views="19.8K"
          />
          <VlogCard
            title="Cooking for a Crowd"
            description="Tips and recipes for stress-free entertaining when serving large groups. Learn how to prepare ahead and enjoy your own party without the last-minute rush."
            date="August 30, 2023"
            duration="25:12"
            image="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80"
            delay={0.6}
            variants={item}
            views="27.4K"
          />
        </div>

        <motion.div variants={item} className="mt-16 text-center">
          <a
            href="#"
            className="group relative overflow-hidden px-8 py-4 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-medium text-lg inline-flex items-center shadow-lg shadow-rose-500/20 dark:shadow-pink-500/20 hover:shadow-xl hover:shadow-rose-500/30"
            aria-label="View all vlog posts"
          >
            <span className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="absolute -inset-x-full inset-y-0 w-[200%] bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-shimmer" />
            <span className="relative z-10 flex items-center">
              View All Cooking Videos
              <ArrowRight className="ml-2 h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}

function VlogCard({ title, description, date, duration, image, views, delay = 0, variants }) {
  return (
    <motion.div
      variants={variants}
      whileHover={{ y: -5 }}
      className="h-full flex flex-col overflow-hidden backdrop-blur-xl bg-white/30 dark:bg-slate-800/30 rounded-2xl border border-white/30 dark:border-slate-700/30 hover:border-rose-300/50 dark:hover:border-rose-500/30 transition-all duration-500 hover:shadow-xl hover:shadow-rose-500/10 dark:hover:shadow-rose-500/5 group"
    >
      <div className="relative overflow-hidden h-52">
        <img
          src={image || "/placeholder.svg"}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="p-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30 transform scale-75 group-hover:scale-100 transition-transform duration-300">
            <svg
              className="w-10 h-10 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>

        {/* Video duration */}
        <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/60 backdrop-blur-md rounded text-xs text-white flex items-center">
          <Clock className="h-3 w-3 mr-1" />
          {duration}
        </div>

        {/* Date badge */}
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center px-2.5 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs text-white border border-white/30 shadow-lg shadow-black/10">
            <Calendar className="h-3 w-3 mr-1" />
            {date}
          </span>
        </div>
      </div>

      <div className="p-5 flex-grow">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            <ChefHat className="h-4 w-4 text-rose-500 mr-1.5" />
            <span className="text-sm text-slate-600 dark:text-slate-400">Cooking Tutorial</span>
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-400 flex items-center">
            <svg
              className="h-4 w-4 mr-1 text-rose-500"
              fill="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
            </svg>
            {views} views
          </div>
        </div>

        <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2 group-hover:text-rose-500 dark:group-hover:text-rose-400 transition-colors">
          <span className="relative">
            {title}
            <motion.span
              className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-rose-500 to-pink-500 group-hover:w-full"
              transition={{ duration: 0.3 }}
            />
          </span>
        </h3>

        <p className="text-slate-600 dark:text-slate-400 line-clamp-3">{description}</p>
      </div>

      <div className="p-4 mt-auto border-t border-slate-200/30 dark:border-slate-700/30">
        <a
          href="#"
          className="w-full inline-block text-center py-2.5 rounded-xl bg-white/50 dark:bg-slate-700/50 hover:bg-rose-500/10 dark:hover:bg-rose-500/20 transition-all duration-300 text-slate-700 dark:text-slate-300 group-hover:text-rose-500 dark:group-hover:text-rose-400 font-medium"
          aria-label={`Watch ${title} vlog`}
        >
          <span className="flex items-center justify-center">
            Watch Video
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </a>
      </div>
    </motion.div>
  )
}

