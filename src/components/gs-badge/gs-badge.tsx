import { Component, Prop, Host } from '@stencil/core';

export type GSBadgeType =
  'Count-Neutral' | 'Count-Alert' | 'Dot-Alert' | 'Dot-Success' | 'Dot-Warning' | 'new';

/**
 * Compact, non-interactive indicator for count, notification state, or
 * product novelty — attaches to icons, avatars, or nav items. Never the
 * sole carrier of information: the parent element must expose the
 * accessible label (e.g. `aria-label="Notifications, 3 unread"`); the
 * badge itself is `aria-hidden`.
 */
@Component({
  tag: 'gs-badge',
  styleUrl: 'gs-badge.css',
  shadow: true,
})
export class GsBadge {
  /** Badge variant. Reflected → :host([type]). */
  @Prop({ reflect: true }) type: GSBadgeType = 'Count-Neutral';

  /** Numeric value to display. Count types only — ignored for Dot and `new`. A count of 0 (or omitted) hides the badge entirely. */
  @Prop() count?: number;

  /** Overflow threshold — renders `{max}+` once `count` exceeds this. */
  @Prop() max = 99;

  /** Shows an empty neutral placeholder instead of `count` while data loads — never shows a stale value. Count types only. */
  @Prop() loading = false;

  /**
   * Plays a spring scale-in animation on mount. Count types only. Respects
   * `prefers-reduced-motion`. Named `animated`, not the design spec's
   * `animate` — `animate` collides with the native, non-overridable
   * `Element.prototype.animate()` method (Stencil refuses to build with it).
   */
  @Prop({ reflect: true }) animated = false;

  private isCount() {
    return this.type === 'Count-Neutral' || this.type === 'Count-Alert';
  }

  private displayValue() {
    if (this.count === undefined) return '';
    return this.count > this.max ? `${this.max}+` : String(this.count);
  }

  render() {
    if (this.type === 'new') {
      return (
        <Host aria-hidden="true">
          <span class="gs-badge-new" part="new">
            NEW
          </span>
        </Host>
      );
    }

    if (!this.isCount()) {
      // Dot-Alert / Dot-Success / Dot-Warning
      return (
        <Host aria-hidden="true">
          <span class="gs-badge-dot" part="dot" />
        </Host>
      );
    }

    // Count-Neutral / Count-Alert
    if (!this.loading && !this.count) {
      return <Host style={{ display: 'none' }} />;
    }

    return (
      <Host aria-hidden="true">
        <span class={{ 'gs-badge-count': true, 'is-loading': this.loading }} part="count">
          {this.loading ? '' : this.displayValue()}
        </span>
      </Host>
    );
  }
}
