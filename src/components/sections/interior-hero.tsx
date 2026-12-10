import type { ReactNode } from "react";
import type { IllustrationName } from "@/const/illustrations";
import type { Photo as PhotoData } from "@/types/content";
import { EditorialArtwork } from "@/components/ui/editorial-artwork";
import { Eyebrow } from "@/components/ui/heading";
import { Photo } from "@/components/ui/photo";

export function InteriorHero({ eyebrow, title, description, photo, artwork = "route", children }: {
  eyebrow?: string;
  title: string;
  description?: string;
  photo?: PhotoData;
  artwork?: IllustrationName;
  children?: ReactNode;
}) {
  return (
    <section className="interior-hero">
      <div className={`container ${photo ? "interior-split" : "interior-text-layout"}`}>
        <div className="interior-intro">
          {photo && <EditorialArtwork name={artwork} className="interior-watermark" />}
          <div className="interior-copy" data-motion-hero>
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <h1>{title}</h1>
            {description && <p className="muted">{description}</p>}
            {children}
          </div>
        </div>
        {photo
          ? <Photo photo={photo} sizes="(max-width: 767px) 90vw, 46vw" preload />
          : <EditorialArtwork name={artwork} className="interior-drawing" />}
      </div>
    </section>
  );
}
