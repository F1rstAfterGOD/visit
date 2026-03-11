"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MapPin, Calendar, User, Terminal, Gamepad2 } from "lucide-react"

const aliases = ["Toha butterfly", "wash overdose", "qwedismal", "let's rock, baby"]

export function HeroSection() {
  const [showAliases, setShowAliases] = useState(false)
  const [currentMode, setCurrentMode] = useState(0)
  const [typedText, setTypedText] = useState("")
  const [showCursor, setShowCursor] = useState(true)
  const fullText = "Code x Play"

  useEffect(() => {
    let i = 0
    const typingInterval = setInterval(() => {
      if (i <= fullText.length) {
        setTypedText(fullText.slice(0, i))
        i++
      } else {
        clearInterval(typingInterval)
      }
    }, 120)

    return () => clearInterval(typingInterval)
  }, [])

  useEffect(() => {
    const modeInterval = setInterval(() => {
      setCurrentMode((prev) => (prev + 1) % 2)
    }, 4000)

    const cursorInterval = setInterval(() => {
      setShowCursor((prev) => !prev)
    }, 530)

    return () => {
      clearInterval(modeInterval)
      clearInterval(cursorInterval)
    }
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: [0.25, 0.1, 0, 1] }}
        className="text-center relative z-10"
      >
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mb-10"
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.02] border border-white/[0.05] text-white/40 text-xs tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-white/40 animate-pulse" />
            Online
          </span>
        </motion.div>

        {/* Main nickname */}
        <div className="relative inline-block mb-8">
          <motion.h1
            className="text-7xl sm:text-8xl md:text-9xl lg:text-[12rem] font-bold tracking-tighter cursor-pointer select-none"
            onMouseEnter={() => setShowAliases(true)}
            onMouseLeave={() => setShowAliases(false)}
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
          >
            <span className="text-gradient">prince</span>
            <motion.span
              className="text-white/10"
              animate={{ opacity: [0.1, 0.3, 0.1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              _
            </motion.span>
          </motion.h1>

          {/* Aliases dropdown */}
          <AnimatePresence>
            {showAliases && (
              <motion.div
                initial={{ opacity: 0, y: -15, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -15, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="absolute top-full left-1/2 -translate-x-1/2 mt-8 glass-strong border border-white/[0.05] rounded-2xl p-6 min-w-[260px] z-50 glow"
              >
                <p className="text-white/30 text-[10px] uppercase tracking-[0.2em] mb-4">also known as</p>
                <div className="space-y-2">
                  {aliases.map((alias, index) => (
                    <motion.div
                      key={alias}
                      initial={{ opacity: 0, x: -15 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="text-white/60 text-sm hover:text-white transition-colors duration-300 flex items-center gap-3"
                    >
                      <span className="w-1 h-1 rounded-full bg-white/20" />
                      {alias}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Typed tagline */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mb-12"
        >
          <span className="text-xl md:text-2xl lg:text-3xl text-white/20 font-light tracking-widest">
            {typedText}
            <span 
              className={`inline-block w-[2px] h-[0.8em] bg-white/30 ml-1 align-middle transition-opacity duration-100 ${
                showCursor ? 'opacity-100' : 'opacity-0'
              }`} 
            />
          </span>
        </motion.div>

        {/* Personal info - minimal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-6 mb-12 text-white/30 text-sm"
        >
          <div className="flex items-center gap-2">
            <User size={14} className="text-white/20" />
            <span>Антон, 20</span>
          </div>
          <span className="text-white/10">|</span>
          <div className="flex items-center gap-2">
            <Calendar size={14} className="text-white/20" />
            <span>24.02.2006</span>
          </div>
          <span className="text-white/10">|</span>
          <div className="flex items-center gap-2">
            <MapPin size={14} className="text-white/20" />
            <span>Новосибирск</span>
          </div>
        </motion.div>

        {/* Mode switcher */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="relative"
        >
          <motion.div
            className="inline-flex items-center gap-4 px-6 py-4 rounded-2xl bg-white/[0.02] border border-white/[0.05] glow"
            animate={{
              borderColor: currentMode === 0 ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.08)",
            }}
            transition={{ duration: 0.5 }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentMode}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-3"
              >
                {currentMode === 0 ? (
                  <>
                    <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center">
                      <Terminal size={18} className="text-white/50" />
                    </div>
                    <div className="text-left">
                      <p className="text-white/70 text-sm font-medium">Разработка</p>
                      <p className="text-white/30 text-xs">TypeScript / React / Next.js</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center">
                      <Gamepad2 size={18} className="text-white/50" />
                    </div>
                    <div className="text-left">
                      <p className="text-white/70 text-sm font-medium">Игра</p>
                      <p className="text-white/30 text-xs">Dota 2 / 5800 MMR</p>
                    </div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Mode indicators */}
            <div className="flex gap-2 ml-4">
              {[0, 1].map((mode) => (
                <motion.div
                  key={mode}
                  className="w-1.5 h-1.5 rounded-full"
                  animate={{
                    backgroundColor: currentMode === mode ? "rgba(255,255,255,0.6)" : "rgba(255,255,255,0.15)",
                    scale: currentMode === mode ? 1.3 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="flex flex-col items-center gap-3"
        >
          <span className="text-white/15 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-4 h-7 border border-white/15 rounded-full flex justify-center pt-1.5">
            <motion.div
              animate={{ opacity: [0.3, 0.8, 0.3], y: [0, 4, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-0.5 h-1.5 bg-white/40 rounded-full"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
