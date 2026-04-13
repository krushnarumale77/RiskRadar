"use client"

import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface KPICardProps {
  title: string
  value: string
  change: number
  changeLabel: string
  icon: LucideIcon
  iconColor?: string
  gradient?: string
}

export function KPICard({ 
  title, 
  value, 
  change, 
  changeLabel, 
  icon: Icon,
  iconColor = "text-primary",
  gradient
}: KPICardProps) {
  const isPositive = change >= 0

  return (
    <div className="group relative">
      {/* Hover Glow */}
      <div className={cn(
        "absolute -inset-px rounded-2xl opacity-0 blur-xl transition-all duration-500 group-hover:opacity-60",
        gradient || "bg-primary/20"
      )} />
      
      <div className="relative glass rounded-2xl p-6 transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-xl overflow-hidden">
        {/* Background Decoration */}
        <div className={cn(
          "absolute -top-12 -right-12 h-32 w-32 rounded-full blur-3xl opacity-20 transition-opacity duration-500 group-hover:opacity-40",
          gradient || "bg-primary"
        )} />
        
        <div className="relative flex items-start justify-between">
          <div className="space-y-1">
            <p className="text-sm font-medium text-muted-foreground tracking-wide">{title}</p>
            <p className="text-3xl lg:text-4xl font-bold tracking-tight">{value}</p>
          </div>
          <div className={cn(
            "flex h-14 w-14 items-center justify-center rounded-2xl transition-all duration-500 group-hover:scale-110",
            gradient ? `bg-gradient-to-br ${gradient}` : "bg-primary/10"
          )}>
            <Icon className={cn("h-7 w-7", gradient ? "text-white" : iconColor)} />
          </div>
        </div>
        
        <div className="relative mt-5 flex items-center gap-3">
          <div className={cn(
            "flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold",
            isPositive 
              ? "bg-success/15 text-success" 
              : "bg-destructive/15 text-destructive"
          )}>
            {isPositive ? (
              <TrendingUp className="h-3.5 w-3.5" />
            ) : (
              <TrendingDown className="h-3.5 w-3.5" />
            )}
            {Math.abs(change)}%
          </div>
          <span className="text-xs text-muted-foreground font-medium">{changeLabel}</span>
        </div>

        {/* Bottom Border Accent */}
        <div className={cn(
          "absolute bottom-0 left-0 right-0 h-1 opacity-0 transition-opacity duration-500 group-hover:opacity-100",
          gradient ? `bg-gradient-to-r ${gradient}` : "bg-primary"
        )} />
      </div>
    </div>
  )
}
