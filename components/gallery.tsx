"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

const galleryImages = [
  {
    src: "/images/truck-highway.jpg",
    alt: "Open truck on highway",
    span: "col-span-2 row-span-2",
  },
  {
    src: "/images/loading-dock.jpg",
    alt: "Loading dock operations",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/fleet.jpg",
    alt: "Fleet of trucks",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/warehouse.jpg",
    alt: "Warehouse operations",
    span: "col-span-1 row-span-2",
  },
  {
    src: "/images/driver.jpg",
    alt: "Professional driver",
    span: "col-span-1 row-span-1",
  },
  {
    src: "/images/container.jpg",
    alt: "Container loading",
    span: "col-span-1 row-span-1",
  },
]

export function Gallery() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.1 })

  return (
    <section id="gallery" className="py-20 lg:py-32 relative overflow-hidden">
      <div className="container mx-auto px-4" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="inline-block px-4 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full mb-4">
            Our Fleet
          </span>
          <h2 className="text-3xl lg:text-4xl xl:text-5xl font-bold text-foreground mb-6 text-balance">
            See Our{" "}
            <span className="text-primary">Operations</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Take a look at our modern fleet and professional logistics operations.
          </p>
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative group overflow-hidden rounded-xl ${image.span}`}
            >
              {/* Image */}
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-sm font-medium text-foreground">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Fleet Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { value: "200+", label: "Open Trucks" },
            { value: "150+", label: "Container Trucks" },
            { value: "100+", label: "Trailers" },
            { value: "50+", label: "Express Vehicles" },
          ].map((stat, index) => (
            <div
              key={index}
              className="text-center p-6 bg-card border border-border rounded-xl"
            >
              <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
