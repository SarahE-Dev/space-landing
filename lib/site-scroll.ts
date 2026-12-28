export function getSiteScroller() {
  return document.getElementById("site-scroll")
}

export function getSiteScrollTop() {
  return getSiteScroller()?.scrollTop ?? window.scrollY
}

export function onSiteScroll(handler: () => void) {
  const scroller = getSiteScroller()
  const target: HTMLElement | Window = scroller ?? window
  target.addEventListener("scroll", handler, { passive: true })
  window.addEventListener("resize", handler, { passive: true })
  return () => {
    target.removeEventListener("scroll", handler)
    window.removeEventListener("resize", handler)
  }
}
