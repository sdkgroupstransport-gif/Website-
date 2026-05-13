"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    name: "Rajesh Kumar",
    company: "Kumar Industries Pvt Ltd",
    role: "Operations Manager",
    content:
      "SVR Transport has been our logistics partner for 3 years. Their on-time delivery and professional service have significantly improved our supply chain efficiency. Highly recommended!",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    company: "Sharma Textiles",
    role: "Business Owner",
    content:
      "Excellent service! The GPS tracking feature gives us complete visibility of our shipments. Their team is responsive and handles our goods with care. Best transport partner in Tamil Nadu.",
    rating: 5,
  },
  {
    name: "Mohammed Ismail",
    company: "Ismail Traders",
    role: "Logistics Head",
    content:
      "We ship goods from Chennai to Bangalore regularly, and SVR Transport never disappoints. Competitive pricing, reliable vehicles, and courteous drivers. Great experience overall!",
    rating: 5,
  },
]

export function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section className="py-20 lg:py-32 bg-secondary/20 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 0% 50%, rgba(234, 88, 12, 0.15) 0%, transparent 40%),
                             radial-gradient(circle at 100% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 40%)`,
          }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-6 text-balance">
            What Our{" "}
            <span className="text-primary">Clients Say</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            {"Don't just take our word for it. Here's what our valued customers have to say about our services."}
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group"
            >
              <div className="h-full p-6 lg:p-8 bg-card border border-border rounded-2xl hover:border-primary/50 transition-all duration-300">
                {/* Quote Icon */}
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <Quote className="w-6 h-6 text-primary" />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-amber-500 text-amber-500" />
                  ))}
                </div>

                {/* Content */}
                <p className="text-muted-foreground leading-relaxed mb-6">
                  {`"${testimonial.content}"`}
                </p>

                {/* Author */}
                <div className="pt-4 border-t border-border">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                      <span className="text-lg font-bold text-white">
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
