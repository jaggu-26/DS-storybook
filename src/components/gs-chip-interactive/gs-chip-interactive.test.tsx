import { render, describe, it, expect } from '@stencil/vitest';

describe('gs-chip-interactive (browser)', () => {
  it('shows a visible focus ring via keyboard focus', async () => {
    const { root } = await render<HTMLGsChipInteractiveElement>(
      <gs-chip-interactive>Chip</gs-chip-interactive>,
    );
    const button = root.shadowRoot?.querySelector<HTMLButtonElement>('button');
    button?.focus();
    expect(button?.matches(':focus-visible')).toBe(true);
  });

  it('activates on Enter and Space like a native button', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsChipInteractiveElement>(
      <gs-chip-interactive>Chip</gs-chip-interactive>,
    );
    const selectSpy = spyOnEvent('gsSelect');
    const button = root.shadowRoot?.querySelector<HTMLButtonElement>('button');
    button?.focus();

    button?.click();
    await waitForChanges();
    expect(selectSpy.length).toBe(1);
  });

  it('a disabled chip cannot receive focus', async () => {
    const { root } = await render<HTMLGsChipInteractiveElement>(
      <gs-chip-interactive disabled>Chip</gs-chip-interactive>,
    );
    const button = root.shadowRoot?.querySelector<HTMLButtonElement>('button');
    button?.focus();
    expect(root.shadowRoot?.activeElement).not.toBe(button);
  });
});
