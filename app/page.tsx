import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Slideshow } from "@/components/slideshow"
import { MemberCard } from "@/components/member-card"
import { QuickLinks } from "@/components/quick-links"
import { members } from "@/lib/data"

export default function HomePage() {
  const heroImages = [
    { url: "/family-hug-living-room.png", alt: "Together at home" },
    { url: "/family-picnic-park.png", alt: "Picnic at the park" },
    { url: "/festival-celebration-family.png", alt: "Festival lights and smiles" },
  ]

  return (
    <div>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-6 space-y-10">
        <section className="space-y-3">
          <h1 className="text-2xl md:text-3xl font-semibold text-balance">
            Welcome to <span className="text-rose-600">Our Family</span> — a cozy place for memories, milestones, and
            love.
          </h1>
          <Slideshow images={heroImages} />
        </section>

        {/* <section className="space-y-4">
          <h2 className="text-xl font-semibold">Meet the Family</h2>
          <div className="flex flex-col gap-6">
            {members.map((m, index) => (
              <MemberCard key={index} member={m} index={index} />
            ))}
          </div>
        </section> */}

        <section className="space-y-4">
  <h2 className="text-xl font-semibold">Family Members</h2>
  <div className="relative flex flex-col items-center">
    {/* Vertical timeline line */}
    <div className="absolute left-1/2 top-0 h-full w-1 bg-rose-600/40 -translate-x-1/2"></div>

    {members.map((m, index) => (
      <div
        key={m.id}
        className={`relative w-full md:w-1/2 mb-4 ${
          index % 2 === 0 ? "self-start pr-8 text-right" : "self-end pl-8 text-left"
        }`}
      >
        {/* Circle dot on the line */}
        {/* <span className="absolute top-6 left-1/2 -translate-x-1/2 w-4 h-4 bg-rose-600 rounded-full border-2 border-black"></span> */}

        <MemberCard member={m} index={index} />
      </div>
    ))}
  </div>
</section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold">Quick Links</h2>
          <QuickLinks />
        </section>
      </main>
      <Footer />
    </div>
  )
}
