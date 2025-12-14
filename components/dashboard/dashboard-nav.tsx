"use client"

import Link from "next/link"
import { Home, BookOpen, Users, Globe, Search, Bell, User, FileText, Settings, LogOut } from "lucide-react"
import { useState, useRef, useEffect } from "react"

const navItems = [
  { name: "Home", href: "/dashboard", icon: Home },
  { name: "Stories", href: "/dashboard/stories", icon: BookOpen },
  { name: "Characters", href: "/dashboard/characters", icon: Users },
  { name: "Universes", href: "/dashboard/universes", icon: Globe },
]

const profileMenuItems = [
  { name: "View Profile", href: "/dashboard/profile", icon: User },
  { name: "Drafts", href: "/dashboard/drafts", icon: FileText },
  { name: "Settings", href: "/dashboard/settings", icon: Settings },
]

export function DashboardNav() {
  const [activeItem, setActiveItem] = useState("Home")
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [hasNotifications] = useState(true)
  const profileRef = useRef<HTMLDivElement>(null)

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setIsProfileOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-lavender/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/dashboard" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#a78bda] to-[#f4a5b8] flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <span className="text-white font-serif font-bold text-base">I</span>
            </div>
            <span className="font-serif text-xl font-semibold bg-gradient-to-r from-[#6b5b8c] to-[#a78bda] bg-clip-text text-transparent">
              InkPersona
            </span>
          </Link>

          {/* Center Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = activeItem === item.name
              return (
                <button
                  key={item.name}
                  onClick={() => setActiveItem(item.name)}
                  className={`relative flex items-center gap-2 px-5 py-2 text-sm font-medium transition-all duration-300 ${
                    isActive ? "text-[#6b5b8c]" : "text-[#8b7fa3] hover:text-[#6b5b8c]"
                  }`}
                >
                  <Icon className="w-4 h-4 stroke-[1.5]" />
                  {item.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-gradient-to-r from-[#a78bda] to-[#f4a5b8]" />
                  )}
                </button>
              )
            })}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-2 px-4 py-2 bg-[#f5f0fa]/60 rounded-full border border-lavender/20 focus-within:border-[#a78bda]/40 transition-colors">
              <Search className="w-4 h-4 text-[#a78bda] stroke-[1.5]" />
              <input
                type="text"
                placeholder="Search stories, characters, universes…"
                className="bg-transparent text-sm text-[#6b5b8c] placeholder:text-[#b5aac4] outline-none w-52"
              />
            </div>

            <button className="relative p-2 rounded-full hover:bg-[#f5f0fa] transition-colors">
              <Bell className="w-5 h-5 text-[#8b7fa3] stroke-[1.5]" />
              {hasNotifications && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-gradient-to-r from-[#f4a5b8] to-[#e88fa3] shadow-sm" />
              )}
            </button>

            <div ref={profileRef} className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="w-10 h-10 rounded-full bg-gradient-to-br from-[#d4c4e8] to-[#f4c9d4] flex items-center justify-center hover:shadow-lg transition-all duration-300 ring-2 ring-white shadow-md"
              >
                <User className="w-5 h-5 text-white stroke-[1.5]" />
              </button>

              {/* Dropdown Menu */}
              {isProfileOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 py-2 bg-white/90 backdrop-blur-xl rounded-2xl shadow-xl border border-lavender/20 overflow-hidden">
                  {profileMenuItems.map((item) => {
                    const Icon = item.icon
                    return (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#6b5b8c] hover:bg-[#f5f0fa] transition-colors"
                        onClick={() => setIsProfileOpen(false)}
                      >
                        <Icon className="w-4 h-4 stroke-[1.5] text-[#a78bda]" />
                        {item.name}
                      </Link>
                    )
                  })}
                  <div className="my-1 border-t border-lavender/20" />
                  <button
                    className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#e88fa3] hover:bg-[#fdf0f3] transition-colors w-full"
                    onClick={() => {
                      setIsProfileOpen(false)
                      window.location.href = "/"
                    }}
                  >
                    <LogOut className="w-4 h-4 stroke-[1.5]" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
