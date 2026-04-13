"use client"

import { FileText, AlertTriangle, TrendingUp, Users, ArrowRight, Sparkles } from "lucide-react"
import Link from "next/link"
import { KPICard } from "@/components/dashboard/kpi-card"
import { ClaimsTable, type Claim } from "@/components/dashboard/claims-table"
import { ClaimsAreaChart, ClaimsByTypeChart, RiskDistributionChart } from "@/components/dashboard/charts"
import { Button } from "@/components/ui/button"

const kpiData = [
  {
    title: "Total Claims",
    value: "2,847",
    change: 12.5,
    changeLabel: "vs last month",
    icon: FileText,
    iconColor: "text-primary",
    gradient: "from-blue-500 to-cyan-400",
  },
  {
    title: "Fraud Detected",
    value: "142",
    change: -8.3,
    changeLabel: "vs last month",
    icon: AlertTriangle,
    iconColor: "text-destructive",
    gradient: "from-rose-500 to-orange-400",
  },
  {
    title: "Risk Score Avg",
    value: "32.4",
    change: -4.2,
    changeLabel: "vs last month",
    icon: TrendingUp,
    iconColor: "text-success",
    gradient: "from-emerald-500 to-teal-400",
  },
  {
    title: "Active Investigations",
    value: "28",
    change: 15.7,
    changeLabel: "vs last month",
    icon: Users,
    iconColor: "text-warning",
    gradient: "from-violet-500 to-purple-400",
  },
]

const recentClaims: Claim[] = [
  {
    id: "CLM-2024-4521",
    claimant: "Michael Johnson",
    type: "Auto Insurance",
    amount: 15750,
    date: "Apr 12, 2026",
    riskScore: 87,
    status: "investigating",
  },
  {
    id: "CLM-2024-4520",
    claimant: "Sarah Williams",
    type: "Health Insurance",
    amount: 8420,
    date: "Apr 12, 2026",
    riskScore: 23,
    status: "approved",
  },
  {
    id: "CLM-2024-4519",
    claimant: "Robert Chen",
    type: "Property Insurance",
    amount: 42000,
    date: "Apr 11, 2026",
    riskScore: 65,
    status: "pending",
  },
  {
    id: "CLM-2024-4518",
    claimant: "Emily Davis",
    type: "Auto Insurance",
    amount: 5200,
    date: "Apr 11, 2026",
    riskScore: 12,
    status: "approved",
  },
  {
    id: "CLM-2024-4517",
    claimant: "James Wilson",
    type: "Life Insurance",
    amount: 125000,
    date: "Apr 10, 2026",
    riskScore: 92,
    status: "investigating",
  },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground mt-1">
            Welcome back! Here&apos;s an overview of your fraud detection metrics.
          </p>
        </div>
        <Button className="gradient-primary text-white border-0 glow-sm hover:glow transition-all duration-500 rounded-xl font-semibold">
          <Sparkles className="h-4 w-4 mr-2" />
          Generate Report
        </Button>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi) => (
          <KPICard key={kpi.title} {...kpi} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        <ClaimsAreaChart />
        <ClaimsByTypeChart />
      </div>

      {/* Recent Claims */}
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold tracking-tight">Recent Claims</h2>
            <p className="text-sm text-muted-foreground mt-0.5">Latest claims requiring attention</p>
          </div>
          <Button variant="ghost" className="gap-2 text-primary hover:text-primary font-medium" asChild>
            <Link href="/claims">
              View all claims
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <ClaimsTable claims={recentClaims} />
      </div>

      {/* Risk Distribution & AI Status */}
      <div className="grid gap-6 lg:grid-cols-3">
        <RiskDistributionChart />
        <div className="lg:col-span-2 group relative">
          {/* Hover Glow */}
          <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-60" />
          
          <div className="relative glass rounded-2xl p-7 h-full">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold tracking-tight">AI System Status</h3>
                <p className="text-sm text-muted-foreground mt-0.5">All systems operational</p>
              </div>
              <div className="flex items-center gap-2 rounded-full bg-success/15 px-3 py-1.5 text-xs font-semibold text-success">
                <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
                Online
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { name: "Document AI", status: "Operational", accuracy: "99.2%", color: "from-blue-500 to-cyan-400" },
                { name: "Behavioral AI", status: "Operational", accuracy: "97.8%", color: "from-violet-500 to-purple-400" },
                { name: "Graph AI", status: "Operational", accuracy: "96.5%", color: "from-amber-500 to-orange-400" },
                { name: "Risk Scoring", status: "Operational", accuracy: "98.1%", color: "from-emerald-500 to-teal-400" },
              ].map((system) => (
                <div 
                  key={system.name}
                  className="group/card relative flex items-center justify-between rounded-xl border border-border/50 p-4 transition-all duration-300 hover:border-primary/30 hover:bg-muted/30"
                >
                  <div className="flex items-center gap-4">
                    <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${system.color} flex items-center justify-center shadow-lg transition-transform duration-300 group-hover/card:scale-110`}>
                      <Sparkles className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="font-semibold">{system.name}</p>
                      <p className="text-xs text-muted-foreground">Accuracy: {system.accuracy}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                    <span className="text-xs text-success font-medium">{system.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
