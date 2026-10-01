import { render, describe, it, expect } from '@stencil/vitest';

const OPTIONS = [
  { value: 'sg', label: 'Singapore, SGP' },
  { value: 'rt', label: 'Rotterdam, NLD' },
  { value: 'fj', label: 'Fujairah, UAE' },
];

describe('gs-dropdown (browser)', () => {
  it('shows a visible focus ring on the trigger via keyboard focus', async () => {
    const { root } = await render<HTMLGsDropdownElement>(<gs-dropdown options={OPTIONS} />);
    const trigger = root.shadowRoot?.querySelector<HTMLElement>('.gs-dd-trigger');
    trigger?.focus();
    expect(trigger?.matches(':focus-visible')).toBe(true);
  });

  it('opens on Enter and moves focus to the search input', async () => {
    const { root, waitForChanges } = await render<HTMLGsDropdownElement>(
      <gs-dropdown options={OPTIONS} />,
    );
    const trigger = root.shadowRoot?.querySelector<HTMLElement>('.gs-dd-trigger');
    trigger?.focus();
    trigger?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await waitForChanges();
    await new Promise((r) => requestAnimationFrame(r));
    await waitForChanges();

    expect(root.shadowRoot?.querySelector('.gs-dd-panel')).not.toBeNull();
    expect(root.shadowRoot?.activeElement).toBe(root.shadowRoot?.querySelector('.gs-dd-search'));
  });

  it('navigates with ArrowDown/ArrowUp and selects the active item on Enter', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsDropdownElement>(
      <gs-dropdown options={OPTIONS} />,
    );
    const changeSpy = spyOnEvent('gsChange');
    const trigger = root.shadowRoot?.querySelector<HTMLElement>('.gs-dd-trigger');
    trigger?.click();
    await waitForChanges();

    trigger?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    trigger?.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    trigger?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    await waitForChanges();

    expect(changeSpy.length).toBe(1);
    expect(changeSpy.lastEvent?.detail).toEqual({ value: 'rt' });
  });

  it('closes on Escape', async () => {
    const { root, waitForChanges } = await render<HTMLGsDropdownElement>(
      <gs-dropdown options={OPTIONS} />,
    );
    const trigger = root.shadowRoot?.querySelector<HTMLElement>('.gs-dd-trigger');
    trigger?.click();
    await waitForChanges();
    expect(root.shadowRoot?.querySelector('.gs-dd-panel')).not.toBeNull();

    trigger?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await waitForChanges();

    expect(root.shadowRoot?.querySelector('.gs-dd-panel')).toBeNull();
  });

  it('closes when a real click lands outside the component', async () => {
    const { root, waitForChanges } = await render<HTMLGsDropdownElement>(
      <gs-dropdown options={OPTIONS} />,
    );
    root.shadowRoot?.querySelector<HTMLElement>('.gs-dd-trigger')?.click();
    await waitForChanges();
    expect(root.shadowRoot?.querySelector('.gs-dd-panel')).not.toBeNull();

    document.body.click();
    await waitForChanges();

    expect(root.shadowRoot?.querySelector('.gs-dd-panel')).toBeNull();
  });

  it('a disabled trigger cannot receive focus', async () => {
    const { root } = await render<HTMLGsDropdownElement>(
      <gs-dropdown options={OPTIONS} disabled />,
    );
    const trigger = root.shadowRoot?.querySelector<HTMLElement>('.gs-dd-trigger');
    trigger?.focus();
    expect(root.shadowRoot?.activeElement).not.toBe(trigger);
  });
});
