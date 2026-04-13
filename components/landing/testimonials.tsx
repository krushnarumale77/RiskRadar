"use client"

import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    quote: "RiskRadar has transformed our claims process. We've reduced fraud losses by 68% in just six months while processing legitimate claims 40% faster.",
    author: "Sarah Chen",
    role: "VP of Claims Operations",
    company: "GlobalInsure Inc.",
    rating: 5,
    metric: "68% less fraud",
  },
  {
    quote: "The AI insights are incredible. We're catching sophisticated fraud rings that would have slipped through our manual review process completely.",
    author: "Michael Torres",
    role: "Chief Risk Officer",
    company: "SecureLife Partners",
    rating: 5,
    metric: "$2.3M saved",
  },
  {
    quote: "Implementation was seamless. The RiskRadar team had us up and running in days, not months. ROI was positive within the first quarter.",
    author: "Jennifer Williams",
    role: "Director of Technology",
    company: "TrustShield Insurance",
    rating: 5,
    metric: "3 day setup",
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-32 sm:py-40 overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-muted/20" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[800px] w-[800px] rounded-full bg-primary/5 blur-[200px]" />
      
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary mb-6 tracking-wider uppercase">
            <span className="h-px w-8 bg-primary/50" />
            Testimonials
            <span className="h-px w-8 bg-primary/50" />
          </span>
          <h2 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-balance">
            Trusted by{" "}
            <span className="gradient-text">Industry Leaders</span>
          </h2>
          <p className="mx-auto mt-6 text-lg lg:text-xl text-muted-foreground text-pretty leading-relaxed">
            See what our customers have to say about their experience with RiskRadar.
          </p>
        </div>

        {/* Testimonial Cards */}
        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <div
              key={testimonial.author}
              className="group relative"
            >
              {/* Hover Glow */}
              <div className="absolute -inset-px rounded-3xl bg-gradient-to-b from-primary/20 to-transparent opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
              
              {/* Card */}
              <div className="relative h-full glass rounded-3xl p-8 lg:p-10 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-primary/5">
                {/* Quote Icon */}
                <div className="absolute top-8 right-8 h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
                  <Quote className="h-6 w-6 text-primary" />
                </div>

                {/* Metric Badge */}
                <div className="inline-flex items-center gap-2 rounded-full bg-success/10 px-4 py-2 text-sm font-bold text-success mb-6">
                  {testimonial.metric}
                </div>

                {/* Rating */}
                <div className="flex gap-1.5 mb-6">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>

                {/* Quote */}
                <blockquote className="text-foreground text-lg leading-relaxed">
                  &ldquo;{testimonial.quote}&rdquo;
                </blockquote>

                {/* Author */}
                <div className="mt-8 flex items-center gap-4">
                  <div className="h-14 w-14 rounded-2xl gradient-primary flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    {testimonial.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <div className="font-bold text-lg">{testimonial.author}</div>
                    <div className="text-sm text-muted-foreground">
                      {testimonial.role}
                    </div>
                    <div className="text-xs text-muted-foreground/70">
                      {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Stats */}
        <div className="mt-20 flex flex-wrap items-center justify-center gap-12 lg:gap-20">
          {[
            { value: '4.9/5', label: 'Average Rating' },
            { value: '500+', label: 'Happy Clients' },
            { value: '99%', label: 'Recommend Us' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl lg:text-4xl font-bold gradient-text">{stat.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
