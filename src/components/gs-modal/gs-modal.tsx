import { Component, Prop, Event, EventEmitter, Watch, Element, Host } from '@stencil/core';
import { trapTabKey, getFocusableElements } from '../../utils/utils';

export type GSModalSize = 'sm' | 'md' | 'lg' | 'xl' | 'full';

let uid = 0;

/**
 * General-purpose overlay for forms, settings, and multi-step tasks that
 * still need context from the page behind them — for a single-decision
 * confirmation (delete/discard/success/etc.) use gs-confirm-modal instead,
 * which has a purpose-built centred layout for that case.
 */
@Component({
  tag: 'gs-modal',
  styleUrl: 'gs-modal.css',
  shadow: true,
})
export class GsModal {
  @Element() el!: HTMLElement;

  private uidBase = `gs-modal-${uid++}`;
  private dialog?: HTMLDivElement;
  private previouslyFocused: HTMLElement | null = null;
  private pendingFocus = false;

  /** Controls visibility. The component renders nothing while false. */
  @Prop() open = false;

  /** Heading text — not `title`, which is a reserved global HTML attribute (tooltip). */
  @Prop() heading?: string;

  /** Width variant. `full` also caps height to the viewport (minus a 64px safe zone), for content that needs maximum space. Reflected → :host([size]). */
  @Prop({ reflect: true }) size: GSModalSize = 'md';

  /** Shows the × button; also gates Escape-to-close. Set false only for a truly mandatory step with no cancel path. */
  @Prop() closable = true;

  /** Clicking the backdrop closes the modal. Set false for destructive confirmations so the user must explicitly choose an action. */
  @Prop() maskClosable = true;

  /** Fired on any close intent (× button, Escape, backdrop click) — the consumer owns `open` and should set it false in response. */
  @Event() gsClose!: EventEmitter<void>;

  @Watch('open')
  handleOpenChange(isOpen: boolean) {
    if (isOpen) {
      this.previouslyFocused = document.activeElement as HTMLElement | null;
      document.body.style.overflow = 'hidden';
      this.pendingFocus = true;
    } else {
      document.body.style.overflow = '';
      this.previouslyFocused?.focus();
      this.previouslyFocused = null;
    }
  }

  componentDidRender() {
    if (this.pendingFocus) {
      this.pendingFocus = false;
      const [first] = getFocusableElements(this.el, this.el.shadowRoot);
      (first ?? this.dialog)?.focus();
    }
  }

  disconnectedCallback() {
    if (this.open) document.body.style.overflow = '';
  }

  private requestClose = () => {
    this.gsClose.emit();
  };

  private handleOverlayClick = (e: MouseEvent) => {
    if (this.maskClosable && e.target === e.currentTarget) this.requestClose();
  };

  private handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      if (this.closable) this.requestClose();
      return;
    }
    trapTabKey(e, this.el, this.el.shadowRoot);
  };

  render() {
    if (!this.open) return null;

    const headingId = this.heading ? `${this.uidBase}-title` : undefined;

    return (
      <Host>
        <div
          class="gs-modal-overlay"
          part="overlay"
          onClick={this.handleOverlayClick}
          onKeyDown={this.handleKeyDown}
        >
          <div
            class="gs-modal"
            part="dialog"
            ref={(el) => (this.dialog = el)}
            role="dialog"
            aria-modal="true"
            aria-labelledby={headingId}
            tabindex={-1}
          >
            {(this.heading || this.closable) && (
              <div class="gs-modal-header" part="header">
                {this.heading && (
                  <h2 id={headingId} class="gs-modal-title" part="title">
                    {this.heading}
                  </h2>
                )}
                {this.closable && (
                  <button
                    type="button"
                    class="gs-modal-close"
                    part="close"
                    aria-label="Close modal"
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
            <div class="gs-modal-body" part="body">
              <slot />
            </div>
            <div class="gs-modal-footer" part="footer">
              <slot name="footer" />
            </div>
          </div>
        </div>
      </Host>
    );
  }
}
