/**
 * Which menu a visitor used to reach the page they are now on.
 *
 * A page can be listed in two menus at once — Well-being and SEEL sit under
 * both Academics and Life @KWS — and the "Explore …" strip at the foot of the
 * page should offer back the section they were browsing. The previous URL
 * can't answer that: either menu is reachable from any page, so a visitor who
 * clicks Academics > SEEL from the gallery came *from* Life @KWS but is asking
 * for Academics.
 *
 * So the menu says so outright. The clicked column stores its section id here,
 * and ExploreLinks takes it once the new route has settled. Deliberately a
 * plain module variable rather than state or a URL parameter: nothing renders
 * from it directly, it must survive a navigation the router owns, and it has no
 * business showing up in the address bar.
 */
let pending: string | null = null;

/** Called by a menu column when a link inside it is clicked. */
export function setExploreOrigin(sectionId: string) {
  pending = sectionId;
}

/**
 * Reads the stored section and clears it, so one menu click colours exactly one
 * navigation — a later back button or in-page link falls back to the previous
 * URL instead of inheriting a stale menu.
 */
export function takeExploreOrigin() {
  const sectionId = pending;
  pending = null;
  return sectionId;
}
