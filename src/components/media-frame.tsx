import Image from "next/image";
import type { MediaAsset } from "@/content/media";

export function MediaFrame({
  asset, className = "", sizes = "(max-width: 700px) 90vw, 38vw", priority = false, contain = false, autoplayLoop = false,
}: {
  asset: MediaAsset | null;
  className?: string;
  sizes?: string;
  priority?: boolean;
  contain?: boolean;
  autoplayLoop?: boolean;
}) {
  const frameClass = `media-frame ${className}${contain ? " media-contain" : ""}`;

  if (!asset) return <div className={`${frameClass} media-empty`} aria-hidden="true" />;

  if ("sources" in asset) {
    return (
      <div className={frameClass}>
        <video
          aria-label={asset.label}
          controls={!autoplayLoop}
          autoPlay={autoplayLoop}
          muted={autoplayLoop}
          loop={autoplayLoop}
          playsInline
          preload="none"
          poster={autoplayLoop ? undefined : asset.poster?.src}
          data-loop-video={autoplayLoop ? "" : undefined}
          data-video-poster={autoplayLoop ? asset.poster?.src : undefined}
          data-loop-image={autoplayLoop ? asset.loopImage : undefined}
        >
          {asset.sources.map(({ src, type }) => <source key={src} type={type} src={autoplayLoop ? undefined : src} data-video-src={autoplayLoop ? src : undefined} />)}
          {asset.captions ? <track kind="captions" label="English" srcLang="en" src={asset.captions} /> : null}
          Your browser cannot play this video.
        </video>
        {autoplayLoop && asset.loopImage && asset.poster ? (
          <Image src={asset.poster.src} alt={asset.label} fill unoptimized className="loop-cover" data-loop-cover />
        ) : null}
      </div>
    );
  }

  return (
    <div className={frameClass}>
      <Image src={asset.src} alt={asset.alt} fill sizes={sizes} preload={priority} style={{ objectPosition: asset.position }} />
    </div>
  );
}
