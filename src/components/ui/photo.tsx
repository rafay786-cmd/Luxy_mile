import Image from "next/image";
import type { Photo as PhotoData } from "@/types/content";

export function Photo({ photo, className = "", sizes, preload = false, decorative = false }: {
  photo: PhotoData;
  className?: string;
  sizes: string;
  preload?: boolean;
  decorative?: boolean;
}) {
  return <div className={`photo ${className}`} data-motion-hero-image={preload ? "" : undefined}><Image src={photo.src} alt={decorative ? "" : photo.alt} fill sizes={sizes} preload={preload} /></div>;
}
