"use client"

import { useEffect, useState, useCallback } from "react"
import { motion, AnimatePresence } from "framer-motion"

const lyrics = [
  "Возвращаешься домой опять в усталости",
  "Расстроенный, недовольный",
  "Тебе бывает больно",
  "Ты записываешь каждое событие",
  "Боясь пропустить детали",
  "Лишь бы никто не узнал и",
  "Может быть однажды в твоём дневнике появится",
  "Хотя бы капля позитива, что в округе всё исправится",
  "Ну а сейчас",
  "Ты снова один",
  "Ты загнал себя в угол",
  "Придумал себе море",
  "Хоть и тонешь в луже",
  "Остановись",
  "Ты же знаешь, что будет",
  "Как в прошлый раз",
  "Но хуже",
  "Нарисованные молнии и звезды",
  "За полями тетради обычно",
  "Скрывались где-то меж твоих самых мрачных мыслей",
  "Остановись, ведь мы движемся слишком быстро",
  "И я уже не понимаю, что к чему",
  "Но точно знаю, что скоро это всё пройдет",
]

interface FloatingLine {
  id: number
  text: string
  x: number
  y: number
  opacity: number
  scale: number
  rotation: number
}

export function AnimatedBackground() {
  const [currentLyric, setCurrentLyric] = useState(0)
  const [displayedText, setDisplayedText] = useState("")
  const [isTyping, setIsTyping] = useState(true)
  const [floatingLines, setFloatingLines] = useState<FloatingLine[]>([])
  const [mousePosition, setMousePosition] = useState({ x: 50, y: 50 })

  // Typing effect for main lyric
  useEffect(() => {
    const text = lyrics[currentLyric]
    let charIndex = 0

    if (isTyping) {
      const typeInterval = setInterval(() => {
        if (charIndex <= text.length) {
          setDisplayedText(text.slice(0, charIndex))
          charIndex++
        } else {
          clearInterval(typeInterval)
          setTimeout(() => setIsTyping(false), 2000)
        }
      }, 50)

      return () => clearInterval(typeInterval)
    } else {
      // Erase effect
      let eraseIndex = text.length
      const eraseInterval = setInterval(() => {
        if (eraseIndex >= 0) {
          setDisplayedText(text.slice(0, eraseIndex))
          eraseIndex--
        } else {
          clearInterval(eraseInterval)
          setCurrentLyric((prev) => (prev + 1) % lyrics.length)
          setIsTyping(true)
        }
      }, 30)

      return () => clearInterval(eraseInterval)
    }
  }, [currentLyric, isTyping])

  // Generate floating lines periodically
  useEffect(() => {
    const generateLine = () => {
      const randomLyric = lyrics[Math.floor(Math.random() * lyrics.length)]
      const newLine: FloatingLine = {
        id: Date.now() + Math.random(),
        text: randomLyric,
        x: Math.random() * 80 + 10,
        y: Math.random() * 80 + 10,
        opacity: 0.03 + Math.random() * 0.04,
        scale: 0.6 + Math.random() * 0.4,
        rotation: (Math.random() - 0.5) * 30,
      }

      setFloatingLines((prev) => [...prev.slice(-8), newLine])
    }

    generateLine()
    const interval = setInterval(generateLine, 4000)
    return () => clearInterval(interval)
  }, [])

  // Mouse tracking
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Pure black base */}
      <div className="absolute inset-0 bg-[#050505]" />

      {/* Subtle radial gradient - mouse following */}
      <motion.div
        className="absolute w-[1200px] h-[1200px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(255,255,255,0.015) 0%, transparent 60%)",
          left: `${mousePosition.x}%`,
          top: `${mousePosition.y}%`,
          transform: "translate(-50%, -50%)",
        }}
        transition={{ type: "spring", damping: 50, stiffness: 100 }}
      />

      {/* Center spotlight */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(255,255,255,0.02) 0%, transparent 50%)",
        }}
      />

      {/* Floating lyric lines in background */}
      <AnimatePresence>
        {floatingLines.map((line) => (
          <motion.div
            key={line.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: line.opacity, scale: line.scale }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 2 }}
            className="absolute font-mono text-white whitespace-nowrap select-none"
            style={{
              left: `${line.x}%`,
              top: `${line.y}%`,
              transform: `rotate(${line.rotation}deg)`,
              fontSize: `${10 + line.scale * 8}px`,
            }}
          >
            {line.text}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Main centered lyric */}
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="text-center px-8 max-w-4xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.p
            className="text-white/[0.06] text-2xl md:text-4xl lg:text-5xl font-light tracking-wide leading-relaxed"
            style={{ fontStyle: "italic" }}
          >
            {displayedText}
            <motion.span
              animate={{ opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="inline-block w-[3px] h-[1em] bg-white/10 ml-1 align-middle"
            />
          </motion.p>
        </motion.div>
      </div>

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: "100px 100px",
        }}
      />

      {/* Vignette - stronger */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at center, transparent 0%, transparent 40%, rgba(5,5,5,0.8) 100%)
          `,
        }}
      />

      {/* Top and bottom fade */}
      <div
        className="absolute inset-x-0 top-0 h-40"
        style={{
          background: "linear-gradient(to bottom, #050505, transparent)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-40"
        style={{
          background: "linear-gradient(to top, #050505, transparent)",
        }}
      />
    </div>
  )
}
