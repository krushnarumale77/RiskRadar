"use client"

import { FileSearch, Brain, Network, BarChart3, Shield, Zap, ArrowUpRight } from "lucide-react"
import { cn } from "@/lib/utils"

const features = [
  {
    icon: FileSearch,
    title: "Document AI",
    description: "Automatically analyze and verify insurance documents using advanced OCR and NLP. Detect forged signatures, altered documents, and inconsistent information.",
    gradient: "from-blue-500 via-blue-400 to-cyan-400",
    shadowColor: "shadow-blue-500/20",
    stats: "98.5% accuracy",
  },
  {
    icon: Brain,
    title: "Behavioral AI",
    description: "Identify suspicious patterns in claimant behavior using machine learning models trained on millions of historical claims and fraud cases.",
    gradient: "from-violet-500 via-purple-500 to-fuchsia-400",
    shadowColor: "shadow-purple-500/20",
    stats: "2M+ patterns",
  },
  {
    icon: Network,
    title: "Graph AI",
    description: "Uncover hidden connections between entities using social network analysis. Detect organized fraud rings and suspicious relationships.",
    gradient: "from-orange-500 via-amber-500 to-yellow-400",
    shadowColor: "shadow-orange-500/20",
    stats: "500K+ nodes",
  },
  {
    icon: BarChart3,
    title: "Risk Scoring",
    description: "Get instant risk assessments for every claim with our proprietary scoring algorithm. Prioritize investigations based on fraud probability.",
    gradient: "from-emerald-500 via-green-500 to-teal-400",
    shadowColor: "shadow-emerald-500/20",
    stats: "Real-time",
  },
]

const capabilities = [
  {
    icon: Shield,
    title: "Real-Time Protection",
    description: "Instant fraud detection as claims are submitted",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description: "Process thousands of claims per second",
  },
]

export function Features() {
  return (
    <section id="features" className="relative py-32 sm:py-40 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 bg-muted/20" />
      <div className="absolute top-0 left-1/4 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 h-[400px] w-[400px] rounded-full bg-accent/5 blur-[120px]" />
      
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary mb-6 tracking-wider uppercase">
            <span className="h-px w-8 bg-primary/50" />
            Powerful Features
            <span className="h-px w-8 bg-primary/50" />
          </span>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-balance">
            Four AI Engines{" "}
            <span className="gradient-text">Working Together</span>
          </h2>
          <p className="mx-auto mt-6 text-lg lg:text-xl text-muted-foreground text-pretty leading-relaxed">
            Our multi-layered AI approach combines document analysis, behavioral patterns, 
            network intelligence, and risk scoring for unparalleled fraud detection.
          </p>
        </div>

        {/* Feature Cards */}
        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative"
            >
              {/* Hover Glow */}
              <div className={cn(
                "absolute -inset-px rounded-3xl opacity-0 blur-xl transition-all duration-500 group-hover:opacity-100",
                `bg-gradient-to-br ${feature.gradient}`
              )} />
              
              {/* Card */}
              <div className={cn(
                "relative h-full glass rounded-3xl p-7 transition-all duration-500 group-hover:-translate-y-2",
                `group-hover:${feature.shadowColor} group-hover:shadow-2xl`
              )}>
                {/* Icon */}
                <div className={cn(
                  "inline-flex items-center justify-center rounded-2xl p-4 bg-gradient-to-br transition-transform duration-500 group-hover:scale-110",
                  feature.gradient
                )}>
                  <feature.icon className="h-7 w-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="mt-6 text-xl font-bold tracking-tight">{feature.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>

                {/* Stats Badge */}
                <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-muted/50 px-3 py-1.5 text-xs font-medium text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
                  {feature.stats}
                </div>

                {/* Number indicator */}
                <div className="absolute top-6 right-6 text-5xl font-bold text-muted-foreground/5 transition-all duration-500 group-hover:text-muted-foreground/10">
                  0{index + 1}
                </div>

                {/* Arrow */}
                <div className="absolute bottom-6 right-6 opacity-0 translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0">
                  <ArrowUpRight className="h-5 w-5 text-primary" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Capabilities */}
        <div className="mt-20 flex flex-col sm:flex-row items-center justify-center gap-10 lg:gap-16">
          {capabilities.map((cap) => (
            <div key={cap.title} className="flex items-center gap-5 group">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 transition-all duration-500 group-hover:bg-primary/20 group-hover:scale-110">
                <cap.icon className="h-7 w-7 text-primary" />
              </div>
              <div>
                <h4 className="font-bold text-lg">{cap.title}</h4>
                <p className="text-sm text-muted-foreground">{cap.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
