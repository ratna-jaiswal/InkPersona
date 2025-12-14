"use client"

import { useState, useEffect } from "react"

export function WaitlistHero() {
  const [position] = useState(247)
  const [total] = useState(1832)
  const progress = ((total - position) / total) * 100

  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  return (
    <section className="relative pt-24 pb-16 px-6">
      <div className="max-w-3xl mx-auto text-center">
        {/* Sparkle decoration */}
        <div className="flex justify-center mb-6">
          <span className="text-3xl animate-pulse">✨</span>
        </div>

        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground mb-4 text-balance">
          You're on the Waitlist
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto mb-12">
          We're preparing your creative universe. You're in line — and getting closer.
        </p>

        {/* Queue position card */}
        <div className="glass-strong rounded-2xl p-8 max-w-md mx-auto shadow-lg shadow-primary/5">
          <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Your Position in Queue</p>

          <div className="flex items-baseline justify-center gap-2 mb-6">
            <span className="font-serif text-5xl md:text-6xl text-primary">
              #{mounted ? position.toLocaleString() : "---"}
            </span>
            <span className="text-muted-foreground">of {mounted ? total.toLocaleString() : "---"}</span>
          </div>

          {/* Progress bar */}
          <div className="relative">
            <div className="h-3 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary via-lavender to-rose rounded-full transition-all duration-1000 ease-out"
                style={{ width: mounted ? `${progress}%` : "0%" }}
              />
            </div>
            <div className="flex justify-between mt-2 text-xs text-muted-foreground">
              <span>Start</span>
              <span>Almost there</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
