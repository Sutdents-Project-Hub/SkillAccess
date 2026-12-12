/** Move reading/keyboard focus without disturbing content already in view. */
export function focusContent(target: HTMLElement | null | undefined) {
  if (!target) return
  target.focus({ preventScroll: true })
  const bounds = target.getBoundingClientRect()
  if (bounds.top < 0 || bounds.bottom > window.innerHeight) {
    target.scrollIntoView({ block: "start", behavior: "instant" })
  }
}
