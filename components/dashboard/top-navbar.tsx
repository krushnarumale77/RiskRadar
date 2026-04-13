"use client"

import { useState } from "react"
import { 
  Bell, 
  Search, 
  ChevronDown,
  AlertTriangle,
  CheckCircle,
  Info,
  Command,
  Sparkles
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

const notifications = [
  {
    id: 1,
    type: "alert",
    title: "High-risk claim detected",
    description: "Claim #CLM-2024-4521 flagged for review",
    time: "5 min ago",
    unread: true,
  },
  {
    id: 2,
    type: "success",
    title: "Analysis complete",
    description: "Batch processing of 150 claims finished",
    time: "1 hour ago",
    unread: true,
  },
  {
    id: 3,
    type: "info",
    title: "System update",
    description: "New AI model deployed successfully",
    time: "3 hours ago",
    unread: false,
  },
]

const NotificationIcon = ({ type }: { type: string }) => {
  switch (type) {
    case "alert":
      return <AlertTriangle className="h-4 w-4 text-destructive" />
    case "success":
      return <CheckCircle className="h-4 w-4 text-success" />
    default:
      return <Info className="h-4 w-4 text-primary" />
  }
}

interface TopNavbarProps {
  collapsed: boolean
}

export function TopNavbar({ collapsed }: TopNavbarProps) {
  const unreadCount = notifications.filter(n => n.unread).length

  return (
    <header 
      className={cn(
        "fixed top-0 right-0 z-30 h-[72px] border-b border-border/50 bg-background/80 backdrop-blur-2xl transition-all duration-500",
        collapsed ? "left-[72px]" : "left-72"
      )}
    >
      <div className="flex h-full items-center justify-between px-6 lg:px-8">
        {/* Search */}
        <div className="flex items-center gap-4">
          <button className="group flex items-center gap-3 rounded-xl bg-muted/50 hover:bg-muted/80 border border-border/50 px-4 py-2.5 transition-all duration-300 hover:border-primary/30">
            <Search className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-foreground" />
            <span className="text-sm text-muted-foreground hidden sm:block">Search claims, documents...</span>
            <div className="hidden lg:flex items-center gap-1 rounded-md bg-background/80 px-2 py-1 text-xs text-muted-foreground">
              <Command className="h-3 w-3" />
              <span>K</span>
            </div>
          </button>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          {/* AI Status Indicator */}
          <div className="hidden md:flex items-center gap-2 rounded-xl bg-success/10 px-3 py-2 text-xs font-medium text-success">
            <Sparkles className="h-3.5 w-3.5" />
            <span>AI Active</span>
            <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
          </div>

          {/* Theme Toggle */}
          <ThemeToggle />

          {/* Notifications */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="relative h-10 w-10 rounded-xl hover:bg-muted/80">
                <Bell className="h-5 w-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-white animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-80 rounded-xl p-2">
              <DropdownMenuLabel className="flex items-center justify-between px-2 py-1.5">
                <span className="font-semibold">Notifications</span>
                <Button variant="ghost" size="sm" className="h-auto p-0 text-xs text-primary hover:bg-transparent font-medium">
                  Mark all read
                </Button>
              </DropdownMenuLabel>
              <DropdownMenuSeparator className="my-2" />
              {notifications.map((notification) => (
                <DropdownMenuItem 
                  key={notification.id}
                  className="flex gap-3 p-3 cursor-pointer rounded-lg transition-colors"
                >
                  <div className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-xl flex-shrink-0",
                    notification.type === 'alert' && "bg-destructive/10",
                    notification.type === 'success' && "bg-success/10",
                    notification.type === 'info' && "bg-primary/10"
                  )}>
                    <NotificationIcon type={notification.type} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className={cn("text-sm font-semibold truncate", notification.unread && "text-foreground")}>
                        {notification.title}
                      </p>
                      {notification.unread && (
                        <div className="h-2 w-2 rounded-full bg-primary flex-shrink-0 animate-pulse" />
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground truncate mt-0.5">
                      {notification.description}
                    </p>
                    <p className="text-[10px] text-muted-foreground/70 mt-1 font-medium">
                      {notification.time}
                    </p>
                  </div>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator className="my-2" />
              <DropdownMenuItem className="justify-center text-primary font-medium rounded-lg">
                View all notifications
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="gap-3 pl-2 pr-3 h-11 rounded-xl hover:bg-muted/80">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl gradient-primary text-white text-sm font-bold shadow-lg shadow-primary/20">
                  JD
                </div>
                <div className="hidden lg:block text-left">
                  <p className="text-sm font-semibold">John Doe</p>
                  <p className="text-[10px] text-muted-foreground font-medium">Administrator</p>
                </div>
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 rounded-xl p-2">
              <DropdownMenuLabel className="font-semibold">My Account</DropdownMenuLabel>
              <DropdownMenuSeparator className="my-2" />
              <DropdownMenuItem className="rounded-lg">Profile</DropdownMenuItem>
              <DropdownMenuItem className="rounded-lg">Settings</DropdownMenuItem>
              <DropdownMenuItem className="rounded-lg">Billing</DropdownMenuItem>
              <DropdownMenuSeparator className="my-2" />
              <DropdownMenuItem className="text-destructive rounded-lg font-medium">
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
