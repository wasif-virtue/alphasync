
import { createClient } from "@/lib/supabase/server";

import type {
  PortfolioCategory,
  PortfolioProject
} from "@/lib/portfolio/types";

const PROJECT_SELECT = `
  id,
  title,
  slug,
  short_description,
  overview,
  challenge,
  solution,
  results,
  cover_image_path,
  live_url,
  case_study_url,
  featured,
  status,
  seo_title,
  seo_description,
  created_at,
  updated_at,
  category:project_categories (
    id,
    name,
    slug
  ),
  project_technologies (
    technology:technologies (
      id,
      name
    )
  ),
  project_gallery (
    id,
    image_path,
    alt_text,
    display_order
  )
`;

export async function getPublishedProjects(): Promise<PortfolioProject[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("projects")
    .select(PROJECT_SELECT)
    .eq("status", "published")
    .order("created_at", { ascending: false })
    .order("display_order", {
      referencedTable: "project_gallery",
      ascending: true
    });

  if (error) {
    console.error("Failed to fetch portfolio projects:", error.message);
    throw new Error("Unable to load portfolio projects.");
  }

  return (data ?? []) as unknown as PortfolioProject[];
}

export async function getFeaturedProjects(): Promise<PortfolioProject[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("projects")
    .select(PROJECT_SELECT)
    .eq("status", "published")
    .eq("featured", true)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Failed to fetch featured projects:", error.message);
    throw new Error("Unable to load featured projects.");
  }

  return (data ?? []) as unknown as PortfolioProject[];
}

export async function getPublishedProjectBySlug(
  slug: string
): Promise<PortfolioProject | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("projects")
    .select(PROJECT_SELECT)
    .eq("slug", slug)
    .eq("status", "published")
    .maybeSingle();

  if (error) {
    console.error("Failed to fetch project:", error.message);
    throw new Error("Unable to load this project.");
  }

  return data as unknown as PortfolioProject | null;
}

export async function getPublishedCategories(): Promise<PortfolioCategory[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("project_categories")
    .select("id, name, slug, description")
    .order("name", { ascending: true });

  if (error) {
    console.error("Failed to fetch portfolio categories:", error.message);
    throw new Error("Unable to load portfolio categories.");
  }

  return (data ?? []) as PortfolioCategory[];
}
