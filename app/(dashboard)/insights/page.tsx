"use client"

import { 
  Brain, 
  AlertTriangle, 
  TrendingUp, 
  Network, 
  FileSearch,
  Users,
  ArrowRight,
  Sparkles,
  Clock,
  CheckCircle,
  XCircle,
  Info
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

const aiEngineStats = [
  {
    name: "Document AI",
    icon: FileSearch,
    status: "active",
    accuracy: 99.2,
    processed: 15420,
    flagged: 342,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    name: "Behavioral AI",
    icon: TrendingUp,
    status: "active",
    accuracy: 97.8,
    processed: 12850,
    flagged: 287,
    gradient: "from-purple-500 to-pink-500",
  },
  {
    name: "Graph AI",
    icon: Network,
    status: "active",
    accuracy: 96.5,
    processed: 8920,
    flagged: 156,
    gradient: "from-orange-500 to-red-500",
  },
  {
    name: "Risk Scoring",
    icon: Brain,
    status: "active",
    accuracy: 98.1,
    processed: 15420,
    flagged: 421,
    gradient: "from-green-500 to-emerald-500",
  },
]

const recentInsights = [
  {
    id: 1,
    type: "warning",
    title: "Unusual claim pattern detected",
    description: "3 claims from the same address filed within 30 days across different insurance types",
    claimIds: ["CLM-2024-4521", "CLM-2024-4489", "CLM-2024-4456"],
    confidence: 94,
    timestamp: "5 min ago",
    engine: "Behavioral AI",
  },
  {
    id: 2,
    type: "critical",
    title: "Linked suspicious entity",
    description: "Claimant connected to 2 previously confirmed fraud cases through shared phone number",
    claimIds: ["CLM-2024-4517"],
    confidence: 98,
    timestamp: "23 min ago",
    engine: "Graph AI",
  },
  {
    id: 3,
    type: "info",
    title: "Document inconsistency found",
    description: "Medical report date predates accident date by 3 days",
    claimIds: ["CLM-2024-4515"],
    confidence: 87,
    timestamp: "1 hour ago",
    engine: "Document AI",
  },
  {
    id: 4,
    type: "warning",
    title: "Claim amount anomaly",
    description: "Repair cost 2.3x higher than average for similar vehicle damage claims",
    claimIds: ["CLM-2024-4512"],
    confidence: 82,
    timestamp: "2 hours ago",
    engine: "Risk Scoring",
  },
  {
    id: 5,
    type: "critical",
    title: "Potential fraud ring detected",
    description: "Network analysis identified 5 connected claimants with similar claim patterns",
    claimIds: ["CLM-2024-4508", "CLM-2024-4495", "CLM-2024-4487", "CLM-2024-4476", "CLM-2024-4461"],
    confidence: 96,
    timestamp: "3 hours ago",
    engine: "Graph AI",
  },
]

const trendData = [
  { name: "Mon", insights: 12, critical: 2 },
  { name: "Tue", insights: 18, critical: 4 },
  { name: "Wed", insights: 15, critical: 3 },
  { name: "Thu", insights: 22, critical: 5 },
  { name: "Fri", insights: 28, critical: 8 },
  { name: "Sat", insights: 8, critical: 1 },
  { name: "Sun", insights: 5, critical: 0 },
]

const getInsightIcon = (type: string) => {
  switch (type) {
    case "critical":
      return XCircle
    case "warning":
      return AlertTriangle
    default:
      return Info
  }
}

const getInsightStyles = (type: string) => {
  switch (type) {
    case "critical":
      return "border-destructive/30 bg-destructive/5"
    case "warning":
      return "border-warning/30 bg-warning/5"
    default:
      return "border-primary/30 bg-primary/5"
  }
}

export default function InsightsPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">AI Insights</h1>
          <p className="text-muted-foreground">
            Explainable AI analysis and fraud detection patterns
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Clock className="h-4 w-4 mr-2" />
            Last 7 Days
          </Button>
          <Button size="sm" className="gradient-primary text-white border-0">
            <Sparkles className="h-4 w-4 mr-2" />
            Run Analysis
          </Button>
        </div>
      </div>

      {/* AI Engine Status Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {aiEngineStats.map((engine) => (
          <div 
            key={engine.name}
            className="glass rounded-xl p-5 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={cn(
                "flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br",
                engine.gradient
              )}>
                <engine.icon className="h-5 w-5 text-white" />
              </div>
              <div className="flex items-center gap-1.5">
                <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                <span className="text-xs text-success font-medium">Active</span>
              </div>
            </div>
            <h3 className="font-semibold">{engine.name}</h3>
            <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
              <div>
                <p className="text-muted-foreground">Accuracy</p>
                <p className="font-semibold text-success">{engine.accuracy}%</p>
              </div>
              <div>
                <p className="text-muted-foreground">Flagged</p>
                <p className="font-semibold text-warning">{engine.flagged}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Insights Trend Chart */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 glass rounded-xl p-6">
          <div className="mb-6">
            <h3 className="text-lg font-semibold">Insights Trend</h3>
            <p className="text-sm text-muted-foreground">AI-generated insights over the past week</p>
          </div>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="insights" 
                  stroke="var(--primary)" 
                  strokeWidth={2}
                  dot={{ fill: "var(--primary)", strokeWidth: 0 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="critical" 
                  stroke="var(--destructive)" 
                  strokeWidth={2}
                  dot={{ fill: "var(--destructive)", strokeWidth: 0 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 flex items-center justify-center gap-6">
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-primary" />
              <span className="text-sm text-muted-foreground">Total Insights</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 rounded-full bg-destructive" />
              <span className="text-sm text-muted-foreground">Critical Alerts</span>
            </div>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="glass rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-4">Quick Stats</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                  <Brain className="h-5 w-5 text-primary" />
                </div>
                <span className="text-sm font-medium">Total Insights</span>
              </div>
              <span className="text-xl font-bold">108</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-destructive/10">
                  <AlertTriangle className="h-5 w-5 text-destructive" />
                </div>
                <span className="text-sm font-medium">Critical Alerts</span>
              </div>
              <span className="text-xl font-bold text-destructive">23</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-success/10">
                  <CheckCircle className="h-5 w-5 text-success" />
                </div>
                <span className="text-sm font-medium">Resolved</span>
              </div>
              <span className="text-xl font-bold text-success">67</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-warning/10">
                  <Users className="h-5 w-5 text-warning" />
                </div>
                <span className="text-sm font-medium">Fraud Rings</span>
              </div>
              <span className="text-xl font-bold text-warning">3</span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Insights */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">Recent Insights</h2>
            <p className="text-sm text-muted-foreground">AI-generated findings requiring attention</p>
          </div>
          <Button variant="ghost" size="sm" className="text-primary">
            View All
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="space-y-4">
          {recentInsights.map((insight) => {
            const InsightIcon = getInsightIcon(insight.type)
            return (
              <div 
                key={insight.id}
                className={cn(
                  "glass rounded-xl p-5 border transition-all duration-300 hover:shadow-lg cursor-pointer",
                  getInsightStyles(insight.type)
                )}
              >
                <div className="flex gap-4">
                  <div className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-lg flex-shrink-0",
                    insight.type === "critical" ? "bg-destructive/10 text-destructive" :
                    insight.type === "warning" ? "bg-warning/10 text-warning" : "bg-primary/10 text-primary"
                  )}>
                    <InsightIcon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h4 className="font-semibold">{insight.title}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{insight.description}</p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className={cn(
                          "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                          insight.confidence >= 90 ? "bg-destructive/10 text-destructive" :
                          insight.confidence >= 80 ? "bg-warning/10 text-warning" : "bg-primary/10 text-primary"
                        )}>
                          {insight.confidence}% confidence
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">{insight.timestamp}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="text-xs text-muted-foreground">Related claims:</span>
                      {insight.claimIds.slice(0, 3).map((id) => (
                        <span 
                          key={id}
                          className="inline-flex items-center rounded bg-muted px-2 py-0.5 text-xs font-mono"
                        >
                          {id}
                        </span>
                      ))}
                      {insight.claimIds.length > 3 && (
                        <span className="text-xs text-muted-foreground">
                          +{insight.claimIds.length - 3} more
                        </span>
                      )}
                      <span className="ml-auto text-xs text-muted-foreground">
                        Detected by: <span className="font-medium text-foreground">{insight.engine}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
