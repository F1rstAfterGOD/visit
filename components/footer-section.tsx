"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Terminal, Send, MessageCircle, Copy, Check, ChevronUp, Music, Volume2, VolumeX, Sparkles, Heart, Coffee, Code } from "lucide-react"

const contacts = [
  { type: "telegram", label: "Telegram", username: "@princewqa", icon: Send, color: "from-blue-500/20 to-cyan-500/20" },
  { type: "discord", label: "Discord", username: "qwedism4l", icon: MessageCircle, color: "from-purple-500/20 to-indigo-500/20" },
]

const konamiCode = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"]

const terminalCommands: Record<string, string> = {
  help: `Доступные команды:
  
  about      О разработчике
  skills     Технологии
  games      Любимые игры
  mmr        Показать MMR
  telegram   Скопировать Telegram
  discord    Скопировать Discord
  quote      Случайная цитата
  clear      Очистить терминал
  secret     ???`,
  
  about: `╭───────────────────────────╮
│  Anton (prince)           │
│  20 лет • Новосибирск     │
│  Developer & Gamer        │
╰───────────────────────────╯`,
  
  skills: `→ TypeScript   ████████████████████  95%
→ React        ████████████████████  95%
→ Next.js      ███████████████████░  90%
→ Node.js      █████████████████░░░  85%
→ Python       ████████████████░░░░  80%`,
  
  games: `🎮 Dota 2      • 5800 MMR • Divine
🎯 CS2         • Premier Elite
🎵 osu!        • Rhythm Master
⌨️ Monkeytype  • 120+ WPM`,
  
  mmr: `╔═══════════════════════════╗
║      DOTA 2 STATS          ║
╠═══════════════════════════╣
║  MMR:    5800              ║
║  Rank:   Divine            ║
║  Hours:  2000+             ║
║  Main:   Illusion Carry    ║
╚═══════════════════════════╝`,
  
  quote: `"${["Код работает? Не трогай.", "Это не баг, это фича.", "На моей машине работает.", "// TODO: fix later", "git push --force и молимся"][Math.floor(Math.random() * 5)]}"`,
  
  secret: `✨ Konami Code: ↑↑↓↓←→←→BA ✨`,
}

const funFacts = [
  { icon: Coffee, text: "Скурено за год много" },
  { icon: Code, text: "100k+ строк кода написано" },
  { icon: Heart, text: "Нету контрпиков" },
]

export function FooterSection() {
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [currentCommand, setCurrentCommand] = useState("")
  const [history, setHistory] = useState<{ type: "input" | "output"; text: string }[]>([
    { type: "output", text: "Добро пожаловать в prince_terminal v3.0" },
    { type: "output", text: "Введите 'help' для списка команд" },
  ])
  const [copied, setCopied] = useState<string | null>(null)
  const [konamiIndex, setKonamiIndex] = useState(0)
  const [easterEggActive, setEasterEggActive] = useState(false)
  const [commandHistory, setCommandHistory] = useState<string[]>([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const terminalRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Konami code listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === konamiCode[konamiIndex]) {
        if (konamiIndex === konamiCode.length - 1) {
          setEasterEggActive(true)
          setKonamiIndex(0)
          setTimeout(() => setEasterEggActive(false), 5000)
        } else {
          setKonamiIndex(konamiIndex + 1)
        }
      } else {
        setKonamiIndex(0)
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [konamiIndex])

  // Auto scroll terminal
  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight
    }
  }, [history])

  const handleCommand = (cmd: string) => {
    const command = cmd.toLowerCase().trim()
    
    if (!command) return

    setCommandHistory((prev) => [...prev, command])
    setHistoryIndex(-1)

    if (command === "clear") {
      setHistory([
        { type: "output", text: "Терминал очищен" },
        { type: "output", text: "Введите 'help' для списка команд" },
      ])
      setCurrentCommand("")
      return
    }

    if (command === "telegram") {
      navigator.clipboard.writeText("@princewqa")
      setHistory([
        ...history,
        { type: "input", text: cmd },
        { type: "output", text: "✓ @princewqa скопирован в буфер обмена" },
      ])
      setCurrentCommand("")
      return
    }

    if (command === "discord") {
      navigator.clipboard.writeText("qwedism4l")
      setHistory([
        ...history,
        { type: "input", text: cmd },
        { type: "output", text: "✓ qwedism4l скопирован в буфер обмена" },
      ])
      setCurrentCommand("")
      return
    }

    const response = terminalCommands[command] || `Команда не найдена: ${cmd}\nВведите 'help' для списка команд`

    setHistory([...history, { type: "input", text: cmd }, { type: "output", text: response }])
    setCurrentCommand("")
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowUp") {
      e.preventDefault()
      if (commandHistory.length > 0) {
        const newIndex = historyIndex < commandHistory.length - 1 ? historyIndex + 1 : historyIndex
        setHistoryIndex(newIndex)
        setCurrentCommand(commandHistory[commandHistory.length - 1 - newIndex] || "")
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault()
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1
        setHistoryIndex(newIndex)
        setCurrentCommand(commandHistory[commandHistory.length - 1 - newIndex] || "")
      } else {
        setHistoryIndex(-1)
        setCurrentCommand("")
      }
    }
  }

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text.replace("@", ""))
    setCopied(type)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <footer className="relative mt-24 pb-8">
      {/* Easter egg overlay */}
      <AnimatePresence>
        {easterEggActive && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl"
          >
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{ type: "spring", damping: 15 }}
              className="text-center p-10"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="text-7xl mb-6"
              >
                🎮
              </motion.div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-3xl font-bold text-white mb-3"
              >
                KONAMI CODE!
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-white/60"
              >
                Ты нашел секрет! 🎉
              </motion.p>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="mt-6 flex items-center justify-center gap-2 text-white/30 text-sm"
              >
                <Crown size={14} />
                <span>prince • 5800 MMR • Divine</span>
                <Crown size={14} />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-4xl mx-auto px-4">
        {/* Fun facts */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-6 mb-12"
        >
          {funFacts.map((fact, index) => (
            <motion.div
              key={fact.text}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-2 text-white/30 text-sm"
            >
              <fact.icon size={14} className="text-white/20" />
              <span>{fact.text}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* Terminal */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <motion.button
            onClick={() => {
              setTerminalOpen(!terminalOpen)
              setTimeout(() => inputRef.current?.focus(), 100)
            }}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="w-full p-4 glass border border-white/[0.06] rounded-2xl flex items-center justify-between hover:border-white/[0.1] transition-all duration-300 glow-hover"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center">
                <Terminal size={16} className="text-white/60" />
              </div>
              <div className="text-left">
                <p className="text-sm text-white/80">prince_terminal</p>
                <p className="text-xs text-white/40">v3.0 • Интерактивная консоль</p>
              </div>
            </div>
            <motion.div animate={{ rotate: terminalOpen ? 180 : 0 }} transition={{ duration: 0.3 }}>
              <ChevronUp size={18} className="text-white/40" />
            </motion.div>
          </motion.button>

          <AnimatePresence>
            {terminalOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="mt-3 glass border border-white/[0.06] rounded-2xl overflow-hidden">
                  <div className="flex items-center gap-3 px-4 py-3 bg-white/[0.02] border-b border-white/[0.06]">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-white/10" />
                      <div className="w-3 h-3 rounded-full bg-white/10" />
                      <div className="w-3 h-3 rounded-full bg-white/10" />
                    </div>
                    <span className="text-white/30 text-xs ml-2">bash — prince@portfolio</span>
                  </div>
                  <div
                    ref={terminalRef}
                    className="p-4 h-64 overflow-y-auto font-mono text-sm"
                    onClick={() => inputRef.current?.focus()}
                  >
                    {history.map((line, i) => (
                      <div
                        key={i}
                        className={`${
                          line.type === "input" ? "text-white/70" : "text-white/50"
                        } whitespace-pre-wrap mb-1`}
                      >
                        {line.type === "input" ? `$ ${line.text}` : line.text}
                      </div>
                    ))}
                    <div className="flex items-center">
                      <span className="text-white/60">$ </span>
                      <input
                        ref={inputRef}
                        type="text"
                        value={currentCommand}
                        onChange={(e) => setCurrentCommand(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && currentCommand.trim()) {
                            handleCommand(currentCommand)
                          } else {
                            handleKeyDown(e)
                          }
                        }}
                        className="flex-1 bg-transparent outline-none text-white/80 ml-1 caret-white/60"
                        placeholder="введите команду..."
                        autoComplete="off"
                        spellCheck={false}
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Contact cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {contacts.map((contact, index) => (
            <motion.div
              key={contact.type}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.02, y: -2 }}
              onClick={() => copyToClipboard(contact.username, contact.type)}
              className="group relative p-5 glass border border-white/[0.06] rounded-2xl cursor-pointer transition-all duration-300 hover:border-white/[0.12] glow-hover overflow-hidden"
            >
              {/* Background gradient */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${contact.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center group-hover:bg-white/[0.1] transition-colors">
                    <contact.icon size={20} className="text-white/70" />
                  </div>
                  <div>
                    <p className="text-xs text-white/40 uppercase tracking-wider mb-0.5">{contact.label}</p>
                    <p className="text-white/90 font-medium">{contact.username}</p>
                  </div>
                </div>
                <motion.div
                  animate={{ scale: copied === contact.type ? 1.2 : 1 }}
                  className="w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center"
                >
                  {copied === contact.type ? (
                    <Check size={16} className="text-green-400" />
                  ) : (
                    <Copy size={16} className="text-white/40 group-hover:text-white/60 transition-colors" />
                  )}
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center border-t border-white/[0.06] pt-8"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Sparkles size={14} className="text-white/20" />
            <p className="text-white/30 text-sm">
              Made with <span className="text-white/50">&lt;code /&gt;</span> and{" "}
              <span className="text-white/50">&lt;passion /&gt;</span>
            </p>
            <Sparkles size={14} className="text-white/20" />
          </div>

          <p className="text-white/20 text-xs mb-4">
            © 2026 prince • Code x Play • Novosibirsk
          </p>

          <motion.p
            animate={{ opacity: [0.1, 0.3, 0.1] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="text-white/10 text-xs font-mono"
          >
            hint: ↑↑↓↓←→←→BA
          </motion.p>
        </motion.div>
      </div>
    </footer>
  )
}

const Crown = ({ size = 24, className = "" }: { size?: number; className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m2 4 3 12h14l3-12-6 7-4-7-4 7-6-7zm3 16h14" />
  </svg>
)
