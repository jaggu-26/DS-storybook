import { render, describe, it, expect } from '@stencil/vitest';

describe('gs-chip-status', () => {
  it('renders slotted label content', async () => {
    const { root } = await render<HTMLGsChipStatusElement>(<gs-chip-status>Active</gs-chip-status>);
    expect(root.textContent?.trim()).toBe('Active');
  });

  it('defaults to color grey with no live-region role', async () => {
    const { root } = await render<HTMLGsChipStatusElement>(
      <gs-chip-status>Inactive</gs-chip-status>,
    );
    expect(root.getAttribute('color')).toBe('grey');
    expect(root.hasAttribute('role')).toBe(false);
  });

  it('reflects color as a host attribute', async () => {
    const { root } = await render<HTMLGsChipStatusElement>(
      <gs-chip-status color="red">Failed</gs-chip-status>,
    );
    expect(root.getAttribute('color')).toBe('red');
  });

  it('only sets role=status when live is enabled', async () => {
    const { root } = await render<HTMLGsChipStatusElement>(
      <gs-chip-status live>Synced</gs-chip-status>,
    );
    expect(root.getAttribute('role')).toBe('status');
  });
});
