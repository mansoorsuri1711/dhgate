import { redirect } from "next/navigation";
import { ROUTES } from "@/lib/siteConfig";

/** Legacy WordPress-style blog index → /blog */
export default function LegacyBlogCategoryPage() {
  redirect(ROUTES.blog);
}
