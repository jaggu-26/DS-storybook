import { Component, Prop, Event, EventEmitter, Host } from '@stencil/core';

export type GSChipFieldSize = 'sm' | 'lg';
export type GSChipFieldStatus = 'default' | 'caution' | 'error';

/**
 * Person/input value chip used inside multi-select fields. Pill-shaped,
 * with an optional avatar/icon, a label, and a dismissible close button.
 */
@Component({
  tag: 'gs-chip-field',
  styleUrl: 'gs-chip-field.css',
  shadow: true,
})
export class GsChipField {
  /** Visible label — also used to build the close button's accessible name ("Remove {label}"). */
  @Prop() label!: string;

  /** sm = 12px label / 16px avatar (default) · lg = 16px SemiBold label / 24px avatar. Reflected → :host([size]). */
  @Prop({ reflect: true }) size: GSChipFieldSize = 'sm';

  /** Semantic state. Reflected → :host([status]). */
  @Prop({ reflect: true }) status: GSChipFieldStatus = 'default';

  /** Fired when the close button is clicked. */
  @Event() gsRemove!: EventEmitter<void>;

  private handleRemove = () => {
    this.gsRemove.emit();
  };

  render() {
    return (
      <Host>
        {/*
          Two mutually-exclusive leading-element slots: `avatar` (circular,
          for person initials/photos) and `icon` (square, for a plain
          leading icon) — the design spec documents these as separate
          anatomy variants rather than one generic slot. Each wrapper is
          only shown when that specific slot has content (see CSS).
        */}
        <span class="gs-cf-avatar" part="avatar">
          <slot name="avatar" />
        </span>
        <span class="gs-cf-icon-wrap" part="icon-wrap">
          <slot name="icon" />
        </span>
        <span class="gs-cf-label" part="label">
          {this.label}
        </span>
        <button
          type="button"
          class="gs-cf-close"
          part="close"
          aria-label={`Remove ${this.label}`}
          onClick={this.handleRemove}
        >
          <svg
            width="8"
            height="8"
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
      </Host>
    );
  }
}
