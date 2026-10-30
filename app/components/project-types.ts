export type Project = {
  name: string;
  context: string;
  description: string;
  stack: string[];
  access: string;
  category: "web" | "ai" | "academic";
  href?: string;
  liveHref?: string;
  detailsHref?: string;
  image?: string;
  imageAlt?: string;
  imageCover?: boolean;
  featured?: boolean;
};
