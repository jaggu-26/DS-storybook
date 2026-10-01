/** Joins truthy class name fragments, skipping falsy values. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Recursively collects real focusable elements under `root`, descending
 * into any nested shadow roots it finds along the way (e.g. a slotted
 * `<gs-button>` whose actual `<button>` lives inside its own shadow DOM —
 * `querySelectorAll` alone can't see through that boundary, so a naive
 * single-level query would treat it as non-focusable and let Tab escape
 * the trap entirely).
 */
function collectFocusable(root: ParentNode): HTMLElement[] {
  const results: HTMLElement[] = [];
  for (const child of Array.from(root.children)) {
    if (child instanceof HTMLElement && child.matches(FOCUSABLE_SELECTOR)) {
      results.push(child);
    }
    results.push(...collectFocusable(child.shadowRoot ?? child));
  }
  return results;
}

/**
 * Focusable elements inside a host, across both its own shadow root (e.g. a
 * dialog's chrome buttons) and any slotted light-DOM content (its body/footer)
 * — used to build a focus trap. Shadow-root elements are ordered first since
 * they typically precede slotted content in reading order (e.g. a close
 * button rendered before `<slot>`).
 */
export function getFocusableElements(host: Element, shadowRoot: ShadowRoot | null): HTMLElement[] {
  const fromShadow = shadowRoot ? collectFocusable(shadowRoot) : [];
  const fromLight = collectFocusable(host);
  return [...fromShadow, ...fromLight];
}

/** The true focused leaf element, drilling down through any chain of nested shadow roots. */
function getDeepActiveElement(): Element | null {
  let active: Element | null = document.activeElement;
  while (active?.shadowRoot?.activeElement) {
    active = active.shadowRoot.activeElement;
  }
  return active;
}

/**
 * Standard Tab/Shift+Tab focus-trap keydown handler: cycles focus between
 * the first and last focusable element found via `getFocusableElements`.
 */
export function trapTabKey(e: KeyboardEvent, host: Element, shadowRoot: ShadowRoot | null): void {
  if (e.key !== 'Tab') return;
  const focusable = getFocusableElements(host, shadowRoot);
  if (focusable.length === 0) {
    e.preventDefault();
    return;
  }
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const active = getDeepActiveElement();

  if (e.shiftKey && active === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && active === last) {
    e.preventDefault();
    first.focus();
  }
}
