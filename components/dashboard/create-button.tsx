"use client"

import { Pencil } from "lucide-react"
import { useState } from "react"

export function CreateButton() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <button
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="fixed bottom-8 right-8 z-50 group"
    >
      <div className="relative">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />

        {/* Button */}
        <div className="relative flex items-center gap-2 px-6 py-4 bg-gradient-to-r from-primary to-accent rounded-full text-white font-medium shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
          <Pencil className="w-5 h-5" />
          <span
            className={`overflow-hidden transition-all duration-300 ${isHovered ? "max-w-32 opacity-100" : "max-w-0 opacity-0"}`}
          >
            Create New Story
          </span>
        </div>
      </div>
    </button>
  )
}
