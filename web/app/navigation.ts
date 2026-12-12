/** Move reading/keyboard focus without disturbing content already in view. */
export function focusContent(target: HTMLElement | null | undefined, allowPartial = false) {
  if (!target) return
  target.focus({ preventScroll: true })
  const bounds = target.getBoundingClientRect()
  // Restored list buttons may be partially visible at the original position.
  const offscreen = allowPartial
    ? bounds.bottom <= 0 || bounds.top >= window.innerHeight
    : bounds.top < 0 || bounds.bottom > window.innerHeight
  if (offscreen) {
    target.scrollIntoView({ block: "start", behavior: "instant" })
  }
}
