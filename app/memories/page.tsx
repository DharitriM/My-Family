import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Timeline } from "@/components/timeline"
import { memories } from "@/lib/data"

export default function MemoriesPage() {
  return (
    <div>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-6 space-y-6">
        <h1 className="text-2xl font-semibold">
          Shared <span className="text-rose-600">Memories</span>
        </h1>
        <p className="text-slate-500 text-pretty">
          Moments big and small, all in one place. Click through to relive them.
        </p>
        <Timeline items={memories} />
      </main>
      <Footer />
    </div>
  )
}
