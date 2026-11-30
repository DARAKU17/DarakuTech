"use client"

import { cn } from "@/lib/utils"
import { Image as ImageIcon } from "lucide-react"
import { useReducedMotion } from "@/components/portfolio-ui"
import { motion } from "motion/react"

interface GalleryItem {
  id: string
  src: string
  alt: string
  caption?: string
  placeholder: boolean
}

interface ProjectGalleryProps {
  items: GalleryItem[]
  className?: string
  columns?: 1 | 2 | 3
}

export function ProjectGallery({
  items,
  className,
  columns = 2,
}: ProjectGalleryProps) {
  const reduced = useReducedMotion()
  if (items.length === 0) return null

  const colMap = { 1: "grid-cols-1", 2: "grid-cols-2 md:grid-cols-2", 3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" }

  return (
    <section
      className={cn(
        "relative mb-10 border border-border/60 rounded-xl bg-card/30 p-1",
        className,
      )}
    >
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-[9px] font-semibold tracking-wider text-lilac uppercase">
          Project Gallery
        </h2>
        <span className="text-[9px] text-muted-foreground">
          {items.length} image{items.length !== 1 ? "s" : ""}
        </span>
      </div>

      <div
        className={cn("grid gap-2", colMap[columns])}
      >
        {items.map((item) => (
          <motion.div
            key={item.id}
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: 10 }}
            transition={{ duration: 0.3 }}
            className="relative group overflow-hidden rounded-lg border border-border/40 bg-border/30 aspect-video"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              {item.placeholder ? (
                <div className="flex flex-col items-center gap-2 w-full h-full px-4 py-8">
                  <div className="w-full h-full rounded-lg border border-dashed border-border/50 bg-gradient-to-b from-border/40 to-transparent">
                    <div className="flex h-full w-full items-center justify-center">
                      <ImageIcon className="size-12 text-border/40" />
                    </div>
                  </div>
                  <p className="text-[10px] text-muted-foreground text-center">
                    Placeholder · asset awaiting documentation
                  </p>
                </div>
              ) : (
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                  decoding="async"
                />
              )}
            </div>
            {item.caption && (
              <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-card/90 to-transparent text-[10px] text-muted-foreground">
                {item.caption}
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  )
}
