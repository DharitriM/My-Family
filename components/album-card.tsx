import Image from "next/image"
import type { Album } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function AlbumCard({ album }: { album: Album }) {
  const label = album.category[0].toUpperCase() + album.category.slice(1)
  return (
    <Card className="overflow-hidden hover:border-rose-600 transition-colors">
      <div className="relative h-40 w-full">
        <Image src={album.coverUrl || "/placeholder.svg"} alt={`${album.title} cover`} fill className="object-cover" />
      </div>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">{album.title}</CardTitle>
        <Badge className="w-fit bg-amber-500/20 text-amber-700 dark:text-amber-400" variant="secondary">
          {label}
        </Badge>
      </CardHeader>
      <CardContent className="text-sm text-slate-500">{album.photos.length} photos</CardContent>
    </Card>
  )
}
