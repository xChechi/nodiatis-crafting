// The one canonical origin of the site. The apex nodiacraft.com redirects here
// (Vercel domain setting) and the old nodiatis-crafting.vercel.app address
// redirects here from next.config.ts, so crawlers only ever index one copy.
export const SITE = "https://www.nodiacraft.com";
export const SITE_HOST = "www.nodiacraft.com";
export const LEGACY_HOST = "nodiatis-crafting.vercel.app";
