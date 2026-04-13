"use client"

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import { TrendingUp, TrendingDown } from "lucide-react"

const areaData = [
  { name: "Jan", claims: 420, fraud: 12 },
  { name: "Feb", claims: 380, fraud: 18 },
  { name: "Mar", claims: 510, fraud: 24 },
  { name: "Apr", claims: 470, fraud: 15 },
  { name: "May", claims: 540, fraud: 28 },
  { name: "Jun", claims: 620, fraud: 32 },
  { name: "Jul", claims: 580, fraud: 22 },
]

const barData = [
  { name: "Auto", value: 340, fill: "url(#barGradient1)" },
  { name: "Health", value: 280, fill: "url(#barGradient2)" },
  { name: "Property", value: 220, fill: "url(#barGradient3)" },
  { name: "Life", value: 180, fill: "url(#barGradient4)" },
  { name: "Other", value: 90, fill: "url(#barGradient5)" },
]

const pieData = [
  { name: "Low Risk", value: 65, fill: "var(--success)" },
  { name: "Medium Risk", value: 25, fill: "var(--warning)" },
  { name: "High Risk", value: 10, fill: "var(--destructive)" },
]

export function ClaimsAreaChart() {
  return (
    <div className="group relative">
      {/* Hover Glow */}
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-primary/20 to-accent/20 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-60" />
      
      <div className="relative glass rounded-2xl p-7">
        <div className="mb-8 flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold tracking-tight">Claims Overview</h3>
            <p className="text-sm text-muted-foreground mt-0.5">Total claims vs fraud detected</p>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-success/15 px-3 py-1.5 text-xs font-semibold text-success">
            <TrendingUp className="h-3.5 w-3.5" />
            +12.5%
          </div>
        </div>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={areaData}>
              <defs>
                <linearGradient id="colorClaims" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--chart-1)" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="var(--chart-1)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorFraud" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--destructive)" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="var(--destructive)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" strokeOpacity={0.5} vertical={false} />
              <XAxis 
                dataKey="name" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                dy={10}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                dx={-10}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                  boxShadow: "0 10px 40px -10px rgba(0,0,0,0.2)",
                }}
                labelStyle={{ fontWeight: 600, marginBottom: 4 }}
              />
              <Area
                type="monotone"
                dataKey="claims"
                stroke="var(--chart-1)"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#colorClaims)"
              />
              <Area
                type="monotone"
                dataKey="fraud"
                stroke="var(--destructive)"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#colorFraud)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-6 flex items-center justify-center gap-8">
          <div className="flex items-center gap-2.5">
            <div className="h-3 w-3 rounded-full bg-chart-1 shadow-lg shadow-chart-1/30" />
            <span className="text-sm font-medium text-muted-foreground">Total Claims</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="h-3 w-3 rounded-full bg-destructive shadow-lg shadow-destructive/30" />
            <span className="text-sm font-medium text-muted-foreground">Fraud Detected</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ClaimsByTypeChart() {
  return (
    <div className="group relative">
      {/* Hover Glow */}
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-accent/20 to-primary/20 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-60" />
      
      <div className="relative glass rounded-2xl p-7">
        <div className="mb-8 flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold tracking-tight">Claims by Type</h3>
            <p className="text-sm text-muted-foreground mt-0.5">Distribution across categories</p>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-destructive/15 px-3 py-1.5 text-xs font-semibold text-destructive">
            <TrendingDown className="h-3.5 w-3.5" />
            -3.2%
          </div>
        </div>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData} layout="vertical">
              <defs>
                <linearGradient id="barGradient1" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="var(--chart-1)" />
                  <stop offset="100%" stopColor="var(--chart-2)" />
                </linearGradient>
                <linearGradient id="barGradient2" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="var(--chart-2)" />
                  <stop offset="100%" stopColor="var(--chart-3)" />
                </linearGradient>
                <linearGradient id="barGradient3" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="var(--chart-3)" />
                  <stop offset="100%" stopColor="var(--chart-4)" />
                </linearGradient>
                <linearGradient id="barGradient4" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="var(--chart-4)" />
                  <stop offset="100%" stopColor="var(--chart-5)" />
                </linearGradient>
                <linearGradient id="barGradient5" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="var(--chart-5)" />
                  <stop offset="100%" stopColor="var(--chart-1)" />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" strokeOpacity={0.5} horizontal={false} />
              <XAxis 
                type="number"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
              />
              <YAxis 
                type="category"
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "var(--muted-foreground)", fontSize: 12, fontWeight: 500 }}
                width={80}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                  boxShadow: "0 10px 40px -10px rgba(0,0,0,0.2)",
                }}
                labelStyle={{ fontWeight: 600, marginBottom: 4 }}
              />
              <Bar 
                dataKey="value" 
                radius={[0, 8, 8, 0]}
                barSize={28}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  )
}

export function RiskDistributionChart() {
  return (
    <div className="group relative">
      {/* Hover Glow */}
      <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-success/20 via-warning/20 to-destructive/20 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-60" />
      
      <div className="relative glass rounded-2xl p-7">
        <div className="mb-6">
          <h3 className="text-xl font-bold tracking-tight">Risk Distribution</h3>
          <p className="text-sm text-muted-foreground mt-0.5">Claims by risk level</p>
        </div>
        <div className="h-[200px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                innerRadius={65}
                outerRadius={85}
                paddingAngle={3}
                dataKey="value"
                strokeWidth={0}
              >
                {pieData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.fill}
                    style={{ filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))' }}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--card)",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                  boxShadow: "0 10px 40px -10px rgba(0,0,0,0.2)",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-6 space-y-3">
          {pieData.map((item) => (
            <div key={item.name} className="flex items-center justify-between group/item">
              <div className="flex items-center gap-3">
                <div 
                  className="h-3 w-3 rounded-full shadow-lg transition-transform group-hover/item:scale-125" 
                  style={{ 
                    backgroundColor: item.fill,
                    boxShadow: `0 4px 12px ${item.fill}40`
                  }}
                />
                <span className="text-sm font-medium">{item.name}</span>
              </div>
              <span className="text-sm font-bold">{item.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
