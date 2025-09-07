import Image from "next/image"
import Link from "next/link"
import type { Member } from "@/lib/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export function MemberCard({ member, index }: { member: Member; index: number }) {
  const isLeft = index % 2 === 0 // left side if even index

  return (
    <Card className="overflow-hidden shadow-md rounded-xl border border-rose-200 dark:border-rose-800 hover:shadow-lg transition-shadow duration-300 bg-slate-50 dark:bg-slate-900">
      <div
        className={`flex flex-col sm:flex-row items-stretch ${
          isLeft ? "sm:flex-row" : "sm:flex-row-reverse"
        }`}
      >
        {/* Profile Image */}
        <div
          className={`relative w-full sm:w-1/3 h-48 sm:h-auto flex-shrink-0 overflow-hidden ${
            isLeft ? "rounded-r-[50%]" : "rounded-l-[50%]"
          }`}
        >
          <Image
            src={member.avatarUrl || "/placeholder.svg"}
            alt={`${member.name} avatar`}
            fill
            className="object-cover"
          />
        </div>

        {/* Info Section */}
        <div className="flex-1 p-4 sm:p-6 space-y-3 flex flex-col justify-center">
          <CardHeader className="p-0">
            <CardTitle className="text-lg font-semibold text-rose-600">
              {member.name}
            </CardTitle>
            <div className="text-sm text-slate-500">{member.relation}</div>
          </CardHeader>

          <CardContent className="p-0 space-y-3">
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {member.quickInfo || member.bio || "Loved by all."}
            </p>

            {member.hobbies.length > 0 && (
              <div
                className={`flex flex-wrap gap-2 ${
                  isLeft ? "justify-end" : "justify-start"
                }`}
              >
                {member.hobbies.slice(0, 3).map((h) => (
                  <Badge
                    key={h}
                    variant="secondary"
                    className="bg-amber-500/20 text-amber-700 dark:text-amber-400"
                  >
                    {h}
                  </Badge>
                ))}
              </div>
            )}

            <div className={isLeft ? "text-right" : "text-left"}>
              <Link
                className="inline-block text-sm font-medium text-rose-600 hover:underline"
                href={`/members/${member.id}`}
              >
                View profile →
              </Link>
            </div>
          </CardContent>
        </div>
      </div>
    </Card>
  )
}
