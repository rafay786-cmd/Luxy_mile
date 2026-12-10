import type { Photo } from "@/types/content";

export const photos = {
  hero: { src: "/images/bright/terminal-hero.webp", alt: "Transportation professional taking a call in a bright airport atrium" },
  positioning: { src: "/images/bright/shuttle-feature.webp", alt: "A driver welcomes travelers with luggage beside a white shuttle" },
  ads: { src: "/images/bright/airport-arrivals.webp", alt: "Travelers crossing a sunlit airport terminal with their luggage" },
  seo: { src: "/images/bright/hotel-concierge.webp", alt: "Hotel concierge helping a traveler with a mint-green suitcase" },
  websites: { src: "/images/bright/design-desk.webp", alt: "Laptop displaying an abstract blue website layout on a bright desk" },
  local: { src: "/images/bright/city-morning.webp", alt: "Tree-lined city street with a passenger van in the distance" },
  automation: { src: "/images/bright/dispatch-team.webp", alt: "Dispatch coordinator wearing a headset and taking notes" },
  reputation: { src: "/images/bright/guest-feedback.webp", alt: "Guest smiling during a conversation with a hospitality staff member" },
} satisfies Record<string, Photo>;
