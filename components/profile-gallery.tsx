"use client"

import Image from "next/image"
import { useState } from "react"
import type { Photo } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ChevronLeft, ChevronRight, Tag } from "lucide-react"
import { members } from "@/lib/data"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function ProfileGallery({ photos }: { photos: Photo[] }) {
  const [index, setIndex] = useState(0)
  const [local, setLocal] = useState(photos)

  const current = local[index]
  function prev() {
    setIndex((i) => (i - 1 + local.length) % local.length)
  }
  function next() {
    setIndex((i) => (i + 1) % local.length)
  }

  function addTag(memberId: string) {
    setLocal((arr) => {
      const copy = [...arr]
      const p = { ...copy[index] }
      if (!p.taggedMemberIds.includes(memberId)) {
        p.taggedMemberIds = [...p.taggedMemberIds, memberId]
        copy[index] = p
      }
      return copy
    })
  }

  return (
    <div className="space-y-3">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-muted">
        <Image src={current.url || "/placeholder.svg"} alt={current.caption || "Photo"} fill className="object-cover" />
        <div className="absolute inset-0 flex items-center justify-between p-2">
          <Button
            variant="ghost"
            className="bg-black/30 text-white hover:bg-black/40"
            onClick={prev}
            aria-label="Previous"
          >
            <ChevronLeft className="size-5" />
          </Button>
          <Button variant="ghost" className="bg-black/30 text-white hover:bg-black/40" onClick={next} aria-label="Next">
            <ChevronRight className="size-5" />
          </Button>
        </div>
      </div>
      <div className="flex items-center justify-between gap-3">
        <div className="text-sm text-slate-500">{current.caption || "Family moment"}</div>
        <div className="flex items-center gap-2">
          <Tag className="size-4 text-rose-600" />
          <div className="flex flex-wrap gap-1">
            {current.taggedMemberIds.map((id) => {
              const m = members.find((mm) => mm.id === id)
              return (
                <Badge key={id} variant="secondary" className="bg-amber-500/20 text-amber-700 dark:text-amber-400">
                  {m?.name || "Member"}
                </Badge>
              )
            })}
          </div>
          <Select onValueChange={addTag}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Tag member..." />
            </SelectTrigger>
            <SelectContent>
              {members.map((m) => (
                <SelectItem key={m.id} value={m.id}>
                  {m.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  )
}
