import { Component, Prop, Event, EventEmitter, State, Listen, Host } from '@stencil/core';

/**
 * Standalone announcement card — icon, heading, description, and up to two
 * actions. For an inline, contextual message tied to surrounding content
 * (a form section, a panel, a table row) use gs-alert instead.
 */
@Component({
  tag: 'gs-banner',
  styleUrl: 'gs-banner.css',
  shadow: true,
})
export class GsBanner {
  /** 18px SemiBold headline. */
  @Prop() heading?: string;

  /** 14px Regular body text. */
  @Prop() description?: string;

  /** Label for the filled primary button. Omit to hide it. */
  @Prop() primaryActionLabel?: string;

  /** Label for the outlined secondary button. Omit to hide it. */
  @Prop() secondaryActionLabel?: string;

  /** Shows the × dismiss button. */
  @Prop() closable = true;

  /** Fired when the primary action button is clicked. */
  @Event() gsPrimaryAction!: EventEmitter<void>;

  /** Fired when the secondary action button is clicked. */
  @Event() gsSecondaryAction!: EventEmitter<void>;

  /** Fired after the 300ms dismiss animation completes. */
  @Event() gsClose!: EventEmitter<void>;

  @State() private dismissing = false;
  @State() private removed = false;

  @Listen('transitionend')
  handleTransitionEnd(e: TransitionEvent) {
    if (e.propertyName !== 'opacity' || !this.dismissing) return;
    this.removed = true;
    this.gsClose.emit();
  }

  private dismiss = () => {
    if (this.dismissing) return;
    this.dismissing = true;
  };

  private handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && this.closable) {
      this.dismiss();
    }
  };

  render() {
    if (this.removed) {
      return <Host style={{ display: 'none' }} />;
    }

    const hasActions = Boolean(this.primaryActionLabel || this.secondaryActionLabel);

    return (
      <Host class={{ 'is-dismissing': this.dismissing }}>
        <div class="gs-banner-box" part="box" role="banner" onKeyDown={this.handleKeyDown}>
          <span class="gs-banner-icon" part="icon" aria-hidden="true">
            <slot name="icon" />
          </span>

          <div class="gs-banner-body" part="body">
            {this.heading && (
              <p class="gs-banner-title" part="title">
                {this.heading}
              </p>
            )}
            {this.description && (
              <p class="gs-banner-desc" part="description">
                {this.description}
              </p>
            )}
          </div>

          {hasActions && (
            <div class="gs-banner-actions" part="actions">
              {this.secondaryActionLabel && (
                <button
                  type="button"
                  class="gs-banner-btn gs-banner-btn--secondary"
                  part="secondary-button"
                  onClick={() => this.gsSecondaryAction.emit()}
                >
                  {this.secondaryActionLabel}
                </button>
              )}
              {this.primaryActionLabel && (
                <button
                  type="button"
                  class="gs-banner-btn gs-banner-btn--primary"
                  part="primary-button"
                  onClick={() => this.gsPrimaryAction.emit()}
                >
                  {this.primaryActionLabel}
                </button>
              )}
            </div>
          )}

          {this.closable && (
            <button
              type="button"
              class="gs-banner-close"
              part="close"
              aria-label="Dismiss"
              onClick={this.dismiss}
            >
              <svg
                width="14"
                height="14"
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
      </Host>
    );
  }
}
