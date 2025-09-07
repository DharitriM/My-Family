import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const achievements = [
  { id: "a1", title: "Aarav won Inter-school Football", detail: "Scored the winning goal in the finals!" },
  { id: "a2", title: "Anya topped her class drawing contest", detail: "Her 'Spring Garden' was the judge's favorite." },
]

export default function AchievementsPage() {
  return (
    <div>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-6 space-y-6">
        <h1 className="text-2xl font-semibold">
          Family <span className="text-rose-600">Achievements</span>
        </h1>
        <div className="grid sm:grid-cols-2 gap-4">
          {achievements.map((a) => (
            <Card key={a.id} className="hover:border-rose-600 transition-colors">
              <CardHeader>
                <CardTitle className="text-balance">{a.title}</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-500">{a.detail}</CardContent>
            </Card>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  )
}
