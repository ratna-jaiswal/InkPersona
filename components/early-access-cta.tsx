import { Button } from "@/components/ui/button"
import { LogIn, Eye } from "lucide-react"
import Link from "next/link"

export function EarlyAccessCta() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-xl mx-auto">
        {/* Glassmorphism login card */}
        <div className="relative">
          {/* Background glow */}
          <div className="absolute -inset-4 bg-gradient-to-r from-violet-300/20 via-amber-300/20 to-violet-300/20 rounded-3xl blur-2xl" />

          <div className="relative glass rounded-2xl p-10 text-center">
            <h2 className="font-serif text-3xl text-foreground mb-4">Your Journey Starts Here</h2>

            <p className="text-muted-foreground mb-8">Step into a universe where every story matters.</p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                asChild
                className="w-full sm:w-auto bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-600 text-white shadow-lg shadow-amber-400/25 border-0"
              >
                <Link href="/login">
                  <LogIn className="w-4 h-4 mr-2" />
                  Login to Continue
                </Link>
              </Button>

              <Button
                asChild
                variant="outline"
                className="w-full sm:w-auto border-violet-300/50 hover:bg-violet-50 hover:border-violet-400/50 bg-transparent"
              >
                <Link href="/preview">
                  <Eye className="w-4 h-4 mr-2" />
                  View Preview Experience
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
