"use client"

import type React from "react"

import { useState } from "react"
import type { CalendarEvent, EventType } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function AddEventForm({ onAdd }: { onAdd: (e: CalendarEvent) => void }) {
  const [title, setTitle] = useState("")
  const [date, setDate] = useState("")
  const [type, setType] = useState<EventType>("other")

  function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!title || !date) return
    onAdd({
      id: crypto.randomUUID(),
      title,
      date,
      type,
    })
    setTitle("")
    setDate("")
    setType("other")
  }

  return (
    <form onSubmit={submit} className="grid gap-3 p-4 border rounded-md">
      <div className="grid gap-1.5">
        <Label htmlFor="title">Title</Label>
        <Input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., Family Reunion Dinner"
        />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="date">Date</Label>
        <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      </div>
      <div className="grid gap-1.5">
        <Label>Type</Label>
        <Select value={type} onValueChange={(v) => setType(v as EventType)}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="birthday">Birthday</SelectItem>
            <SelectItem value="anniversary">Anniversary</SelectItem>
            <SelectItem value="function">Function</SelectItem>
            <SelectItem value="other">Other</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <Button type="submit" className="bg-rose-600 text-white hover:bg-rose-700">
        Add Event
      </Button>
    </form>
  )
}
