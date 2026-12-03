import Link from "next/link";
import Image from "next/image";
import { bedsLabel, type Space } from "@/content/spaces";
import { SpaceArt, SpaceBird } from "./Art";

export function SpaceCover({ space, priority, seed = 1 }: { space: Space; priority?: boolean; seed?: number }) {
  if (space.photos[0]) {
    return (
      <Image
        src={space.photos[0].src}
        alt={space.photos[0].alt}
        fill
        sizes="(max-width: 760px) 100vw, 33vw"
        priority={priority}
        className="cover-img"
      />
    );
  }
  return <SpaceArt art={space.art} seed={seed} />;
}

export function SpaceCard({ space, index = 0, wide }: { space: Space; index?: number; wide?: boolean }) {
  return (
    <Link href={`/spaces/${space.slug}`} className={`space-card${wide ? " space-card--wide" : ""}`}>
      <div className="space-card__media">
        <SpaceCover space={space} seed={index + 1} />
        {space.sample && <span className="tag tag--sample">Sample listing</span>}
        <span className="tag tag--status">{space.available}</span>
      </div>
      <div className="space-card__body">
        <p className="eyebrow">
          {space.neighborhood} · {space.kind}
        </p>
        <div className="space-card__title">
          <h3>{space.name}</h3>
          {space.bird && <SpaceBird bird={space.bird} />}
        </div>
        <p className="space-card__meta">{bedsLabel(space)}</p>
        <p className="space-card__summary">{space.summary}</p>
        <p className="space-card__foot">
          <span>{space.monthlyFrom ? `From $${space.monthlyFrom.toLocaleString()}/mo` : "Ask for monthly rate"}</span>
          <span className="arrow" aria-hidden="true">
            →
          </span>
        </p>
      </div>
    </Link>
  );
}
