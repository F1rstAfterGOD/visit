"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Terminal, Folder, ExternalLink, ArrowUpRight } from "lucide-react"

const skills = [
  { name: "TypeScript", level: 90 },
  { name: "React / Next.js", level: 95 },
  { name: "Node.js", level: 85 },
  { name: "Python", level: 80 },
  { name: "SQL / Databases", level: 75 },
  { name: "UI/UX Design", level: 70 },
]

const projects = [
  {
    name: "Weather Absolute",
    description: "Минималистичный виджет погоды с плавными анимациями",
    tags: ["React", "API", "UI/UX"],
    status: "live",
  },
  {
    name: "Wyvern",
    description: "Оптимизатор ПК для максимальной производительности",
    tags: ["Python", "System"],
    status: "dev",
  },
  {
    name: "Admin Panels",
    description: "Кастомные админ-панели с аналитикой",
    tags: ["Next.js", "Dashboard"],
    status: "live",
  },
  {
    name: "Telegram Bots",
    description: "Автоматизация и утилиты",
    tags: ["Python", "API"],
    status: "live",
  },
]

const codeLines = [
  { text: "// prince.config.ts", type: "comment" },
  { text: "", type: "empty" },
  { text: "const developer = {", type: "code" },
  { text: '  name: "Anton",', type: "string" },
  { text: '  alias: "prince",', type: "string" },
  { text: '  location: "Novosibirsk",', type: "string" },
  { text: "", type: "empty" },
  { text: "  stack: [", type: "code" },
  { text: '    "TypeScript",', type: "string" },
  { text: '    "React",', type: "string" },
  { text: '    "Next.js",', type: "string" },
  { text: '    "Node.js",', type: "string" },
  { text: "  ],", type: "code" },
  { text: "", type: "empty" },
  { text: '  status: "coding"', type: "string" },
  { text: "};", type: "code" },
]

export function DeveloperSection() {
  const [hoveredProject, setHoveredProject] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<"code" | "skills">("code")

  return (
    <div className="space-y-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex items-center gap-4"
      >
        <div className="w-12 h-12 rounded-2xl bg-white/[0.02] border border-white/[0.05] flex items-center justify-center">
          <Terminal size={20} className="text-white/50" />
        </div>
        <div>
          <h2 className="text-2xl font-semibold text-white/90">Developer</h2>
          <p className="text-white/30 text-sm">Создаю красивые веб-приложения</p>
        </div>
      </motion.div>

      {/* Tab switcher */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex gap-1 p-1 bg-white/[0.02] rounded-xl border border-white/[0.03] w-fit"
      >
        {[
          { id: "code" as const, label: "Код" },
          { id: "skills" as const, label: "Навыки" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2.5 rounded-lg text-sm transition-all duration-300 ${
              activeTab === tab.id
                ? "bg-white/[0.05] text-white"
                : "text-white/30 hover:text-white/50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </motion.div>

      {/* Content area */}
      <AnimatePresence mode="wait">
        {activeTab === "code" ? (
          <motion.div
            key="code"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="glass border border-white/[0.03] rounded-2xl overflow-hidden glow"
          >
            {/* Terminal header */}
            <div className="flex items-center gap-3 px-5 py-4 bg-white/[0.01] border-b border-white/[0.03]">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-white/[0.06]" />
                <div className="w-3 h-3 rounded-full bg-white/[0.06]" />
                <div className="w-3 h-3 rounded-full bg-white/[0.06]" />
              </div>
              <div className="flex items-center gap-2 text-white/20 text-xs ml-3">
                <Folder size={12} />
                <span>prince.config.ts</span>
              </div>
            </div>

            {/* Code content */}
            <div className="p-6 font-mono text-sm">
              {codeLines.map((line, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03 }}
                  className="flex leading-loose"
                >
                  <span className="w-8 text-white/15 select-none text-right pr-4 text-xs">{i + 1}</span>
                  <span
                    className={
                      line.type === "comment"
                        ? "text-white/20 italic"
                        : line.type === "string"
                        ? "text-white/50"
                        : "text-white/40"
                    }
                  >
                    {line.text}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="skills"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-5"
          >
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-white/50 group-hover:text-white/70 transition-colors">
                    {skill.name}
                  </span>
                  <span className="text-xs text-white/25 font-mono">{skill.level}%</span>
                </div>
                <div className="h-1 bg-white/[0.03] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: index * 0.1, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-white/10 to-white/20 relative"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Projects */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="space-y-4"
      >
        <div className="flex items-center gap-2 text-white/25 text-xs uppercase tracking-wider mb-6">
          <Folder size={12} />
          <span>Проекты</span>
        </div>

        <div className="grid gap-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              onMouseEnter={() => setHoveredProject(project.name)}
              onMouseLeave={() => setHoveredProject(null)}
              whileHover={{ y: -4, scale: 1.01 }}
              className="group relative p-5 glass border border-white/[0.03] rounded-2xl cursor-pointer transition-all duration-500 hover:border-white/[0.08] hover:bg-white/[0.02] glow-hover"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="font-medium text-white/80 group-hover:text-white transition-colors">
                      {project.name}
                    </h4>
                    <span
                      className={`text-[9px] px-2 py-0.5 rounded-full font-medium uppercase tracking-wider ${
                        project.status === "live"
                          ? "bg-white/[0.05] text-white/40"
                          : "bg-white/[0.03] text-white/25"
                      }`}
                    >
                      {project.status === "live" ? "Live" : "Dev"}
                    </span>
                  </div>
                  <p className="text-xs text-white/30 mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        whileHover={{ scale: 1.1, y: -2 }}
                        className="text-[10px] px-2.5 py-1 bg-white/[0.02] border border-white/[0.03] rounded-md text-white/40 hover:bg-white/[0.04] hover:border-white/[0.06] transition-all duration-200 cursor-default"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>

                <motion.div
                  animate={{
                    opacity: hoveredProject === project.name ? 1 : 0,
                    x: hoveredProject === project.name ? 0 : -5,
                  }}
                  className="flex-shrink-0 ml-4"
                >
                  <ArrowUpRight size={18} className="text-white/30" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="grid grid-cols-3 gap-3"
      >
        {[
          { label: "Проектов", value: "15+" },
          { label: "Лет опыта", value: "3+" },
          { label: "Строк кода", value: "100k+" },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -3 }}
            className="text-center p-5 glass border border-white/[0.03] rounded-2xl hover:border-white/[0.06] transition-all duration-300 cursor-default"
          >
            <p className="text-2xl font-semibold text-white/80 mb-1">{stat.value}</p>
            <p className="text-[10px] text-white/30 uppercase tracking-wider">{stat.label}</p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
