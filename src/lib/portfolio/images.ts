
import { createClient } from "@/lib/supabase/server";

export async function getPortfolioImageUrl(
  imagePath: string | null
): Promise<string | null> {
  if (!imagePath) {
    return null;
  }

  const supabase = await createClient();

  const { data } = supabase.storage
    .from("portfolio-images")
    .getPublicUrl(imagePath);

  return data.publicUrl;
}
