export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: string;
  shutterSpeed?: string;
  aperture?: string;
  focalLength?: string;
  location?: string;
  aspect: string; // e.g., 'aspect-video', 'aspect-[3/4]', 'aspect-square'
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  src: string;
  description: string;
  details: string[];
}

export interface CampaignMood {
  id: string;
  title: string;
  category: string;
  src: string;
  quote?: string;
  tags: string[];
}
