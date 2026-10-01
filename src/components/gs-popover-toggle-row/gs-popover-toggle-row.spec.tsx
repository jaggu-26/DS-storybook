import { render, describe, it, expect } from '@stencil/vitest';

describe('gs-popover-toggle-row', () => {
  it('renders the label and projects slotted content', async () => {
    const { root } = await render<HTMLGsPopoverToggleRowElement>(
      <gs-popover-toggle-row label="Active Counterparty">
        <input type="checkbox" />
      </gs-popover-toggle-row>,
    );
    expect(root.shadowRoot?.querySelector('.gs-pop-toggle-label')?.textContent).toBe(
      'Active Counterparty',
    );
    expect(root.querySelector('input')).not.toBeNull();
  });
});
