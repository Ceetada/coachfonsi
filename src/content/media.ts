export type ImageAsset = {
  src: `/media/${string}`;
  alt: string;
  position?: string;
};

export type VideoAsset = {
  sources: { src: `/media/${string}`; type: "video/mp4" | "video/webm" }[];
  label: string;
  poster?: ImageAsset;
  loopImage?: `/media/${string}.webp`;
  captions?: `/media/${string}`;
};

export type MediaAsset = ImageAsset | VideoAsset;

export type HeroVideoAsset = {
  src: `/media/${string}.mp4`;
  poster: `/media/${string}`;
  loopImage: `/media/${string}.webp`;
  position?: string;
};

export type Transformation = {
  id: string;
  name?: string;
  before: MediaAsset | null;
  after: MediaAsset | null;
  video: VideoAsset | null;
  description?: string;
  timeframe?: string;
  quote?: string;
  outcome?: string;
};

export const media: {
  heroPortrait: ImageAsset | null;
  heroVideo: HeroVideoAsset | null;
  aboutPortrait: ImageAsset | null;
  beforePortrait: ImageAsset | null;
  afterPortrait: ImageAsset | null;
  finalVideo: VideoAsset;
  clientTransformations: Transformation[];
} = {
  heroPortrait: null,
  heroVideo: {
    src: "/media/coach/fonsi-hero.mp4",
    poster: "/media/coach/fonsi-hero-poster.webp",
    loopImage: "/media/coach/fonsi-hero-loop.webp",
    position: "50% 68%",
  },
  aboutPortrait: {
    src: "/media/coach/fonsi-about.webp",
    alt: "Sifon Etim seated outdoors in a red dress",
    position: "50% 92%",
  },
  beforePortrait: {
    src: "/media/coach/fonsi-journey-before.webp",
    alt: "Coach Fonsi in a red shirt holding a cup indoors",
    position: "50% 75%",
  },
  afterPortrait: {
    src: "/media/coach/fonsi-journey-after.webp",
    alt: "Coach Fonsi in a pink shirt and headphones beside a tree",
    position: "50% 100%",
  },
  finalVideo: {
    sources: [{ src: "/media/coach/fonsi-contact-v3.mp4", type: "video/mp4" }],
    loopImage: "/media/coach/fonsi-contact-loop.webp",
    label: "Fitness journey and workout montage",
    poster: {
      src: "/media/coach/fonsi-contact-v3-poster.webp",
      alt: "Coach Fonsi taking a mirror selfie",
    },
  },
  clientTransformations: [
    {
      id: "client-01",
      before: {
        src: "/media/transformations/client-01-before.webp",
        alt: "Client posing in glasses and a patterned outfit",
        position: "50% 60%",
      },
      after: {
        src: "/media/transformations/client-01-after.webp",
        alt: "Client in blue workout clothes reaching overhead while balancing on one leg",
        position: "50% 12%",
      },
      video: null,
    },
    {
      id: "client-02",
      before: null,
      after: null,
      video: {
        sources: [{ src: "/media/transformations/client-02.mp4", type: "video/mp4" }],
        label: "Client progress video collage",
        poster: {
          src: "/media/transformations/client-02-poster.webp",
          alt: "Still from the client progress video collage",
        },
      },
    },
    {
      id: "client-03",
      before: null,
      after: null,
      video: {
        sources: [{ src: "/media/transformations/client-03.mp4", type: "video/mp4" }],
        label: "Second client progress video collage",
        poster: {
          src: "/media/transformations/client-03-poster.webp",
          alt: "Still from the second client progress video collage",
        },
      },
    },
    {
      id: "client-04",
      before: null,
      after: null,
      video: {
        sources: [{ src: "/media/transformations/client-04.mp4", type: "video/mp4" }],
        label: "Third client progress video collage",
        poster: {
          src: "/media/transformations/client-04-poster.webp",
          alt: "Still from the third client progress video collage",
        },
      },
    },
  ],
};
