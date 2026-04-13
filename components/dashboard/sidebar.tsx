"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { 
  Shield, 
  LayoutDashboard, 
  FileText, 
  Brain, 
  Network, 
  FileCheck, 
  Settings,
  ChevronLeft,
  ChevronRight,
  LogOut,
  HelpCircle,
  Sparkles
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

const mainNavItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/claims", label: "Claims", icon: FileText },
  { href: "/insights", label: "AI Insights", icon: Brain },
  { href: "/network", label: "Fraud Network", icon: Network },
  { href: "/documents", label: "Documents", icon: FileCheck },
]

const bottomNavItems = [
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "#", label: "Help Center", icon: HelpCircle },
]

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  const pathname = usePathname()

  return (
    <TooltipProvider delayDuration={0}>
      <aside
        className={cn(
          "fixed left-0 top-0 z-40 h-screen flex flex-col border-r border-sidebar-border/50 bg-sidebar/95 backdrop-blur-2xl transition-all duration-500 ease-out",
          collapsed ? "w-[72px]" : "w-72"
        )}
      >
        {/* Logo */}
        <div className={cn(
          "flex items-center border-b border-sidebar-border/50 transition-all duration-500",
          collapsed ? "h-[72px] justify-center px-0" : "h-[72px] px-6"
        )}>
          <Link href="/dashboard" className="flex items-center gap-3 group">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl gradient-primary glow-sm flex-shrink-0 transition-all duration-500 group-hover:glow group-hover:scale-105">
              <Shield className="h-5 w-5 text-white" />
              <div className="absolute inset-0 rounded-xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            {!collapsed && (
              <span className="text-lg font-bold text-sidebar-foreground tracking-tight">
                Risk<span className="gradient-text">Radar</span>
              </span>
            )}
          </Link>
        </div>

        {/* Main Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-3">
          <ul className="space-y-1.5">
            {mainNavItems.map((item) => {
              const isActive = pathname === item.href || 
                (item.href !== "/dashboard" && pathname.startsWith(item.href))
              
              const linkContent = (
                <Link
                  href={item.href}
                  className={cn(
                    "relative flex items-center gap-3.5 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300 group/link",
                    isActive 
                      ? "bg-sidebar-accent text-sidebar-primary" 
                      : "text-sidebar-foreground/60 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                  )}
                >
                  {/* Active Indicator */}
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1 rounded-r-full bg-sidebar-primary" />
                  )}
                  
                  <item.icon className={cn(
                    "h-5 w-5 flex-shrink-0 transition-all duration-300",
                    isActive ? "text-sidebar-primary" : "group-hover/link:text-sidebar-primary"
                  )} />
                  
                  {!collapsed && (
                    <>
                      <span className="flex-1">{item.label}</span>
                      {isActive && (
                        <div className="h-2 w-2 rounded-full bg-sidebar-primary animate-pulse" />
                      )}
                    </>
                  )}
                </Link>
              )

              if (collapsed) {
                return (
                  <li key={item.href}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        {linkContent}
                      </TooltipTrigger>
                      <TooltipContent side="right" sideOffset={10} className="font-medium rounded-lg">
                        {item.label}
                      </TooltipContent>
                    </Tooltip>
                  </li>
                )
              }

              return <li key={item.href}>{linkContent}</li>
            })}
          </ul>

          {/* AI Status Card */}
          {!collapsed && (
            <div className="mt-8 mx-1 p-4 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/20">
                  <Sparkles className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-sidebar-foreground">AI Status</div>
                  <div className="text-[10px] text-sidebar-foreground/60">All systems online</div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {['Doc AI', 'Behavior', 'Graph', 'Risk'].map((ai) => (
                  <div key={ai} className="flex items-center gap-1.5 text-[10px] text-sidebar-foreground/70">
                    <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
                    {ai}
                  </div>
                ))}
              </div>
            </div>
          )}
        </nav>

        {/* Bottom Navigation */}
        <div className="border-t border-sidebar-border/50 py-4 px-3">
          <ul className="space-y-1.5">
            {bottomNavItems.map((item) => {
              const isActive = pathname === item.href
              
              const linkContent = (
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3.5 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300",
                    isActive 
                      ? "bg-sidebar-accent text-sidebar-primary" 
                      : "text-sidebar-foreground/60 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                  )}
                >
                  <item.icon className="h-5 w-5 flex-shrink-0" />
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              )

              if (collapsed) {
                return (
                  <li key={item.href}>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        {linkContent}
                      </TooltipTrigger>
                      <TooltipContent side="right" sideOffset={10} className="font-medium rounded-lg">
                        {item.label}
                      </TooltipContent>
                    </Tooltip>
                  </li>
                )
              }

              return <li key={item.href}>{linkContent}</li>
            })}
          </ul>

          {/* User / Logout */}
          <div className="mt-4 pt-4 border-t border-sidebar-border/50">
            {collapsed ? (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="w-full h-11 rounded-xl text-sidebar-foreground/60 hover:text-destructive hover:bg-destructive/10 transition-all duration-300">
                    <LogOut className="h-5 w-5" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent side="right" sideOffset={10} className="font-medium rounded-lg">
                  Sign Out
                </TooltipContent>
              </Tooltip>
            ) : (
              <div className="flex items-center gap-3 p-3 rounded-xl bg-sidebar-accent/30">
                <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center text-white font-semibold text-sm">
                  JD
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold text-sidebar-foreground truncate">John Doe</div>
                  <div className="text-xs text-sidebar-foreground/60 truncate">john@company.com</div>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon"
                  className="h-8 w-8 rounded-lg text-sidebar-foreground/60 hover:text-destructive hover:bg-destructive/10 flex-shrink-0"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </div>

        {/* Toggle Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggle}
          className="absolute -right-3.5 top-[88px] h-7 w-7 rounded-full border border-sidebar-border bg-sidebar shadow-lg hover:bg-sidebar-accent hover:scale-110 transition-all duration-300"
        >
          {collapsed ? (
            <ChevronRight className="h-3.5 w-3.5" />
          ) : (
            <ChevronLeft className="h-3.5 w-3.5" />
          )}
        </Button>
      </aside>
    </TooltipProvider>
  )
}
