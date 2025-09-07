// Sample mock data for the app
import type { Album, CalendarEvent, Member, Memory, TreeNode } from "./types"

export const members: Member[] = [
  {
    id: "1",
    name: "Mr. Kandha Maharana",
    relation: "Father",
    birthDate: "1968-05-30",
    age: 59,
    height: "5'9\"",
    occupation: "HAL Employee (Clerk)",
    hobbies: ["Cycling", "DIY", "Radio", "Gardening", "Cooking"],
    avatarUrl: "/thoughtful-father.png",
    quickInfo: "The calm problem solver.",
  },
   {
    id: "2",
    name: "Mrs. Kamini Maharana",
    relation: "Mother",
    birthDate: "1975-11-25",
    age: 52,
    height: "5'",
    occupation: "Home Maker",
    hobbies: ["Rangoli", "Photography", "Gardening", "Cooking"],
    avatarUrl: "/mother-portrait.png",
    quickInfo: "Finds beauty in the everyday.",
  },
  {
    id: "3",
    name: "Mr. Jagannath Prasad Maharana",
    relation: "Son",
    birthDate: "1996-08-20",
    age: 28,
    height: "5'8\"",
    occupation: "Mechanical Engineer",
    hobbies: ["Biking", "Drawing", "Cooking"],
    avatarUrl: "/son-portrait.png",
    quickInfo: "The curious explorer.",
  },
  {
    id: "4",
    name: "Ms. Dharitri Maharana",
    relation: "Daughter",
    birthDate: "2001-07-14",
    age: 24,
    height: "5'4\"",
    occupation: "Software Engineer",
    hobbies: ["Dance", "painting", "crafts", "Cooking"],
    avatarUrl: "/daughter-portrait.png",
    quickInfo: "Spreads sunshine wherever she goes.",
  },
]

export const familyTree: TreeNode = {
  memberId: "1",
  children: [
    {
      memberId: "2",
      children: [{ memberId: "1", children: [{ memberId: "3" }, { memberId: "4" }] }, { memberId: "2" }],
    },
  ],
}

export const albums: Album[] = [
  {
    id: "alb1",
    title: "Hill Station Trip",
    category: "trip",
    coverUrl: "/hill-trip-family.png",
    photos: [
      { id: "p1", url: "/mountain-family-photo.png", caption: "Summit smiles", taggedMemberIds: ["3", "4", "5", "6"] },
      { id: "p2", url: "/campfire-night.png", caption: "Cozy campfire", taggedMemberIds: ["1", "2", "3", "4"] },
    ],
  },
  {
    id: "alb2",
    title: "Diwali 2024",
    category: "festival",
    coverUrl: "/diwali-celebration.png",
    photos: [
      {
        id: "p3",
        url: "/diya-family-photo.png",
        caption: "Lights and laughter",
        taggedMemberIds: ["1", "2", "3", "4", "5", "6"],
      },
    ],
  },
  {
    id: "alb3",
    title: "Aarav's Birthday",
    category: "birthday",
    coverUrl: "/boy-birthday-party.png",
    photos: [
      { id: "p4", url: "/birthday-cake-boy.png", caption: "Make a wish!", taggedMemberIds: ["5", "3", "4"] },
    ],
  },
]

export const calendarEvents: CalendarEvent[] = [
  { id: "e1", title: "Anita's Birthday", date: "2025-03-12", type: "birthday", memberIds: ["1"] },
  { id: "e2", title: "Ravi & Anita Anniversary", date: "2025-10-08", type: "anniversary", memberIds: ["1", "2"] },
  { id: "e3", title: "Family Picnic", date: "2025-09-15", type: "function" },
]

export const memories: Memory[] = [
  {
    id: "m1",
    date: "2024-11-12",
    title: "Diwali Night",
    description: "We decorated the house and shared sweets.",
    mediaType: "photo",
    imageUrl: "/diwali-lights-home.png",
    memberIds: ["1", "2", "3", "4", "5", "6"],
  },
  {
    id: "m2",
    date: "2024-06-05",
    title: "Hill Trek",
    description: "First trek together, unforgettable views.",
    mediaType: "photo",
    imageUrl: "/family-trek-view.png",
    memberIds: ["3", "4", "5", "6"],
  },
  {
    id: "m3",
    date: "2025-02-14",
    title: "Anya's Dance Recital",
    description: "She danced beautifully on stage!",
    mediaType: "note",
    note: "Proud moment for everyone.",
    memberIds: ["6", "3", "4"],
  },
]

export function getMemberById(id: string) {
  return members.find((m) => m.id === id)
}
