
export interface ProjectCategory {
  id: string;
  name: string;
  slug: string;
}

export interface ProjectTechnology {
  id: string;
  name: string;
}

export interface ProjectGalleryImage {
  id: string;
  image_path: string;
  alt_text: string;
  display_order: number;
}

export interface PortfolioProject {
  id: string;
  title: string;
  slug: string;
  short_description: string;
  overview: string | null;
  challenge: string | null;
  solution: string | null;
  results: string | null;
  cover_image_path: string | null;
  live_url: string | null;
  case_study_url: string | null;
  featured: boolean;
  status: "draft" | "published";
  seo_title: string | null;
  seo_description: string | null;
  created_at: string;
  updated_at: string;

  category: ProjectCategory | null;
  project_technologies: {
    technology: ProjectTechnology | null;
  }[];
  project_gallery: ProjectGalleryImage[];
}

export interface PortfolioCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
}
