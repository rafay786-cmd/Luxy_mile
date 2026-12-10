import Image from "next/image";
import { illustrations, type IllustrationName } from "@/const/illustrations";

export function EditorialArtwork({ name, className }: { name: IllustrationName; className: string }) {
  return <Image src={illustrations[name]} alt="" aria-hidden className={`editorial-artwork ${className}`} unoptimized />;
}
