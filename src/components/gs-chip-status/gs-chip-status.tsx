import { Component, Prop, Host } from '@stencil/core';

export type GSChipStatusColor = 'grey' | 'blue' | 'green' | 'teal' | 'yellow' | 'orange' | 'red';

/**
 * Semantic status indicator for data tables, detail panels, and record
 * lists. Always a light tint background with dark, accessible text. No size
 * variants — one fixed size. Static: do not attach click handlers.
 */
@Component({
  tag: 'gs-chip-status',
  styleUrl: 'gs-chip-status.css',
  shadow: true,
})
export class GsChipStatus {
  /** Colour — each carries a standardized semantic meaning (see readme). Reflected → :host([color]). */
  @Prop({ reflect: true }) color: GSChipStatusColor = 'grey';

  /** Announces changes to assistive tech as an ARIA live region. Only enable for a status that updates in place (e.g. a live sync indicator) — leave off for static status columns in a list/table, where a `role="status"` on every row would be noisy. */
  @Prop() live = false;

  render() {
    return (
      <Host role={this.live ? 'status' : null}>
        <slot />
      </Host>
    );
  }
}
