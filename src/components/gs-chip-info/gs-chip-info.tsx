import { Component, Prop, Host } from '@stencil/core';

export type GSChipInfoVariant = 'filled' | 'outlined' | 'light';
export type GSChipInfoColor = 'grey' | 'blue' | 'red' | 'yellow' | 'teal' | 'green';
export type GSChipInfoSize = 'sm' | 'lg';

/**
 * Static, non-interactive categorical label — tags, attribute indicators.
 * For clickable filter/selection chips use gs-chip-interactive instead.
 */
@Component({
  tag: 'gs-chip-info',
  styleUrl: 'gs-chip-info.css',
  shadow: true,
})
export class GsChipInfo {
  /** Visual style. Reflected → :host([variant]). */
  @Prop({ reflect: true }) variant: GSChipInfoVariant = 'filled';

  /** Colour. Reflected → :host([color]). */
  @Prop({ reflect: true }) color: GSChipInfoColor = 'grey';

  /** sm = 4px/8px padding (default) · lg = 8px padding. Reflected → :host([size]). */
  @Prop({ reflect: true }) size: GSChipInfoSize = 'sm';

  render() {
    return (
      <Host>
        <span class="gs-ci-label" part="label">
          <slot />
        </span>
      </Host>
    );
  }
}
