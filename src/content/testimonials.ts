import type { ImageAsset } from "./media";

export type Testimonial = {
  id: string;
  screenshot: ImageAsset | null;
  caption?: string;
  clientLabel?: string;
  date?: string;
  description?: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "check-in-1",
    screenshot: {
      src: "/media/testimonials/check-in-1.webp",
      alt: "WhatsApp check-in where a client thanks Coach Fonsi for her guidance and shares progress they have noticed.",
    },
    caption: "A thank-you to Coach Fonsi",
  },
  {
    id: "check-in-2",
    screenshot: {
      src: "/media/testimonials/check-in-2.webp",
      alt: "WhatsApp check-in where a client reports going from 110 kg to 95 kg and Coach Fonsi encourages gradual progress.",
    },
    caption: "Checking in on progress",
  },
  {
    id: "check-in-3",
    screenshot: {
      src: "/media/testimonials/check-in-3.webp",
      alt: "WhatsApp check-in where a client reports being 5 kg down, sleeping better, and feeling more rested.",
    },
    caption: "A milestone worth sharing",
  },
];
