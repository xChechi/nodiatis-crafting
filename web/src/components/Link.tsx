import NextLink from "next/link";
import type { ComponentProps } from "react";

/**
 * next/link with prefetching OFF by default.
 *
 * Every item page is statically prerendered, and for static routes Next.js
 * prefetches the whole page + data as soon as a link scrolls into view.
 * Item tables render hundreds of links, so one visit fanned out into dozens
 * of ISR reads — nodiacraft was 74% of the Vercel Hobby ISR quota.
 * Navigation still works client-side; the page is fetched on click instead.
 * Pass prefetch explicitly to opt back in for a specific link.
 */
export default function Link({
  prefetch = false,
  ...props
}: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={prefetch} {...props} />;
}
