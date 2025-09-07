import Image from "next/image"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ProfileGallery } from "@/components/profile-gallery"
import { getMemberById, albums } from "@/lib/data"

type Props = { params: { id: string } }

export default function MemberProfilePage({ params }: Props) {
  const member = getMemberById(params.id)
  if (!member) return notFound()

  const personalPhotos = albums.flatMap((a) => a.photos.filter((p) => p.taggedMemberIds.includes(member.id)))

  return (
    <div>
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-6 space-y-8">
        <section className="grid md:grid-cols-[200px,1fr] gap-6 items-start">
          <div className="relative h-48 w-48 rounded-xl overflow-hidden mx-auto md:mx-0">
            <Image
              src={member.avatarUrl || "/placeholder.svg"}
              alt={`${member.name} profile photo`}
              fill
              className="object-cover"
            />
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-semibold">
              <span className="text-rose-600">{member.name}</span>
            </h1>
            <div className="text-sm text-slate-500">{member.relation}</div>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-1 text-sm">
              <div>
                <span className="font-medium">Birth date:</span> {new Date(member.birthDate).toDateString()}
              </div>
              <div>
                <span className="font-medium">Age:</span> {member.age}
              </div>
              <div>
                <span className="font-medium">Height:</span> {member.height}
              </div>
              <div>
                <span className="font-medium">Occupation:</span> {member.occupation}
              </div>
            </div>
            {member.bio && <p className="text-pretty">{member.bio}</p>}
            <div className="text-sm">
              <span className="font-medium">Hobbies:</span> {member.hobbies.join(", ")}
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-xl font-semibold">Personal Gallery</h2>
          {personalPhotos.length > 0 ? (
            <ProfileGallery photos={personalPhotos} />
          ) : (
            <div className="text-sm text-slate-500">No photos tagged yet.</div>
          )}
        </section>
      </main>
      <Footer />
    </div>
  )
}
