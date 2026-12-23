/**
 * Absolute document top of an element, ignoring transforms. `offsetTop` is
 * relative to the nearest positioned ancestor; the section wrappers in
 * `app/page.tsx` animate in with a `y` transform, so `getBoundingClientRect`
 * would measure a shifted position before that animation settles.
 */
export function absoluteTop(el: HTMLElement): number {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node && node !== document.body) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

export function contentTop(el: HTMLElement): number {
  return absoluteTop(el) + (parseFloat(getComputedStyle(el).paddingTop) || 0);
}
