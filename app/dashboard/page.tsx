import { DashboardNav } from "@/components/dashboard/dashboard-nav"
import { DashboardHero } from "@/components/dashboard/dashboard-hero"
import { DashboardFeed } from "@/components/dashboard/dashboard-feed"
import { DashboardSidebar } from "@/components/dashboard/dashboard-sidebar"
import { CreateButton } from "@/components/dashboard/create-button"
import { DashboardInkDrops } from "@/components/dashboard/dashboard-ink-drops"

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#faf8fc] via-[#f0e6ff] to-[#e6f4ff] relative overflow-hidden">
      <DashboardInkDrops />
      <DashboardNav />

      <main className="relative z-10 pt-20 pb-24">
        <DashboardHero />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Main Feed */}
            <div className="flex-1">
              <DashboardFeed />
            </div>

            {/* Sidebar */}
            <div className="w-full lg:w-80 shrink-0">
              <DashboardSidebar />
            </div>
          </div>
        </div>
      </main>

      <CreateButton />
    </div>
  )
}
