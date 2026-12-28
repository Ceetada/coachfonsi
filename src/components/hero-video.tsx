import Image from "next/image";
import type { HeroVideoAsset } from "@/content/media";

export function HeroVideo({ asset }: { asset: HeroVideoAsset }) {
  return (
    <div className="media-frame hero-frame hero-video">
      <video
        src={asset.src}
        poster={asset.poster}
        style={{ objectPosition: asset.position }}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
        data-loop-video
        data-loop-image={asset.loopImage}
      />
      <Image src={asset.poster} alt="" fill unoptimized loading="eager" className="loop-cover" data-loop-cover style={{ objectPosition: asset.position }} />
    </div>
  );
}
