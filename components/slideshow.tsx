"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

type Props = {
  images: { url: string; alt: string }[]
  intervalMs?: number
  rounded?: boolean
}

export function Slideshow({ images, intervalMs = 4000, rounded = true }: Props) {
  const [index, setIndex] = useState(0)
  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % images.length)
    }, intervalMs)
    return () => clearInterval(id)
  }, [intervalMs, images.length])

  function prev() {
    setIndex((i) => (i - 1 + images.length) % images.length)
  }
  function next() {
    setIndex((i) => (i + 1) % images.length)
  }

  return (
    <div className={`relative overflow-hidden ${rounded ? "rounded-xl" : ""}`}>
      <div className="aspect-[16/9] w-full bg-muted">
        <Image
          src={images[index].url || "/placeholder.svg"}
          alt={images[index].alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 1200px"
          priority
        />
      </div>
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/40 to-transparent text-white p-4">
        <div className="text-sm">{images[index].alt}</div>
      </div>
      <div className="absolute inset-0 flex items-center justify-between p-2">
        <Button
          variant="ghost"
          className="bg-black/30 text-white hover:bg-black/40"
          aria-label="Previous image"
          onClick={prev}
        >
          <ChevronLeft className="size-5" />
        </Button>
        <Button
          variant="ghost"
          className="bg-black/30 text-white hover:bg-black/40"
          aria-label="Next image"
          onClick={next}
        >
          <ChevronRight className="size-5" />
        </Button>
      </div>
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
        {images.map((_, i) => (
          <span
            key={i}
            aria-label={`slide ${i + 1}`}
            className={`h-1.5 w-3 rounded-full ${i === index ? "bg-rose-600" : "bg-white/60"}`}
          />
        ))}
      </div>
    </div>
  )
}
