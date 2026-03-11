"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Trophy, Target, Swords, Zap, Crown, Star, Crosshair, Keyboard, Gamepad2, Shield, Heart, Clock, TrendingUp } from "lucide-react"

const games = [
  {
    name: "Dota 2",
    icon: Swords,
    mmr: "5800",
    rank: "Divine",
    hours: "8000+",
    heroes: ["Arc Warden", "Naga Siren", "Phantom Lancer", "Anti-Mage"],
    winrate: "54%",
    featured: true,
  },
  {
    name: "CS2",
    icon: Crosshair,
    rank: "Premier Elite",
    hours: "8000+",
    featured: false,
  },
  {
    name: "osu!",
    icon: Target,
    rank: "Rhythm Master",
    hours: "3 years+",
    featured: false,
  },
  {
    name: "Roblox",
    icon: Zap,
    rank: "Creator",
    hours: "100+",
    featured: false,
  },
  {
    name: "Monkeytype",
    icon: Keyboard,
    rank: "Speed type",
    hours: "∞",
    wpm: "120+",
    featured: false,
  },
]

const achievements = [
  { name: "Divine Rank", icon: Crown, description: "5800 MMR в Dota 2", rarity: "legendary", unlocked: true },
  { name: "Illusion Master", icon: Swords, description: "Основные герои иллюзий", rarity: "epic", unlocked: true },
  { name: "Speed Demon", icon: Keyboard, description: "120+ WPM", rarity: "epic", unlocked: true },
  { name: "Night Owl", icon: Star, description: "1000+ ночных часов", rarity: "rare", unlocked: true },
  { name: "Multi-gamer", icon: Trophy, description: "5+ игр освоено", rarity: "legendary", unlocked: true },
  { name: "Perfectionist", icon: Target, description: "osu! Excellence", rarity: "rare", unlocked: true },
]

const getRarityStyles = (rarity: string) => {
  switch (rarity) {
    case "legendary":
      return "border-yellow-500/30 bg-yellow-500/5 text-yellow-400/80"
    case "epic":
      return "border-purple-500/30 bg-purple-500/5 text-purple-400/80"
    case "rare":
      return "border-blue-500/30 bg-blue-500/5 text-blue-400/80"
    default:
      return "border-white/10 bg-white/5 text-white/60"
  }
}

export function GamerSection() {
  const [selectedGame, setSelectedGame] = useState<string | null>("Dota 2")
  const [hoveredAchievement, setHoveredAchievement] = useState<string | null>(null)

  const featuredGame = games.find((g) => g.name === selectedGame) || games[0]

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-4"
      >
        <div className="w-10 h-10 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center">
          <Gamepad2 size={18} className="text-white/70" />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-white/90">Gamer</h2>
          <p className="text-white/40 text-sm">5800 MMR и другие достижения</p>
        </div>
      </motion.div>

      {/* Player Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass border border-white/[0.06] rounded-2xl p-5 glow"
      >
        <div className="flex items-center gap-4 mb-5">
          <div className="relative">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center">
              <Crown size={24} className="text-white/80" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-green-500/20 border-2 border-[#14141a] flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            </div>
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-white/90">prince</h3>
            <p className="text-xs text-white/40">Level 20 • Novosibirsk Server</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-white/40">Main</p>
            <p className="text-sm text-white/70">Illusion Carry</p>
          </div>
        </div>

        {/* Stats bars */}
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-white/50 flex items-center gap-1.5">
                <Heart size={12} className="text-red-400/60" /> Skill
              </span>
              <span className="text-white/60 font-mono">MAX</span>
            </div>
            <div className="h-2.5 bg-white/[0.05] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-red-500/30 via-red-400/40 to-red-500/30 rounded-full relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              </motion.div>
            </div>
          </div>
          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-white/50 flex items-center gap-1.5">
                <Shield size={12} className="text-blue-400/60" /> Dedication
              </span>
              <span className="text-white/60 font-mono">∞</span>
            </div>
            <div className="h-2.5 bg-white/[0.05] rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: "95%" }}
                viewport={{ once: true }}
                transition={{ duration: 1.5, delay: 0.2, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-blue-500/30 via-blue-400/40 to-blue-500/30 rounded-full relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Games Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="space-y-4"
      >
        <div className="flex items-center gap-2 text-white/40 text-sm">
          <Gamepad2 size={14} />
          <span>Игры</span>
        </div>

        {/* Game selector */}
        <div className="flex flex-wrap gap-2">
          {games.map((game) => (
            <motion.button
              key={game.name}
              onClick={() => setSelectedGame(game.name)}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition-all duration-300 ${
                selectedGame === game.name
                  ? "bg-white/[0.08] border-white/[0.15] text-white shadow-lg shadow-white/5"
                  : "bg-white/[0.02] border-white/[0.06] text-white/50 hover:text-white/70 hover:border-white/[0.1] hover:bg-white/[0.04]"
              }`}
            >
              <game.icon size={14} />
              <span className="text-sm">{game.name}</span>
            </motion.button>
          ))}
        </div>

        {/* Selected game details */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedGame}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="glass border border-white/[0.06] rounded-2xl p-5"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center">
                  <featuredGame.icon size={22} className="text-white/70" />
                </div>
                <div>
                  <h4 className="font-semibold text-white/90">{featuredGame.name}</h4>
                  <p className="text-xs text-white/40">{featuredGame.hours} часов</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-white/40">Rank</p>
                <p className="text-sm font-medium text-white/80">{featuredGame.rank}</p>
              </div>
            </div>

            {/* Game specific stats */}
            {featuredGame.mmr && (
              <div className="grid grid-cols-3 gap-3 mb-4">
                <motion.div 
                  whileHover={{ scale: 1.05, y: -3 }}
                  className="text-center p-3 bg-white/[0.03] rounded-xl border border-white/[0.04] hover:bg-white/[0.05] hover:border-white/[0.08] transition-all duration-300 cursor-default"
                >
                  <TrendingUp size={16} className="mx-auto mb-1 text-white/40" />
                  <p className="text-lg font-semibold text-white/90">{featuredGame.mmr}</p>
                  <p className="text-[10px] text-white/40">MMR</p>
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.05, y: -3 }}
                  className="text-center p-3 bg-white/[0.03] rounded-xl border border-white/[0.04] hover:bg-white/[0.05] hover:border-white/[0.08] transition-all duration-300 cursor-default"
                >
                  <Target size={16} className="mx-auto mb-1 text-white/40" />
                  <p className="text-lg font-semibold text-white/90">{featuredGame.winrate}</p>
                  <p className="text-[10px] text-white/40">Winrate</p>
                </motion.div>
                <motion.div 
                  whileHover={{ scale: 1.05, y: -3 }}
                  className="text-center p-3 bg-white/[0.03] rounded-xl border border-white/[0.04] hover:bg-white/[0.05] hover:border-white/[0.08] transition-all duration-300 cursor-default"
                >
                  <Clock size={16} className="mx-auto mb-1 text-white/40" />
                  <p className="text-lg font-semibold text-white/90">{featuredGame.hours}</p>
                  <p className="text-[10px] text-white/40">Часов</p>
                </motion.div>
              </div>
            )}

            {featuredGame.wpm && (
              <div className="text-center p-4 bg-white/[0.03] rounded-xl border border-white/[0.04] mb-4">
                <p className="text-3xl font-bold text-white/90">{featuredGame.wpm}</p>
                <p className="text-xs text-white/40 mt-1">Words Per Minute</p>
              </div>
            )}

            {/* Heroes */}
            {featuredGame.heroes && (
              <div>
                <p className="text-xs text-white/40 mb-2">Main Heroes</p>
                <div className="flex flex-wrap gap-2">
                  {featuredGame.heroes.map((hero) => (
                    <motion.span
                      key={hero}
                      whileHover={{ scale: 1.08, y: -2 }}
                      className="px-3 py-1.5 text-xs bg-white/[0.05] border border-white/[0.08] rounded-lg text-white/70 cursor-default hover:bg-white/[0.08] hover:border-white/[0.12] hover:text-white/90 transition-all duration-200"
                    >
                      {hero}
                    </motion.span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        <div className="flex items-center gap-2 text-white/40 text-sm">
          <Trophy size={14} />
          <span>Достижения</span>
          <span className="text-white/20">• {achievements.filter((a) => a.unlocked).length}/{achievements.length}</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              onMouseEnter={() => setHoveredAchievement(achievement.name)}
              onMouseLeave={() => setHoveredAchievement(null)}
              whileHover={{ scale: 1.05, y: -4, rotate: [0, -2, 2, 0] }}
              className={`relative p-3 rounded-xl border cursor-default transition-all duration-300 ${getRarityStyles(achievement.rarity)}`}
            >
              <div className="flex items-center gap-2 mb-1">
                <achievement.icon size={14} />
                <span className="text-xs font-medium truncate">{achievement.name}</span>
              </div>
              <p className="text-[10px] text-white/40 truncate">{achievement.description}</p>

              {/* Rarity indicator */}
              <div className="absolute top-2 right-2">
                <div
                  className={`w-1.5 h-1.5 rounded-full ${
                    achievement.rarity === "legendary"
                      ? "bg-yellow-400"
                      : achievement.rarity === "epic"
                      ? "bg-purple-400"
                      : "bg-blue-400"
                  }`}
                />
              </div>

              {/* Hover tooltip */}
              <AnimatePresence>
                {hoveredAchievement === achievement.name && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-white/10 backdrop-blur-sm rounded text-[10px] text-white/70 whitespace-nowrap z-10"
                  >
                    {achievement.rarity.charAt(0).toUpperCase() + achievement.rarity.slice(1)}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Gaming quote */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-center p-6 glass border border-white/[0.06] rounded-2xl"
      >
        <p className="text-white/50 text-sm italic mb-2">"Главное не победа, а участие..."</p>
        <p className="text-white/30 text-xs">— Нет, главное победа.</p>
      </motion.div>
    </div>
  )
}
