/** Origin of the public website, for sitemap, robots and canonical links. */
export function publicSiteOrigin(env: Record<string, string | undefined> = process.env) {
  if (env.NEXT_PUBLIC_SITE_URL) return env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "");
  if (env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:5173";
}

/** Pages anyone can read without signing in. Listed in the sitemap. */
export const publicPages = ["/", "/demo", "/help", "/privacy", "/signup", "/login"];
