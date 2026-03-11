"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { AnimatedBackground } from "@/components/animated-background"
import { HeroSection } from "@/components/hero-section"
import { DeveloperSection } from "@/components/developer-section"
import { GamerSection } from "@/components/gamer-section"
import { FooterSection } from "@/components/footer-section"
import { Code, Gamepad2 } from "lucide-react"

export default function Home() {
  const [isLoading, setIsLoading] = useState(true)
  const [loadingProgress, setLoadingProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer)
          setTimeout(() => setIsLoading(false), 300)
          return 100
        }
        return prev + Math.random() * 15
      })
    }, 100)

    return () => clearInterval(timer)
  }, [])

  return (
    <>
      {/* Loading screen */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[100] bg-[#0c0c0f] flex flex-col items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <motion.h1
                className="text-4xl md:text-5xl font-bold mb-8"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <span className="text-white">prince</span>
                <span className="text-white/20">_</span>
              </motion.h1>

              {/* Loading bar */}
              <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden mb-4">
                <motion.div
                  className="h-full bg-gradient-to-r from-white/30 to-white/60 rounded-full"
                  style={{ width: `${Math.min(loadingProgress, 100)}%` }}
                />
              </div>

              <p className="text-white/30 text-xs font-mono">
                {loadingProgress < 100 ? "Loading..." : "Ready"}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative min-h-screen overflow-x-hidden">
        <AnimatedBackground />

        <div className="relative z-10">
          {/* Hero Section */}
          <HeroSection />

          {/* Split Screen Section */}
          <section className="relative px-4 py-20 md:py-32">
            <div className="max-w-7xl mx-auto">
              {/* Section title */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="text-center mb-16 md:mb-24"
              >
                <motion.div
                  initial={{ scale: 0.9 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  whileHover={{ scale: 1.05, rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center gap-3 mb-6 cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center">
                    <Code size={18} className="text-white/60" />
                  </div>
                  <div className="w-px h-6 bg-white/10" />
                  <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center">
                    <Gamepad2 size={18} className="text-white/60" />
                  </div>
                </motion.div>

                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">
                  <span className="text-gradient">Code</span>
                  <span className="text-white/20 mx-3">×</span>
                  <span className="text-gradient">Play</span>
                </h2>

                <p className="text-white/40 text-sm md:text-base max-w-lg mx-auto leading-relaxed">
                  Совмещаю страсть к разработке с профессиональным геймингом.
                  <br className="hidden md:block" />
                  Два мира — одна цель: быть лучшим в каждом.
                </p>
              </motion.div>

              {/* Split grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
                {/* Developer side */}
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="relative"
                >
                  {/* Side decoration */}
                  <div className="absolute -left-4 lg:-left-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent hidden lg:block" />
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="absolute -left-4 lg:-left-12 top-1/2 -translate-y-1/2 -rotate-90 origin-center"
                  >
                    <span className="text-white/10 text-xs tracking-[0.3em] uppercase hidden lg:block">
                      Developer
                    </span>
                  </motion.div>

                  <DeveloperSection />
                </motion.div>

                {/* Gamer side */}
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="relative"
                >
                  {/* Side decoration */}
                  <div className="absolute -right-4 lg:-right-8 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/10 to-transparent hidden lg:block" />
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                    className="absolute -right-4 lg:-right-12 top-1/2 -translate-y-1/2 rotate-90 origin-center"
                  >
                    <span className="text-white/10 text-xs tracking-[0.3em] uppercase hidden lg:block">
                      Gamer
                    </span>
                  </motion.div>

                  <GamerSection />
                </motion.div>
              </div>

              {/* Center connector */}
              <div className="absolute left-1/2 -translate-x-1/2 top-[200px] bottom-0 w-px bg-gradient-to-b from-transparent via-white/[0.05] to-transparent hidden lg:block pointer-events-none" />
            </div>
          </section>

          {/* Footer */}
          <FooterSection />
        </div>
      </main>
    </>
  )
}
