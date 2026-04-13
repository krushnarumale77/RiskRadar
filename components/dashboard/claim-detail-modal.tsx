"use client"

import { X, FileText, User, Calendar, DollarSign, AlertTriangle, CheckCircle, Clock, Brain } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { Claim } from "./claims-table"

interface ClaimDetailModalProps {
  claim: Claim | null
  isOpen: boolean
  onClose: () => void
}

const statusConfig = {
  pending: { label: "Pending Review", icon: Clock, className: "bg-warning/10 text-warning border-warning/30" },
  approved: { label: "Approved", icon: CheckCircle, className: "bg-success/10 text-success border-success/30" },
  investigating: { label: "Under Investigation", icon: AlertTriangle, className: "bg-destructive/10 text-destructive border-destructive/30" },
  rejected: { label: "Rejected", icon: AlertTriangle, className: "bg-muted text-muted-foreground border-muted" },
}

const aiInsights = [
  { label: "Document Authenticity", score: 94, status: "pass" },
  { label: "Behavioral Pattern", score: 78, status: "warning" },
  { label: "Network Analysis", score: 45, status: "fail" },
  { label: "Historical Match", score: 88, status: "pass" },
]

export function ClaimDetailModal({ claim, isOpen, onClose }: ClaimDetailModalProps) {
  if (!isOpen || !claim) return null

  const StatusConfig = statusConfig[claim.status]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto mx-4 glass rounded-2xl border border-border shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card/95 backdrop-blur-sm px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold">Claim Details</h2>
            <p className="text-sm text-muted-foreground font-mono">{claim.id}</p>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          {/* Status Banner */}
          <div className={cn(
            "flex items-center gap-3 rounded-lg border p-4",
            StatusConfig.className
          )}>
            <StatusConfig.icon className="h-5 w-5" />
            <div>
              <p className="font-medium">{StatusConfig.label}</p>
              <p className="text-sm opacity-80">Last updated: Apr 12, 2026 at 2:34 PM</p>
            </div>
          </div>

          {/* Claim Info Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-lg border border-border p-4">
              <User className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Claimant</p>
                <p className="font-medium">{claim.claimant}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-lg border border-border p-4">
              <FileText className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Claim Type</p>
                <p className="font-medium">{claim.type}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-lg border border-border p-4">
              <DollarSign className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Claim Amount</p>
                <p className="font-medium">${claim.amount.toLocaleString()}</p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-lg border border-border p-4">
              <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
              <div>
                <p className="text-sm text-muted-foreground">Date Filed</p>
                <p className="font-medium">{claim.date}</p>
              </div>
            </div>
          </div>

          {/* Risk Score */}
          <div className="rounded-lg border border-border p-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-muted-foreground" />
                <span className="font-medium">Overall Risk Score</span>
              </div>
              <span className={cn(
                "text-2xl font-bold",
                claim.riskScore >= 80 ? "text-destructive" :
                claim.riskScore >= 50 ? "text-warning" : "text-success"
              )}>
                {claim.riskScore}/100
              </span>
            </div>
            <div className="h-3 rounded-full bg-muted overflow-hidden">
              <div 
                className={cn(
                  "h-full rounded-full transition-all",
                  claim.riskScore >= 80 ? "bg-destructive" :
                  claim.riskScore >= 50 ? "bg-warning" : "bg-success"
                )}
                style={{ width: `${claim.riskScore}%` }}
              />
            </div>
          </div>

          {/* AI Insights */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Brain className="h-5 w-5 text-primary" />
              <h3 className="font-semibold">AI Analysis Breakdown</h3>
            </div>
            <div className="space-y-3">
              {aiInsights.map((insight) => (
                <div key={insight.label} className="flex items-center justify-between">
                  <span className="text-sm">{insight.label}</span>
                  <div className="flex items-center gap-3">
                    <div className="w-24 h-2 rounded-full bg-muted overflow-hidden">
                      <div 
                        className={cn(
                          "h-full rounded-full",
                          insight.status === "pass" ? "bg-success" :
                          insight.status === "warning" ? "bg-warning" : "bg-destructive"
                        )}
                        style={{ width: `${insight.score}%` }}
                      />
                    </div>
                    <span className={cn(
                      "text-sm font-medium w-12 text-right",
                      insight.status === "pass" ? "text-success" :
                      insight.status === "warning" ? "text-warning" : "text-destructive"
                    )}>
                      {insight.score}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Suspicious Indicators */}
          {claim.riskScore >= 50 && (
            <div className="rounded-lg border border-warning/30 bg-warning/5 p-4">
              <h4 className="font-medium text-warning mb-2">Suspicious Indicators Detected</h4>
              <ul className="space-y-2 text-sm">
                <li className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-warning mt-1.5 flex-shrink-0" />
                  <span>Claim amount significantly higher than policy average</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-warning mt-1.5 flex-shrink-0" />
                  <span>Multiple claims filed within 90-day period</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-warning mt-1.5 flex-shrink-0" />
                  <span>Connection to previously flagged entity detected</span>
                </li>
              </ul>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4 border-t border-border">
            <Button className="flex-1 gradient-primary text-white border-0">
              Approve Claim
            </Button>
            <Button variant="outline" className="flex-1">
              Request More Info
            </Button>
            <Button variant="destructive" className="flex-1">
              Flag for Investigation
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
