"use client"

import { MoreHorizontal, Eye, AlertTriangle, CheckCircle, Clock, ArrowUpRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"

export interface Claim {
  id: string
  claimant: string
  type: string
  amount: number
  date: string
  riskScore: number
  status: "pending" | "approved" | "investigating" | "rejected"
}

const statusConfig = {
  pending: { label: "Pending", icon: Clock, className: "bg-warning/15 text-warning border-warning/20" },
  approved: { label: "Approved", icon: CheckCircle, className: "bg-success/15 text-success border-success/20" },
  investigating: { label: "Investigating", icon: AlertTriangle, className: "bg-destructive/15 text-destructive border-destructive/20" },
  rejected: { label: "Rejected", icon: AlertTriangle, className: "bg-muted text-muted-foreground border-border" },
}

const getRiskColor = (score: number) => {
  if (score >= 80) return "text-destructive bg-destructive/15"
  if (score >= 50) return "text-warning bg-warning/15"
  return "text-success bg-success/15"
}

const getRiskBarColor = (score: number) => {
  if (score >= 80) return "from-destructive to-orange-500"
  if (score >= 50) return "from-warning to-amber-400"
  return "from-success to-emerald-400"
}

const getRiskLabel = (score: number) => {
  if (score >= 80) return "High"
  if (score >= 50) return "Medium"
  return "Low"
}

interface ClaimsTableProps {
  claims: Claim[]
  onViewClaim?: (claim: Claim) => void
}

export function ClaimsTable({ claims, onViewClaim }: ClaimsTableProps) {
  return (
    <div className="group/table relative">
      {/* Hover Glow */}
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 opacity-0 blur-xl transition-opacity duration-500 group-hover/table:opacity-60" />
      
      <div className="relative glass rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border/50 bg-muted/30">
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-4">
                  Claim ID
                </th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-4">
                  Claimant
                </th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-4">
                  Type
                </th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-4">
                  Amount
                </th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-4">
                  Risk Score
                </th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-4">
                  Status
                </th>
                <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-4">
                  Date
                </th>
                <th className="text-right text-xs font-semibold text-muted-foreground uppercase tracking-wider px-6 py-4">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {claims.map((claim) => {
                const StatusConfig = statusConfig[claim.status]
                return (
                  <tr 
                    key={claim.id} 
                    className="group/row hover:bg-muted/30 transition-all duration-300"
                  >
                    <td className="px-6 py-5">
                      <span className="font-mono text-sm font-semibold text-primary">{claim.id}</span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="h-9 w-9 rounded-xl gradient-primary flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-primary/20">
                          {claim.claimant.split(' ').map(n => n[0]).join('')}
                        </div>
                        <span className="font-semibold">{claim.claimant}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-muted-foreground font-medium">{claim.type}</span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="font-bold text-lg">
                        ${claim.amount.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-16 h-2 rounded-full bg-muted/50 overflow-hidden">
                          <div 
                            className={cn("h-full rounded-full bg-gradient-to-r transition-all duration-500", getRiskBarColor(claim.riskScore))}
                            style={{ width: `${claim.riskScore}%` }}
                          />
                        </div>
                        <span className={cn(
                          "text-xs font-bold px-2.5 py-1 rounded-full",
                          getRiskColor(claim.riskScore)
                        )}>
                          {claim.riskScore}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={cn(
                        "inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full border",
                        StatusConfig.className
                      )}>
                        <StatusConfig.icon className="h-3.5 w-3.5" />
                        {StatusConfig.label}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-sm text-muted-foreground font-medium">{claim.date}</span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="h-8 rounded-lg opacity-0 group-hover/row:opacity-100 transition-all duration-300 text-primary hover:text-primary hover:bg-primary/10"
                          onClick={() => onViewClaim?.(claim)}
                        >
                          View
                          <ArrowUpRight className="h-3.5 w-3.5 ml-1" />
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="rounded-xl">
                            <DropdownMenuItem onClick={() => onViewClaim?.(claim)} className="rounded-lg">
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem className="rounded-lg">Assign Investigator</DropdownMenuItem>
                            <DropdownMenuItem className="rounded-lg">Export Report</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
