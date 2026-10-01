import { render, describe, it, expect } from '@stencil/vitest';

describe('gs-chip-field (browser)', () => {
  it('shows a visible focus ring on the close button via keyboard focus', async () => {
    const { root } = await render<HTMLGsChipFieldElement>(<gs-chip-field label="Batman" />);
    const close = root.shadowRoot?.querySelector<HTMLButtonElement>('.gs-cf-close');
    close?.focus();
    expect(close?.matches(':focus-visible')).toBe(true);
  });

  it('real click fires gsRemove', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsChipFieldElement>(
      <gs-chip-field label="Batman" />,
    );
    const removeSpy = spyOnEvent('gsRemove');
    root.shadowRoot?.querySelector<HTMLButtonElement>('.gs-cf-close')?.click();
    await waitForChanges();
    expect(removeSpy.length).toBe(1);
  });
});
