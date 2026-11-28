import type { StaticImageData } from "next/image";

export type ContentMediaData = {
  eyebrow?: string;
  heading: string;
  headingHighlight?: string;
  description?: string;
  image: string | StaticImageData;
  imageAlt?: string;
  imagePosition?: "left" | "right";
  button?: {
    label: string;
    href: string;
    target?: string;
  };
};
