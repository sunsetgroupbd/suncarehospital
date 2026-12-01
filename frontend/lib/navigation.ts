/**
 * lib/navigation.ts
 * Route-aware helpers for links shared by the homepage and subpages.
 */

/** Turn an in-page hash into a homepage URL when we are on a subpage. */
export function resolveHref(href: string, pathname: string): string {
  if (!href.startsWith("#")) return href;
  return pathname === "/" ? href : `/${href}`;
}

/** Determine whether a navigation item should be shown as active. */
export function isActiveHref(href: string, pathname: string): boolean {
  if (href === "/") return pathname === "/";
  if (href.startsWith("#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Map homepage section links to their dedicated routes. */
export function sectionRoute(href: string): string {
  const routes: Record<string, string> = {
    "#about": "/about",
    "#departments": "/departments",
    "#facilities": "/departments#facilities",
    "#doctors": "/departments#doctors",
    "#ownership": "/invest",
    "#contact": "/contact",
  };
  return routes[href] ?? href;
}
