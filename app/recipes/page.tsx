import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const recipes = [
  { id: "r1", title: "Grandma's Masala Chai", summary: "Comfort in a cup, perfect for rainy days." },
  { id: "r2", title: "Family Sunday Paneer", summary: "Creamy, mild, and loved by kids." },
]

export default function RecipesPage() {
  return (
    <div>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-6 space-y-6">
        <h1 className="text-2xl font-semibold">
          Family <span className="text-rose-600">Recipes</span>
        </h1>
        <div className="grid sm:grid-cols-2 gap-4">
          {recipes.map((r) => (
            <Card key={r.id} className="hover:border-rose-600 transition-colors">
              <CardHeader>
                <CardTitle className="text-balance">{r.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-500">{r.summary}</CardContent>
            </Card>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
