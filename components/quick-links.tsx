import Link from "next/link"
import { Card } from "@/components/ui/card"
import { CalendarDays, Images, GitBranch } from "lucide-react"

const items = [
  { href: "/tree", label: "Family Tree", icon: GitBranch, desc: "Explore our roots and branches." },
  { href: "/calendar", label: "Calendar", icon: CalendarDays, desc: "Birthdays, anniversaries, and more." },
  { href: "/gallery", label: "Gallery", icon: Images, desc: "Trips, festivals, and family moments." },
]

export function QuickLinks() {
  return (
    <div className="grid sm:grid-cols-3 gap-4">
      {items.map(({ href, label, icon: Icon, desc }) => (
        <Link key={href} href={href}>
          <Card className="p-4 hover:border-rose-600 transition-colors">
            <div className="flex items-start gap-3">
              <Icon className="size-5 text-rose-600 mt-0.5" />
              <div>
                <div className="font-medium">{label}</div>
                <div className="text-sm text-slate-500">{desc}</div>
              </div>
            </div>
          </Card>
        </Link>
      ))}
    </div>
  )
}
