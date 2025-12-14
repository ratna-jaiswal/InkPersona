import { AuthForm } from "@/components/auth-form"
import { AuthInkDrops } from "@/components/auth-ink-drops"
import { AuthIllustration } from "@/components/auth-illustration"
import Link from "next/link"

export default function AuthPage() {
  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-[#f8f5ff] via-[#fdf2f8] to-[#f0f9ff]">
      <AuthInkDrops />

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header with logo */}
        <header className="pt-8 pb-4 text-center">
          <Link href="/" className="inline-block">
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground tracking-tight">
              Ink<span className="text-primary">Persona</span>
            </h1>
          </Link>
          <p className="mt-2 text-muted-foreground font-serif italic text-lg">Ink your imagination.</p>
        </header>

        {/* Main content */}
        <main className="flex-1 flex items-center justify-center px-4 pb-12">
          <div className="w-full max-w-5xl flex flex-col lg:flex-row items-center gap-8 lg:gap-16">
            {/* Form card */}
            <div className="w-full max-w-md">
              <AuthForm />
            </div>

            {/* Side illustration - hidden on mobile */}
            <div className="hidden lg:block flex-1 max-w-sm">
              <AuthIllustration />
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="py-6">
          <div className="h-px w-32 mx-auto bg-gradient-to-r from-transparent via-rose/40 to-transparent mb-4" />
          <div className="flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              Home
            </Link>
            <span className="text-border">|</span>
            <Link href="/privacy" className="hover:text-primary transition-colors">
              Privacy
            </Link>
            <span className="text-border">|</span>
            <Link href="/terms" className="hover:text-primary transition-colors">
              Terms
            </Link>
          </div>
        </footer>
      </div>
    </div>
  )
}
