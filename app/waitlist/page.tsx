import { WaitlistHero } from "@/components/waitlist-hero"
import { WaitlistFeatures } from "@/components/waitlist-features"
import { WaitlistReferral } from "@/components/waitlist-referral"
import { WaitlistSneakPeek } from "@/components/waitlist-sneak-peek"
import { WaitlistInkDrops } from "@/components/waitlist-ink-drops"
import Link from "next/link"

export default function WaitlistPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Background gradient */}
      <div className="fixed inset-0 bg-gradient-to-br from-lavender/30 via-background to-rose/20" />

      {/* Cloud-like shapes */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-64 h-64 bg-lavender/20 rounded-full blur-3xl" />
        <div className="absolute top-40 right-20 w-80 h-80 bg-rose/15 rounded-full blur-3xl" />
        <div className="absolute bottom-40 left-1/4 w-72 h-72 bg-baby-blue/20 rounded-full blur-3xl" />
      </div>

      {/* Floating elements */}
      <WaitlistInkDrops />

      {/* Content */}
      <div className="relative z-10">
        <WaitlistHero />
        <WaitlistFeatures />
        <WaitlistReferral />
        <WaitlistSneakPeek />

        {/* Footer */}
        <footer className="py-12 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-border to-transparent mb-8" />
            <Link href="/" className="font-serif text-muted-foreground hover:text-primary transition-colors">
              Back to Home
            </Link>
          </div>
        </footer>
      </div>
    </main>
  )
}
