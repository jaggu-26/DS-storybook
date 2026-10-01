import { render, describe, it, expect } from '@stencil/vitest';

describe('gs-chip-interactive', () => {
  it('renders as a native button with the slotted label', async () => {
    const { root } = await render<HTMLGsChipInteractiveElement>(
      <gs-chip-interactive>Chip</gs-chip-interactive>,
    );
    const button = root.shadowRoot?.querySelector('button');
    expect(button).not.toBeNull();
    expect(button?.getAttribute('type')).toBe('button');
    expect(root.textContent?.trim()).toBe('Chip');
  });

  it('defaults to unselected with aria-pressed=false', async () => {
    const { root } = await render<HTMLGsChipInteractiveElement>(
      <gs-chip-interactive>Chip</gs-chip-interactive>,
    );
    expect(root.hasAttribute('selected')).toBe(false);
    expect(root.shadowRoot?.querySelector('button')?.getAttribute('aria-pressed')).toBe('false');
  });

  it('toggles selected and emits gsSelect on click', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsChipInteractiveElement>(
      <gs-chip-interactive>Chip</gs-chip-interactive>,
    );
    const selectSpy = spyOnEvent('gsSelect');
    const button = root.shadowRoot?.querySelector<HTMLButtonElement>('button');

    button?.click();
    await waitForChanges();
    expect(root.hasAttribute('selected')).toBe(true);
    expect(button?.getAttribute('aria-pressed')).toBe('true');
    expect(selectSpy.length).toBe(1);
    expect(selectSpy.lastEvent?.detail).toEqual({ selected: true });

    button?.click();
    await waitForChanges();
    expect(root.hasAttribute('selected')).toBe(false);
    expect(selectSpy.length).toBe(2);
    expect(selectSpy.lastEvent?.detail).toEqual({ selected: false });
  });

  it('does not toggle or emit when disabled', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsChipInteractiveElement>(
      <gs-chip-interactive disabled>Chip</gs-chip-interactive>,
    );
    const selectSpy = spyOnEvent('gsSelect');
    const button = root.shadowRoot?.querySelector<HTMLButtonElement>('button');
    expect(button?.hasAttribute('disabled')).toBe(true);

    button?.click();
    await waitForChanges();
    expect(root.hasAttribute('selected')).toBe(false);
    expect(selectSpy.length).toBe(0);
  });

  it('reflects color and outlined as host attributes', async () => {
    const { root } = await render<HTMLGsChipInteractiveElement>(
      <gs-chip-interactive color="teal" outlined>
        Chip
      </gs-chip-interactive>,
    );
    expect(root.getAttribute('color')).toBe('teal');
    expect(root.hasAttribute('outlined')).toBe(true);
  });

  it('projects the icon slot', async () => {
    const { root } = await render<HTMLGsChipInteractiveElement>(
      <gs-chip-interactive>
        <span slot="icon">check</span>
        Chip
      </gs-chip-interactive>,
    );
    expect(root.querySelector('[slot="icon"]')?.textContent).toBe('check');
  });
});
