import Image from "next/image"
import type { Memory } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export function Timeline({ items }: { items: Memory[] }) {
  return (
    <div className="relative">
      <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-slate-300 dark:bg-slate-700" aria-hidden />
      <div className="space-y-8">
        {items
          .sort((a, b) => a.date.localeCompare(b.date))
          .map((m, idx) => (
            <div key={m.id} className="relative">
              <div
                className="absolute left-4 md:left-1/2 -translate-x-1/2 size-3 rounded-full bg-rose-600"
                aria-hidden
              />
              <div className={`ml-10 md:ml-0 md:w-1/2 ${idx % 2 === 0 ? "md:pr-8 md:mr-auto" : "md:pl-8 md:ml-auto"}`}>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-base">{m.title}</CardTitle>
                    <div className="text-sm text-slate-500">{new Date(m.date).toDateString()}</div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {m.mediaType === "photo" && m.imageUrl && (
                      <div className="relative h-48 w-full overflow-hidden rounded-md">
                        <Image src={m.imageUrl || "/placeholder.svg"} alt={m.title} fill className="object-cover" />
                      </div>
                    )}
                    {m.mediaType === "note" && m.note && <p className="text-sm text-pretty">{m.note}</p>}
                    {m.description && <p className="text-sm text-slate-500">{m.description}</p>}
                  </CardContent>
                </Card>
              </div>
            </div>
          ))}
      </div>
    </div>
  )
}
