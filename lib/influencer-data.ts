export interface Influencer {
  id: string
  name: string
  handle: string
  platform: "instagram" | "youtube" | "tiktok"
  followers: string
  image: string
  carPurchased: {
    make: string
    model: string
    year: number
    image: string
  }
  testimonial: string
  verified: boolean
  category: "musician" | "actor" | "athlete" | "content-creator" | "entrepreneur"
}

export const influencers: Influencer[] = [
  {
    id: "1",
    name: "Marcus Johnson",
    handle: "@marcusjmusic",
    platform: "instagram",
    followers: "2.3M",
    image: "/marcus-johnson-profile.png",
    carPurchased: {
      make: "Lamborghini",
      model: "Huracán EVO",
      year: 2024,
      image: "/lamborghini-huracan-evo.png",
    },
    testimonial:
      "JeffWorldwide_ delivered beyond expectations. The service was impeccable, and my Huracán is absolutely perfect. This is where luxury meets excellence.",
    verified: true,
    category: "musician",
  },
  {
    id: "2",
    name: "Sophia Chen",
    handle: "@sophiachen",
    platform: "instagram",
    followers: "1.8M",
    image: "/sophia-chen-profile.png",
    carPurchased: {
      make: "Ferrari",
      model: "SF90 Stradale",
      year: 2024,
      image: "/ferrari-sf90-stradale-red.png",
    },
    testimonial:
      "From the moment I walked in, I knew I was in the right place. The team at JeffWorldwide_ understands luxury and delivers it flawlessly.",
    verified: true,
    category: "content-creator",
  },
  {
    id: "3",
    name: "David Rodriguez",
    handle: "@davidr_athlete",
    platform: "instagram",
    followers: "3.1M",
    image: "/david-rodriguez-profile.png",
    carPurchased: {
      make: "McLaren",
      model: "720S",
      year: 2023,
      image: "/mclaren-720s-orange.png",
    },
    testimonial:
      "Performance on and off the field matters to me. My McLaren from JeffWorldwide_ delivers the same excellence I demand in everything I do.",
    verified: true,
    category: "athlete",
  },
  {
    id: "4",
    name: "Isabella Martinez",
    handle: "@bellamart",
    platform: "instagram",
    followers: "4.2M",
    image: "/isabella-martinez-profile.png",
    carPurchased: {
      make: "Aston Martin",
      model: "DBS Superleggera",
      year: 2023,
      image: "/aston-martin-dbs-superleggera-black.png",
    },
    testimonial:
      "Elegance, power, and sophistication - everything I look for in a car. JeffWorldwide_ made my dream car a reality with unmatched service.",
    verified: true,
    category: "actor",
  },
  {
    id: "5",
    name: "Alex Thompson",
    handle: "@alexthompsontech",
    platform: "youtube",
    followers: "1.5M",
    image: "/alex-thompson-profile.png",
    carPurchased: {
      make: "Porsche",
      model: "911 Turbo S",
      year: 2024,
      image: "/placeholder-0bsgs.png",
    },
    testimonial:
      "Innovation meets tradition with my Porsche. JeffWorldwide_ understands that true luxury is in the details and the experience.",
    verified: true,
    category: "entrepreneur",
  },
  {
    id: "6",
    name: "Maya Patel",
    handle: "@mayapatel",
    platform: "tiktok",
    followers: "2.7M",
    image: "/maya-patel-profile.png",
    carPurchased: {
      make: "Bugatti",
      model: "Chiron",
      year: 2023,
      image: "/blue-bugatti-chiron.png",
    },
    testimonial:
      "When you want the absolute best, there's only one choice. JeffWorldwide_ delivered my Chiron with the white-glove service I expected.",
    verified: true,
    category: "content-creator",
  },
]

export const categories = Array.from(new Set(influencers.map((inf) => inf.category)))
