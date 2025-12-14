import { EarlyAccessHero } from "@/components/early-access-hero"
import { EarlyCreatorBadge } from "@/components/early-creator-badge"
import { EarlyAccessCta } from "@/components/early-access-cta"
import { EarlyAccessTeasers } from "@/components/early-access-teasers"
import { EarlyAccessInkDrops } from "@/components/early-access-ink-drops"
import Link from "next/link"

export default function EarlyAccessPage() {
  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Gold-lavender gradient background */}
      <div className="fixed inset-0 bg-gradient-to-br from-[#faf8fc] via-[#f5f0ff] to-[#fef9f3]" />

      {/* Subtle gold radial glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-radial from-amber-200/20 via-violet-200/10 to-transparent rounded-full blur-3xl" />

      <EarlyAccessInkDrops />

      <div className="relative z-10">
        <EarlyAccessHero />
        <EarlyCreatorBadge />
        <EarlyAccessCta />
        <EarlyAccessTeasers />

        {/* Footer */}
        <footer className="py-12 px-6">
          <div className="max-w-4xl mx-auto">
            <div className="h-px bg-gradient-to-r from-transparent via-amber-400/50 to-transparent mb-8" />
            <div className="text-center">
              <Link href="/support" className="text-sm text-muted-foreground hover:text-amber-600 transition-colors">
                Contact Support
              </Link>
            </div>
          </div>
        </footer>
      </div>
    </main>
  )
}
