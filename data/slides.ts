export interface SlideData {
  id: number;
  bg: string;
  model: string;
  logo: string;
  title: string;
  subtitle: string;
  cta: string;
  accent: string;
}

export const slides: SlideData[] = [
  {
    id: 0,
    bg: "/images/1b.png",
    model: "/images/1m.png",
    logo: "/images/1l.png",
    title: "Ethereal Grace",
    subtitle: "Where silence meets the art of movement",
    cta: "Discover",
    accent: "#c9a96e",
  },
  {
    id: 1,
    bg: "/images/2b.png",
    model: "/images/2m.png",
    logo: "/images/2l.png",
    title: "Velvet Dusk",
    subtitle: "A study in shadow and luminance",
    cta: "Explore",
    accent: "#8b6f8e",
  },
  {
    id: 2,
    bg: "/images/3b.png",
    model: "/images/3m.png",
    logo: "/images/3l.png",
    title: "Ivory Bloom",
    subtitle: "Refined elegance for the modern muse",
    cta: "View Collection",
    accent: "#a3886a",
  },
  {
    id: 3,
    bg: "/images/4b.png",
    model: "/images/4m.png",
    logo: "/images/4l.png",
    title: "Obsidian Noir",
    subtitle: "Bold contrasts, timeless allure",
    cta: "Experience",
    accent: "#3d3d3d",
  },
  {
    id: 4,
    bg: "/images/5b.png",
    model: "/images/5m.png",
    logo: "/images/5l.png",
    title: "Golden Hour",
    subtitle: "Warmth woven into every silhouette",
    cta: "Unveil",
    accent: "#b8965a",
  },
];
