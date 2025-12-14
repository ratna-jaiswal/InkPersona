"use client"

import { useState, useEffect } from "react"

const subtitles = ["Your characters are waiting", "Continue your universe", "What world will you explore today?"]

const dailyQuotes = [
  "Every story begins with a single word.",
  "Your imagination is your only limit.",
  "Today's daydream is tomorrow's masterpiece.",
  "Let your characters guide the way.",
  "The best stories come from the heart.",
]

export function DashboardHero() {
  const [subtitleIndex, setSubtitleIndex] = useState(0)
  const [fadeIn, setFadeIn] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setFadeIn(false)
      setTimeout(() => {
        setSubtitleIndex((prev) => (prev + 1) % subtitles.length)
        setFadeIn(true)
      }, 300)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  const dailyQuote = dailyQuotes[Math.floor(Math.random() * dailyQuotes.length)]

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="glass rounded-2xl p-8 relative overflow-hidden animate-fade-in">
        {/* Background decoration - soft pastel gradient */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-lavender/30 to-baby-blue/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-baby-blue/20 to-rose/20 rounded-full blur-2xl" />

        <div className="absolute top-6 right-20 w-3 h-3 rounded-full bg-lavender/40 animate-float" />
        <div className="absolute top-16 right-32 w-2 h-2 rounded-full bg-rose/30 animate-float-slow" />
        <div
          className="absolute bottom-10 right-16 w-4 h-4 rounded-full bg-baby-blue/30 animate-float"
          style={{ animationDelay: "1s" }}
        />

        <div className="relative z-10 flex items-center justify-between">
          <div className="flex-1">
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-3">
              Welcome back, Dreamer <span className="inline-block animate-pulse">✨</span>
            </h1>

            <p
              className={`text-muted-foreground text-lg mb-4 transition-opacity duration-300 ${
                fadeIn ? "opacity-100" : "opacity-0"
              }`}
            >
              {subtitles[subtitleIndex]}
            </p>

            <p className="text-sm text-muted-foreground/70 italic mb-4">"{dailyQuote}"</p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-rose/20 to-lavender/20 border border-rose/20">
              <svg className="w-4 h-4 text-rose" fill="currentColor" viewBox="0 0 20 20">
                <path d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" />
              </svg>
              <span className="text-sm font-medium text-foreground/80">3-day writing streak</span>
            </div>
          </div>

          <div className="hidden md:block ml-8">
            <div className="relative w-32 h-32">
              {/* Abstract quill/pen illustration */}
              <svg viewBox="0 0 100 100" className="w-full h-full text-lavender/60">
                <defs>
                  <linearGradient id="quillGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#E8E0F0" />
                    <stop offset="50%" stopColor="#D4E5F7" />
                    <stop offset="100%" stopColor="#F5D0D0" />
                  </linearGradient>
                </defs>
                {/* Feather quill */}
                <path
                  d="M75 15 C60 25, 45 40, 25 85 C25 85, 30 80, 35 82 C40 70, 50 50, 70 30 C75 35, 72 45, 65 55 C80 40, 85 25, 75 15Z"
                  fill="url(#quillGradient)"
                  opacity="0.8"
                />
                {/* Ink drop */}
                <circle cx="25" cy="88" r="4" fill="#E8E0F0" opacity="0.6" />
                <circle cx="30" cy="92" r="2" fill="#D4E5F7" opacity="0.5" />
              </svg>
              {/* Floating sparkles */}
              <div className="absolute top-2 right-4 w-2 h-2 bg-rose/40 rounded-full animate-pulse" />
              <div
                className="absolute bottom-8 left-2 w-1.5 h-1.5 bg-baby-blue/50 rounded-full animate-pulse"
                style={{ animationDelay: "0.5s" }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
