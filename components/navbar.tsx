"use client"

import type React from "react"

import Link from "next/link"
import { useState } from "react"
import { ThemeToggle } from "./theme-toggle"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search, Menu } from "lucide-react"
import { members, calendarEvents } from "@/lib/data"
import { useRouter } from "next/navigation"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { ScrollArea } from "@/components/ui/scroll-area"

// Color system notes:
// Primary: rose-600
// Accent: amber-500
// Neutrals: bg-background, text-foreground, slate-500

export function Navbar() {
  const [query, setQuery] = useState("")
  const router = useRouter()

  const memberMatches = members.filter((m) => m.name.toLowerCase().includes(query.toLowerCase()))
  const eventMatches = calendarEvents.filter((e) => e.title.toLowerCase().includes(query.toLowerCase()))

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (memberMatches[0]) {
      router.push(`/members/${memberMatches[0].id}`)
      setQuery("")
      return
    }
    if (eventMatches[0]) {
      router.push(`/calendar`)
      setQuery("")
      return
    }
  }

  const NavLinks = () => (
    <nav className="flex flex-col md:flex-row gap-3 md:gap-6">
      {/* <Link className="text-sm md:text-base hover:text-rose-600" href="/">
        Home
      </Link> */}
      <Link className="text-sm md:text-base hover:text-rose-600" href="/tree">
        Family Tree
      </Link>
      <Link className="text-sm md:text-base hover:text-rose-600" href="/gallery">
        Gallery
      </Link>
      <Link className="text-sm md:text-base hover:text-rose-600" href="/calendar">
        Calendar
      </Link>
      <Link className="text-sm md:text-base hover:text-rose-600" href="/memories">
        Memories
      </Link>
      {/* <Link className="text-sm md:text-base hover:text-rose-600" href="/recipes">
        Recipes
      </Link> */}
      {/* <Link className="text-sm md:text-base hover:text-rose-600" href="/achievements">
        Achievements
      </Link> */}
    </nav>
  )

  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Sheet>
            <SheetTrigger className="md:hidden">
              <Menu className="size-6" />
            </SheetTrigger>
            <SheetContent side="left" className="w-72">
              <div className="mb-4 font-semibold text-rose-600">Our Family</div>
              <ScrollArea className="h-[80vh] pr-4">
                <NavLinks />
              </ScrollArea>
            </SheetContent>
          </Sheet>
          <Link href="/" className="font-semibold text-lg text-pretty">
            <span className="text-rose-600">Our</span> Family
          </Link>
          <div className="hidden md:flex">
            <NavLinks />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <form onSubmit={handleSubmit} className="hidden md:flex items-center gap-2">
            <div className="relative">
              <Search className="size-4 absolute left-2 top-1/2 -translate-y-1/2 text-slate-500" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search members or events"
                className="pl-8 w-64"
              />
            </div>
            <Button type="submit" className="bg-rose-600 text-white hover:bg-rose-700">
              Search
            </Button>
          </form>
          <ThemeToggle />
        </div>
      </div>
      {/* Mobile search */}
      <div className="md:hidden border-t px-4 py-2">
        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="size-4 absolute left-2 top-1/2 -translate-y-1/2 text-slate-500" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search members or events"
              className="pl-8"
            />
          </div>
          <Button type="submit" size="sm" className="bg-rose-600 text-white hover:bg-rose-700">
            Go
          </Button>
        </form>
      </div>
    </header>
  )
}
