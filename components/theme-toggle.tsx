"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <Button variant="ghost" size="icon" className="relative h-10 w-10 rounded-xl">
        <span className="sr-only">Toggle theme</span>
      </Button>
    )
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn(
        "relative h-10 w-10 rounded-xl overflow-hidden transition-all duration-500",
        "hover:bg-muted/80 group"
      )}
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      {/* Sun Icon */}
      <Sun className={cn(
        "h-5 w-5 transition-all duration-500 absolute",
        theme === "dark" 
          ? "rotate-90 scale-0 opacity-0" 
          : "rotate-0 scale-100 opacity-100 text-amber-500"
      )} />
      
      {/* Moon Icon */}
      <Moon className={cn(
        "h-5 w-5 transition-all duration-500 absolute",
        theme === "dark" 
          ? "rotate-0 scale-100 opacity-100 text-blue-400" 
          : "rotate-90 scale-0 opacity-0"
      )} />
      
      {/* Background Glow */}
      <div className={cn(
        "absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10",
        theme === "dark" 
          ? "bg-blue-500/10" 
          : "bg-amber-500/10"
      )} />
      
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
