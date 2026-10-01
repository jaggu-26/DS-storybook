import { Component, Prop, Event, EventEmitter, Host } from '@stencil/core';

export type GSChipInteractiveColor = 'grey' | 'navy' | 'blue' | 'red' | 'yellow' | 'teal' | 'green';

/**
 * Clickable filter/selection chip used in search bars, toolbars, and filter
 * panels. Default state is always neutral grey — colour is only expressed
 * once selected.
 */
@Component({
  tag: 'gs-chip-interactive',
  styleUrl: 'gs-chip-interactive.css',
  shadow: true,
})
export class GsChipInteractive {
  /** Selected state. Mutable — toggled internally on click, can also be driven externally for group selection. Reflected → :host([selected]). */
  @Prop({ reflect: true, mutable: true }) selected = false;

  /** Disables interaction and dims the chip. Reflected → :host([disabled]). */
  @Prop({ reflect: true }) disabled = false;

  /** Colour applied once selected. Reflected → :host([color]). */
  @Prop({ reflect: true }) color: GSChipInteractiveColor = 'grey';

  /** White background + border at rest instead of filled grey. Reflected → :host([outlined]). */
  @Prop({ reflect: true }) outlined = false;

  /** Fired on click (or Enter/Space via the native button) when not disabled. detail = { selected }. */
  @Event() gsSelect!: EventEmitter<{ selected: boolean }>;

  private handleClick = () => {
    if (this.disabled) return;
    this.selected = !this.selected;
    this.gsSelect.emit({ selected: this.selected });
  };

  render() {
    return (
      <Host>
        <button
          type="button"
          class="gs-cia-btn"
          part="button"
          disabled={this.disabled}
          aria-pressed={this.selected ? 'true' : 'false'}
          onClick={this.handleClick}
        >
          <span class="gs-cia-icon" part="icon">
            <slot name="icon" />
          </span>
          <slot />
        </button>
      </Host>
    );
  }
}
