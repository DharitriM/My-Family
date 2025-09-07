import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { FamilyTree } from "@/components/family-tree"
import { familyTree } from "@/lib/data"

export default function TreePage() {
  return (
    <div>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-6 space-y-6">
        <h1 className="text-2xl font-semibold text-balance">
          Our <span className="text-rose-600">Family Tree</span>
        </h1>
        <p className="text-slate-500 text-pretty">Click on any name to open their profile.</p>
        <FamilyTree root={familyTree} />
      </main>
      <Footer />
    </div>
  )
}
