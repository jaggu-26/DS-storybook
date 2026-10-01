import { Component, Host } from '@stencil/core';

/** Full-width 1px horizontal separator between sections of a gs-popover panel. */
@Component({
  tag: 'gs-popover-divider',
  styleUrl: 'gs-popover-divider.css',
  shadow: true,
})
export class GsPopoverDivider {
  render() {
    return <Host role="separator" aria-hidden="true" />;
  }
}
