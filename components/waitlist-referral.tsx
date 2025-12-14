"use client"

import { useState } from "react"
import { Copy, Check, Gift } from "lucide-react"
import { Button } from "@/components/ui/button"

export function WaitlistReferral() {
  const [copied, setCopied] = useState(false)
  const referralCode = "INKPERSONA-DREAM-7X9K"

  const handleCopy = () => {
    navigator.clipboard.writeText(referralCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section className="py-16 px-6">
      <div className="max-w-2xl mx-auto">
        <div className="glass-strong rounded-3xl p-8 md:p-10 text-center relative overflow-hidden">
          {/* Decorative gradient */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-lavender/30 to-rose/20 rounded-full blur-2xl" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-baby-blue/30 to-primary/20 rounded-full blur-2xl" />

          <div className="relative">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-lavender flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/30">
              <Gift className="w-7 h-7 text-white" />
            </div>

            <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-3">Invite Friends to Move Up</h2>

            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Share your referral code and skip ahead in the queue for every friend who joins
            </p>

            {/* Referral code box */}
            <div className="bg-muted/50 rounded-xl p-4 flex items-center justify-between gap-4 max-w-sm mx-auto border border-border/50">
              <code className="font-mono text-sm md:text-base text-foreground tracking-wide">{referralCode}</code>

              <Button variant="ghost" size="icon" onClick={handleCopy} className="shrink-0 hover:bg-primary/10">
                {copied ? (
                  <Check className="w-4 h-4 text-green-500" />
                ) : (
                  <Copy className="w-4 h-4 text-muted-foreground" />
                )}
              </Button>
            </div>

            {copied && <p className="text-sm text-primary mt-3 animate-pulse">Copied to clipboard!</p>}
          </div>
        </div>
      </div>
    </section>
  )
}
