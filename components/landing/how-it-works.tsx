"use client"

import { Upload, Cpu, AlertTriangle, CheckCircle, ArrowRight } from "lucide-react"

const steps = [
  {
    icon: Upload,
    title: "Submit Claims",
    description: "Claims are submitted through your existing workflow or our API. No changes to your current process required.",
    color: "from-blue-500 to-cyan-400",
  },
  {
    icon: Cpu,
    title: "AI Analysis",
    description: "Our four AI engines analyze every aspect of the claim in parallel, from documents to behavioral patterns.",
    color: "from-violet-500 to-purple-400",
  },
  {
    icon: AlertTriangle,
    title: "Risk Assessment",
    description: "Each claim receives a comprehensive risk score with detailed explanations for any flags raised.",
    color: "from-amber-500 to-orange-400",
  },
  {
    icon: CheckCircle,
    title: "Action & Review",
    description: "Route high-risk claims to investigators automatically while legitimate claims process faster than ever.",
    color: "from-emerald-500 to-green-400",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-32 sm:py-40 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute top-0 right-0 h-[600px] w-[600px] rounded-full bg-primary/5 blur-[180px]" />
      <div className="absolute bottom-0 left-0 h-[500px] w-[500px] rounded-full bg-accent/5 blur-[150px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary mb-6 tracking-wider uppercase">
            <span className="h-px w-8 bg-primary/50" />
            Simple Integration
            <span className="h-px w-8 bg-primary/50" />
          </span>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-balance">
            How RiskRadar{" "}
            <span className="gradient-text">Works</span>
          </h2>
          <p className="mx-auto mt-6 text-lg lg:text-xl text-muted-foreground text-pretty leading-relaxed">
            Get up and running in minutes with our seamless integration process. 
            No complex setup, no disruption to your workflow.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-24 relative">
          {/* Connection Line - Desktop */}
          <div className="absolute top-20 left-[10%] right-[10%] h-0.5 hidden lg:block">
            <div className="h-full w-full bg-gradient-to-r from-transparent via-border to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/50 via-accent/50 to-primary/50 blur-sm" />
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={step.title} className="relative group">
                {/* Step Number Circle */}
                <div className="relative mx-auto mb-8 flex h-16 w-16 items-center justify-center">
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${step.color} opacity-20 blur-xl group-hover:opacity-40 transition-opacity duration-500`} />
                  <div className={`relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${step.color} text-white font-bold text-xl shadow-lg transition-transform duration-500 group-hover:scale-110`}>
                    {index + 1}
                  </div>
                </div>

                {/* Arrow Connector - Desktop */}
                {index < steps.length - 1 && (
                  <div className="absolute top-8 left-[60%] hidden lg:flex items-center">
                    <ArrowRight className="h-5 w-5 text-muted-foreground/30" />
                  </div>
                )}

                {/* Icon */}
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-muted/50 border border-border/50 transition-all duration-500 group-hover:bg-muted group-hover:border-primary/20 group-hover:shadow-xl">
                  <step.icon className="h-9 w-9 text-primary transition-transform duration-500 group-hover:scale-110" />
                </div>

                {/* Content */}
                <div className="text-center">
                  <h3 className="text-xl font-bold tracking-tight">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground max-w-xs mx-auto">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-20 flex justify-center">
          <div className="inline-flex items-center gap-4 glass rounded-2xl px-8 py-5 hover-lift">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-success animate-pulse" />
              <span className="text-sm font-semibold">Integration time:</span>
            </div>
            <span className="text-2xl font-bold gradient-text">Under 30 minutes</span>
          </div>
        </div>
      </div>
    </section>
  )
}
