import { Component, Prop, Event, EventEmitter, State, Listen, Host } from '@stencil/core';

export type GSAlertType = 'info' | 'success' | 'warning' | 'error';
export type GSAlertSize = 'lg' | 'sm';

/**
 * Compact, inline contextual alert strip — tied to the surrounding content
 * (a form section, a panel, a table), unlike gs-banner which is a
 * standalone announcement card. Each `type` carries a fixed, built-in icon
 * and colour — this isn't customizable per instance, since the whole point
 * is a consistent, recognizable semantic meaning across the app.
 */
@Component({
  tag: 'gs-alert',
  styleUrl: 'gs-alert.css',
  shadow: true,
})
export class GsAlert {
  /** Semantic type — drives the icon and colour. Reflected → :host([type]). */
  @Prop({ reflect: true }) type: GSAlertType = 'info';

  /** lg = 52px min-height, 14px text (default) · sm = 8px padding, 12px text. Reflected → :host([size]). */
  @Prop({ reflect: true }) size: GSAlertSize = 'lg';

  /** Bold title line. */
  @Prop() heading?: string;

  /** Secondary description text. */
  @Prop() description?: string;

  /** Shows the type icon. */
  @Prop() showIcon = true;

  /** Shows the × dismiss button. Unlike gs-banner, defaults to false — an inline contextual alert is often meant to persist with its content rather than be dismissed. */
  @Prop() closable = false;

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

  private renderIcon() {
    switch (this.type) {
      case 'success':
        return (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        );
      case 'warning':
      case 'error':
        return (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        );
      case 'info':
      default:
        return (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        );
    }
  }

  render() {
    if (this.removed) {
      return <Host style={{ display: 'none' }} />;
    }

    return (
      <Host class={{ 'is-dismissing': this.dismissing }}>
        <div
          class="gs-alert-box"
          part="box"
          role="alert"
          aria-live="polite"
          onKeyDown={this.handleKeyDown}
        >
          {this.showIcon && (
            <span class="gs-alert-icon" part="icon" aria-hidden="true">
              {this.renderIcon()}
            </span>
          )}

          <div class="gs-alert-body" part="body">
            {this.heading && (
              <p class="gs-alert-title" part="title">
                {this.heading}
              </p>
            )}
            {this.description && (
              <p class="gs-alert-desc" part="description">
                {this.description}
              </p>
            )}
          </div>

          <div class="gs-alert-action" part="action">
            <slot name="action" />
          </div>

          {this.closable && (
            <button
              type="button"
              class="gs-alert-close"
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
