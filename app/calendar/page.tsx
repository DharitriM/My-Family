"use client"

import { useMemo, useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { calendarEvents as initial } from "@/lib/data"
import type { CalendarEvent } from "@/lib/types"
import { AddEventForm } from "@/components/add-event-form"
import { Card } from "@/components/ui/card"

function getMonthMatrix(date: Date) {
  const start = new Date(date.getFullYear(), date.getMonth(), 1)
  const end = new Date(date.getFullYear(), date.getMonth() + 1, 0)
  const startDay = start.getDay() // 0 Sun - 6 Sat
  const daysInMonth = end.getDate()
  const weeks: (Date | null)[][] = []
  let week: (Date | null)[] = Array(startDay).fill(null)
  for (let d = 1; d <= daysInMonth; d++) {
    week.push(new Date(date.getFullYear(), date.getMonth(), d))
    if (week.length === 7) {
      weeks.push(week)
      week = []
    }
  }
  if (week.length) {
    while (week.length < 7) week.push(null)
    weeks.push(week)
  }
  return weeks
}

export default function CalendarPage() {
  const [events, setEvents] = useState<CalendarEvent[]>(initial)
  const [month, setMonth] = useState(new Date())
  const matrix = useMemo(() => getMonthMatrix(month), [month])

  function addEvent(e: CalendarEvent) {
    setEvents((arr) => [...arr, e])
  }

  const monthLabel = month.toLocaleString(undefined, { month: "long", year: "numeric" })
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]

  return (
    <div>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-6 space-y-6">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl font-semibold">
            Family <span className="text-rose-600">Calendar</span>
          </h1>
          <div className="ml-auto flex items-center gap-2">
            <button
              onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))}
              className="px-3 py-1 rounded border hover:border-rose-600"
            >
              Prev
            </button>
            <div className="text-sm">{monthLabel}</div>
            <button
              onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}
              className="px-3 py-1 rounded border hover:border-rose-600"
            >
              Next
            </button>
          </div>
        </div>

        <section className="grid md:grid-cols-[1.5fr,1fr] gap-6">
          <Card className="p-4">
            <div className="grid grid-cols-7 text-center text-xs text-slate-500 pb-2">
              {weekdays.map((d) => (
                <div key={d}>{d}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-2">
              {matrix.map((week, wi) =>
                week.map((day, di) => {
                  const iso = day ? day.toISOString().slice(0, 10) : ""
                  const dayEvents = events.filter((e) => e.date === iso)
                  return (
                    <div key={`${wi}-${di}`} className="border rounded min-h-20 p-2">
                      <div className="text-xs font-medium">{day?.getDate() || ""}</div>
                      <div className="mt-1 flex flex-col gap-1">
                        {dayEvents.map((ev) => (
                          <div
                            key={ev.id}
                            className="text-[11px] px-1 py-0.5 rounded bg-rose-600/10 text-rose-700 dark:text-rose-300"
                          >
                            {ev.title}
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                }),
              )}
            </div>
          </Card>

          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Upcoming</h2>
            <div className="space-y-2">
              {events
                .slice()
                .sort((a, b) => a.date.localeCompare(b.date))
                .slice(0, 8)
                .map((ev) => (
                  <div key={ev.id} className="flex items-center justify-between border rounded px-3 py-2">
                    <div>
                      <div className="text-sm font-medium">{ev.title}</div>
                      <div className="text-xs text-slate-500">{new Date(ev.date).toDateString()}</div>
                    </div>
                    <span className="text-xs px-2 py-0.5 rounded-full border">{ev.type}</span>
                  </div>
                ))}
            </div>

            <h2 className="text-lg font-semibold">Add new event</h2>
            <AddEventForm onAdd={addEvent} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
