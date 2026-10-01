import { Component, Prop, Event, EventEmitter, State, Watch, Element, Host } from '@stencil/core';
import { trapTabKey, getFocusableElements } from '../../utils/utils';

export type GSSlideoutSide = 'left' | 'right';

let uid = 0;

/**
 * Side panel (drawer) that slides in from a screen edge for contextual
 * detail or forms — lets the user stay oriented in the page behind it
 * without the fully-centred, attention-grabbing weight of gs-modal. This
 * implements the design spec's "Overlay" variant (dark backdrop, always
 * fixed-position) — the spec also documents "Push" (shifts page content)
 * and "Inline" (embedded, no backdrop) variants, and responsive
 * breakpoint/swipe-to-dismiss behavior, none of which exist here yet.
 */
@Component({
  tag: 'gs-slideout',
  styleUrl: 'gs-slideout.css',
  shadow: true,
})
export class GsSlideout {
  @Element() el!: HTMLElement;

  private uidBase = `gs-slideout-${uid++}`;
  private panel?: HTMLDivElement;
  private previouslyFocused: HTMLElement | null = null;
  private pendingFocus = false;

  /** Controls visibility. Unlike gs-modal, the panel stays mounted while closed so its slide-out transition can play. */
  @Prop() open = false;

  /** Header heading text. */
  @Prop() heading?: string;

  /** Which screen edge the panel slides from. Reflected → :host([side]). */
  @Prop({ reflect: true }) side: GSSlideoutSide = 'right';

  /** Panel width in px (capped at `calc(100vw - 32px)` so it never overflows a narrow viewport). */
  @Prop() width = 480;

  /** Shows the × button; also gates Escape-to-close. */
  @Prop() closable = true;

  /** Clicking the backdrop closes the panel. */
  @Prop() maskClosable = true;

  /** Fired on any close intent (× button, Escape, backdrop click). */
  @Event() gsClose!: EventEmitter<void>;

  @State() private announcement = '';

  @Watch('open')
  handleOpenChange(isOpen: boolean) {
    if (isOpen) {
      this.previouslyFocused = document.activeElement as HTMLElement | null;
      document.body.style.overflow = 'hidden';
      this.pendingFocus = true;
      // Some screen readers don't automatically announce role="dialog" on a
      // slide-in panel (it never receives the initial-page-load treatment a
      // dialog opened via navigation would) — a visually-hidden live region
      // makes the entrance explicit.
      this.announcement = this.heading ? `Panel opened: ${this.heading}` : 'Panel opened';
    } else {
      document.body.style.overflow = '';
      this.previouslyFocused?.focus();
      this.previouslyFocused = null;
      this.announcement = '';
    }
  }

  componentDidRender() {
    if (this.pendingFocus) {
      this.pendingFocus = false;
      const [first] = getFocusableElements(this.el, this.el.shadowRoot);
      (first ?? this.panel)?.focus();
    }
  }

  disconnectedCallback() {
    if (this.open) document.body.style.overflow = '';
  }

  private requestClose = () => {
    this.gsClose.emit();
  };

  private handleOverlayClick = () => {
    if (this.maskClosable) this.requestClose();
  };

  private handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      if (this.closable) this.requestClose();
      return;
    }
    trapTabKey(e, this.el, this.el.shadowRoot);
  };

  render() {
    const headingId = this.heading ? `${this.uidBase}-title` : undefined;

    return (
      <Host style={{ '--gs-so-width': `${this.width}px` }}>
        {this.open && (
          <div class="gs-so-overlay" part="overlay" onClick={this.handleOverlayClick} />
        )}
        <div
          class={{ 'gs-so-panel': true, 'is-open': this.open }}
          part="panel"
          ref={(el) => (this.panel = el)}
          role="dialog"
          aria-modal="true"
          aria-labelledby={headingId}
          aria-hidden={this.open ? null : 'true'}
          tabindex={-1}
          onKeyDown={this.handleKeyDown}
        >
          {(this.heading || this.closable) && (
            <div class="gs-so-header" part="header">
              {this.heading && (
                <h2 id={headingId} class="gs-so-title" part="title">
                  {this.heading}
                </h2>
              )}
              {this.closable && (
                <button
                  type="button"
                  class="gs-so-close"
                  part="close"
                  aria-label="Close panel"
                  onClick={this.requestClose}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.5"
                    stroke-linecap="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
          )}
          <div class="gs-so-body" part="body">
            <slot />
          </div>
          <div class="gs-so-footer" part="footer">
            <slot name="footer" />
          </div>
        </div>
        <span class="gs-so-announce" aria-live="polite">
          {this.announcement}
        </span>
      </Host>
    );
  }
}
