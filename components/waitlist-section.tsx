"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { useRouter } from "next/navigation"

export function WaitlistSection() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
      setTimeout(() => {
        router.push("/waitlist")
      }, 1500)
    }
  }

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-lavender/40 via-baby-blue/30 to-rose/40" />

      {/* Glow effect */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-3xl" />

      <div className="relative max-w-2xl mx-auto text-center">
        <span className="text-sm uppercase tracking-widest text-primary mb-4 block">Waitlist</span>
        <h2 className="font-serif text-4xl md:text-5xl text-foreground mb-6 text-balance">
          Be the first to write in your world
        </h2>
        <p className="text-muted-foreground text-lg leading-relaxed mb-10">
          Join the waitlist and be among the first to experience InkPersona when we launch. Early members get exclusive
          access and special features.
        </p>

        {submitted ? (
          <div className="glass-strong rounded-3xl p-8 max-w-md mx-auto">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-primary"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h3 className="font-serif text-xl text-foreground mb-2">{"You're on the list!"}</h3>
            <p className="text-muted-foreground">{"Redirecting to your waitlist status..."}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 h-14 rounded-full px-6 bg-background/80 border-border/50 focus:border-primary"
              required
            />
            <Button
              type="submit"
              size="lg"
              className="h-14 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30"
            >
              Join Waitlist
            </Button>
          </form>
        )}

        <p className="mt-6 text-sm text-muted-foreground">
          Already signed up?{" "}
          <Link href="/waitlist" className="text-primary hover:underline">
            Check your waitlist status
          </Link>
        </p>
      </div>
    </section>
  )
}
