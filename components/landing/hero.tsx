"use client"

import Link from "next/link"
import { ArrowRight, Play, Shield, Zap, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 h-[500px] w-[500px] rounded-full bg-primary/30 blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 h-[400px] w-[400px] rounded-full bg-accent/25 blur-[100px] animate-pulse-slow animate-float-delayed" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[700px] w-[700px] rounded-full bg-gradient-to-r from-primary/15 to-accent/15 blur-[150px] animate-float" />
      </div>

      {/* Animated Grid */}
      <div 
        className="absolute inset-0 -z-10 opacity-[0.02] dark:opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}
      />

      {/* Floating Particles */}
      <div className="absolute inset-0 -z-5 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div 
            key={i}
            className="absolute h-2 w-2 rounded-full bg-primary/40 animate-float"
            style={{
              left: `${15 + i * 15}%`,
              top: `${20 + (i % 3) * 25}%`,
              animationDelay: `${i * 0.8}s`,
              animationDuration: `${4 + i}s`
            }}
          />
        ))}
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-28 sm:py-36">
        <div className="text-center">
          {/* Badge */}
          <div className="mb-10 inline-flex items-center gap-2.5 rounded-full border border-primary/20 bg-primary/5 px-5 py-2 text-sm font-medium text-primary backdrop-blur-sm animate-fade-up">
            <Sparkles className="h-4 w-4" />
            <span className="tracking-wide">Next-Gen AI Fraud Detection</span>
            <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
          </div>

          {/* Headline */}
          <h1 className="mx-auto max-w-5xl text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <span className="gradient-text-animated">Detect.</span>{" "}
            <span className="gradient-text-animated" style={{ animationDelay: '0.5s' }}>Defend.</span>{" "}
            <span className="gradient-text-animated" style={{ animationDelay: '1s' }}>Deliver.</span>
          </h1>

          {/* Subheadline */}
          <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl lg:text-2xl lg:leading-relaxed text-pretty animate-fade-up" style={{ animationDelay: '0.2s' }}>
            Harness the power of advanced AI to identify fraudulent insurance claims in real-time. 
            Protect your business with cutting-edge machine learning.
          </p>

          {/* CTA Buttons */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5 animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <Button 
              size="lg" 
              className="gradient-primary text-white border-0 glow hover:scale-105 hover:glow transition-all duration-500 h-14 px-10 text-base font-semibold rounded-xl"
              asChild
            >
              <Link href="/signup">
                Start Free Trial
                <ArrowRight className="ml-2.5 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="h-14 px-10 text-base rounded-xl group hover-glow border-border/50 bg-card/50 backdrop-blur-sm"
            >
              <Play className="mr-2.5 h-5 w-5 transition-transform group-hover:scale-110" />
              Watch Demo
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-20 flex flex-col items-center gap-6 animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <p className="text-sm font-medium tracking-wider text-muted-foreground uppercase">Trusted by leading insurance companies</p>
            <div className="flex flex-wrap items-center justify-center gap-10 lg:gap-14">
              {['SecureLife', 'GlobalInsure', 'TrustShield', 'SafeGuard', 'PrimeProtect'].map((company, i) => (
                <div 
                  key={company}
                  className="flex items-center gap-2.5 text-lg font-semibold text-muted-foreground/60 hover:text-muted-foreground transition-colors duration-300"
                  style={{ animationDelay: `${0.5 + i * 0.1}s` }}
                >
                  <Shield className="h-5 w-5" />
                  {company}
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="mt-24 grid grid-cols-2 gap-10 sm:grid-cols-4 lg:gap-16">
            {[
              { value: '99.7%', label: 'Detection Accuracy' },
              { value: '$2.5B+', label: 'Fraud Prevented' },
              { value: '500+', label: 'Enterprise Clients' },
              { value: '<2s', label: 'Analysis Time' },
            ].map((stat, i) => (
              <div 
                key={stat.label} 
                className="flex flex-col animate-fade-up"
                style={{ animationDelay: `${0.5 + i * 0.1}s` }}
              >
                <span className="text-4xl font-bold gradient-text sm:text-5xl lg:text-6xl text-shadow-glow">{stat.value}</span>
                <span className="mt-2 text-sm font-medium text-muted-foreground tracking-wide">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Hero Dashboard Preview */}
        <div className="relative mt-28 animate-fade-up" style={{ animationDelay: '0.6s' }}>
          {/* Glow Effect */}
          <div className="absolute -inset-8 rounded-3xl bg-gradient-to-r from-primary/30 via-accent/20 to-primary/30 blur-3xl opacity-60 animate-pulse-slow" />
          
          {/* Card */}
          <div className="relative glass rounded-3xl p-2 lg:p-3 hover-lift border-gradient">
            <div className="rounded-2xl bg-card overflow-hidden shadow-inner">
              {/* Browser Chrome */}
              <div className="flex items-center gap-3 border-b border-border/50 px-5 py-4 bg-muted/30">
                <div className="flex gap-2">
                  <div className="h-3 w-3 rounded-full bg-destructive/70 hover:bg-destructive transition-colors" />
                  <div className="h-3 w-3 rounded-full bg-warning/70 hover:bg-warning transition-colors" />
                  <div className="h-3 w-3 rounded-full bg-success/70 hover:bg-success transition-colors" />
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="flex items-center gap-2 rounded-lg bg-muted/50 px-4 py-1.5">
                    <Shield className="h-3.5 w-3.5 text-primary" />
                    <span className="text-xs font-medium text-muted-foreground">app.riskradar.ai/dashboard</span>
                  </div>
                </div>
              </div>
              
              {/* Dashboard Preview */}
              <div className="aspect-[16/9] bg-gradient-to-br from-background via-muted/30 to-background p-6 lg:p-10">
                <div className="h-full grid grid-cols-4 gap-4 lg:gap-6">
                  {/* KPI Cards Row */}
                  <div className="col-span-4 grid grid-cols-4 gap-4 lg:gap-6 h-24">
                    {[
                      { label: 'Total Claims', value: '12,847', change: '+12%', color: 'primary' },
                      { label: 'Flagged', value: '234', change: '-8%', color: 'destructive' },
                      { label: 'Processing', value: '1,892', change: '+5%', color: 'warning' },
                      { label: 'Cleared', value: '10,721', change: '+15%', color: 'success' },
                    ].map((kpi, i) => (
                      <div key={i} className="rounded-xl bg-card/80 border border-border/30 p-4 flex flex-col justify-between hover:border-primary/30 transition-colors">
                        <span className="text-xs text-muted-foreground font-medium">{kpi.label}</span>
                        <div className="flex items-baseline gap-2">
                          <span className="text-xl lg:text-2xl font-bold">{kpi.value}</span>
                          <span className={`text-xs font-medium ${kpi.color === 'destructive' ? 'text-destructive' : 'text-success'}`}>{kpi.change}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Chart Area */}
                  <div className="col-span-3 rounded-xl bg-card/80 border border-border/30 p-5">
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-semibold">Fraud Detection Trends</span>
                      <span className="text-xs text-muted-foreground">Last 30 days</span>
                    </div>
                    <div className="h-full flex items-end gap-2 pb-8">
                      {[35, 45, 30, 55, 40, 65, 50, 75, 60, 80, 70, 85].map((h, i) => (
                        <div key={i} className="flex-1 rounded-t-lg bg-gradient-to-t from-primary/80 to-primary/40 transition-all hover:from-primary hover:to-primary/60" style={{ height: `${h}%` }} />
                      ))}
                    </div>
                  </div>
                  
                  {/* AI Status */}
                  <div className="col-span-1 rounded-xl bg-card/80 border border-border/30 p-5 flex flex-col gap-3">
                    <span className="text-sm font-semibold">AI Status</span>
                    {['Document AI', 'Behavioral', 'Graph AI', 'Risk Score'].map((ai, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                        <span className="text-xs text-muted-foreground">{ai}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
