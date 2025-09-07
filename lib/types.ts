// Types for the family app

export type Member = {
  id: string
  name: string
  relation: string
  birthDate: string // ISO date
  age: number
  height: string
  occupation: string
  hobbies: string[]
  avatarUrl: string
  quickInfo?: string
  bio?: string
}

export type TreeNode = {
  memberId: string
  children?: TreeNode[]
}

export type Photo = {
  id: string
  url: string
  caption?: string
  taggedMemberIds: string[]
}

export type AlbumCategory = "trip" | "festival" | "birthday" | "function"

export type Album = {
  id: string
  title: string
  category: AlbumCategory
  coverUrl: string
  photos: Photo[]
}

export type EventType = "birthday" | "anniversary" | "function" | "other"

export type CalendarEvent = {
  id: string
  title: string
  date: string // ISO date
  type: EventType
  memberIds?: string[]
  notes?: string
}

export type Memory = {
  id: string
  date: string // ISO date
  title: string
  description?: string
  mediaType: "photo" | "video" | "note"
  imageUrl?: string
  videoUrl?: string
  note?: string
  memberIds?: string[]
}
