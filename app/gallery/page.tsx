"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { albums as initialAlbums } from "@/lib/data"
import type { Album, AlbumCategory } from "@/lib/types"
import { AlbumCard } from "@/components/album-card"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function GalleryPage() {
  const [category, setCategory] = useState<AlbumCategory | "all">("all")
  const [active, setActive] = useState<Album | null>(null)
  const [index, setIndex] = useState(0)

  const filtered = category === "all" ? initialAlbums : initialAlbums.filter((a) => a.category === category)

  function openAlbum(a: Album) {
    setActive(a)
    setIndex(0)
  }
  function prev() {
    if (active) setIndex((i) => (i - 1 + active.photos.length) % active.photos.length)
  }
  function next() {
    if (active) setIndex((i) => (i + 1) % active.photos.length)
  }

  return (
    <div>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-6 space-y-6">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-2xl font-semibold">
            Photo <span className="text-rose-600">Gallery</span>
          </h1>
          <div className="ml-auto flex items-center gap-2">
            {(["all", "trip", "festival", "birthday", "function"] as const).map((c) => (
              <button
                key={c}
                onClick={() => setCategory(c as any)}
                className={`text-sm px-3 py-1 rounded-full border ${category === c ? "border-rose-600 text-rose-600" : "hover:border-rose-600"}`}
              >
                {c[0].toUpperCase() + c.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((a) => (
            <button key={a.id} onClick={() => openAlbum(a)} className="text-left">
              <AlbumCard album={a} />
            </button>
          ))}
        </div>

        {active && (
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">{active.title}</h2>
              <button onClick={() => setActive(null)} className="text-sm text-rose-600 hover:underline">
                Close album
              </button>
            </div>
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg bg-muted">
              <Image
                src={active.photos[index].url || "/placeholder.svg"}
                alt={active.photos[index].caption || "Album photo"}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-between p-2">
                <Button variant="ghost" className="bg-black/30 text-white hover:bg-black/40" onClick={prev}>
                  <ChevronLeft className="size-5" />
                </Button>
                <Button variant="ghost" className="bg-black/30 text-white hover:bg-black/40" onClick={next}>
                  <ChevronRight className="size-5" />
                </Button>
              </div>
              <div className="absolute bottom-2 left-2 right-2 bg-black/30 text-white px-3 py-1 rounded text-sm">
                {active.photos[index].caption || "Family moment"}
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {active.photos[index].taggedMemberIds.map((id) => (
                <Badge key={id} variant="secondary" className="bg-amber-500/20 text-amber-700 dark:text-amber-400">
                  Tagged #{id}
                </Badge>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  )
}
