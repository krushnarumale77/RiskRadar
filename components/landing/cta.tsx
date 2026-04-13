"use client"

import Link from "next/link"
import { ArrowRight, CheckCircle, Sparkles, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"

const benefits = [
  "14-day free trial",
  "No credit card required",
  "Full feature access",
  "Dedicated support",
]

export function CTA() {
  return (
    <section id="pricing" className="relative py-32 sm:py-40 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10 gradient-primary" />
      <div className="absolute inset-0 -z-10 opacity-30" style={{
        backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%),
                          radial-gradient(circle at 80% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)`
      }} />
      
      {/* Animated Grid */}
      <div 
        className="absolute inset-0 -z-10 opacity-10"
        style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, white 1.5px, transparent 1.5px)`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Floating Elements */}
      <div className="absolute inset-0 -z-5 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 h-20 w-20 rounded-full border border-white/10 animate-float" />
        <div className="absolute bottom-32 right-32 h-32 w-32 rounded-full border border-white/10 animate-float-delayed" />
        <div className="absolute top-1/2 left-10 h-12 w-12 rounded-2xl border border-white/10 rotate-45 animate-float" style={{ animationDelay: '1s' }} />
      </div>

      <div className="mx-auto max-w-5xl px-6 lg:px-8 text-center relative">
        {/* Icon */}
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-white/10 backdrop-blur-sm border border-white/20">
          <Shield className="h-10 w-10 text-white" />
        </div>

        <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
          Ready to Stop Fraud{" "}
          <span className="text-white/80">in Its Tracks?</span>
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg lg:text-xl text-white/70 text-pretty leading-relaxed">
          Join hundreds of insurance companies that trust RiskRadar to protect 
          their business and streamline their claims process.
        </p>

        {/* Benefits */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {benefits.map((benefit) => (
            <div key={benefit} className="flex items-center gap-2.5 text-white/90">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                <CheckCircle className="h-4 w-4" />
              </div>
              <span className="text-sm font-medium">{benefit}</span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5">
          <Button 
            size="lg" 
            className="bg-white text-primary hover:bg-white/90 h-14 px-10 text-base font-bold rounded-xl shadow-2xl shadow-black/20 hover:scale-105 transition-all duration-500 group"
            asChild
          >
            <Link href="/signup">
              <Sparkles className="mr-2.5 h-5 w-5" />
              Start Free Trial
              <ArrowRight className="ml-2.5 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            className="border-white/30 bg-white/5 text-white hover:bg-white/10 hover:border-white/50 h-14 px-10 text-base rounded-xl backdrop-blur-sm transition-all duration-500"
          >
            Schedule Demo
          </Button>
        </div>

        {/* Trust Badge */}
        <div className="mt-12 inline-flex items-center gap-3 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 px-6 py-3">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-8 w-8 rounded-full bg-white/20 border-2 border-white/30" />
            ))}
          </div>
          <div className="text-left">
            <div className="text-sm font-bold text-white">500+ companies</div>
            <div className="text-xs text-white/60">Trust RiskRadar</div>
          </div>
        </div>

        <p className="mt-8 text-sm text-white/50">
          Enterprise-grade security. SOC 2 Type II certified. GDPR compliant.
        </p>
      </div>
    </section>
  )
}
