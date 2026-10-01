import { Component, Prop, Host } from '@stencil/core';

/**
 * A row with a label on the left and a control (e.g. a toggle) on the
 * right, inside a gs-popover panel — the "Active Counterparty" pattern.
 */
@Component({
  tag: 'gs-popover-toggle-row',
  styleUrl: 'gs-popover-toggle-row.css',
  shadow: true,
})
export class GsPopoverToggleRow {
  /** Row label. */
  @Prop() label!: string;

  render() {
    return (
      <Host>
        <span class="gs-pop-toggle-label" part="label">
          {this.label}
        </span>
        <slot />
      </Host>
    );
  }
}
