import { render, describe, it, expect } from '@stencil/vitest';
import type { GSTabItem } from './gs-tabs';

const TABS: GSTabItem[] = [
  { id: 'a', label: 'Tab A' },
  { id: 'b', label: 'Tab B', count: 3 },
  { id: 'c', label: 'Tab C', disabled: true },
];

describe('gs-tabs', () => {
  it('defaults variant to line and activation to automatic', async () => {
    const { root } = await render<HTMLGsTabsElement>(<gs-tabs tabs={TABS} />);
    expect(root.variant).toBe('line');
    expect(root.activation).toBe('automatic');
  });

  it('defaults activeTab to the first non-disabled tab', async () => {
    const disabledFirst: GSTabItem[] = [
      { id: 'x', label: 'X', disabled: true },
      { id: 'y', label: 'Y' },
    ];
    const { root, waitForChanges } = await render<HTMLGsTabsElement>(
      <gs-tabs tabs={disabledFirst} />,
    );
    await waitForChanges();
    expect(root.activeTab).toBe('y');
  });

  it('renders one button per tab and one panel per tab', async () => {
    const { root, waitForChanges } = await render<HTMLGsTabsElement>(<gs-tabs tabs={TABS} />);
    await waitForChanges();
    expect(root.shadowRoot?.querySelectorAll('.gs-tabs-tab').length).toBe(3);
    expect(root.shadowRoot?.querySelectorAll('.gs-tabs-panel').length).toBe(3);
  });

  it("marks the active tab's button with aria-selected=true and is-active class", async () => {
    const { root, waitForChanges } = await render<HTMLGsTabsElement>(
      <gs-tabs tabs={TABS} activeTab="b" />,
    );
    await waitForChanges();
    const buttons = root.shadowRoot?.querySelectorAll<HTMLButtonElement>('.gs-tabs-tab');
    expect(buttons?.[1].getAttribute('aria-selected')).toBe('true');
    expect(buttons?.[1].classList.contains('is-active')).toBe(true);
    expect(buttons?.[0].getAttribute('aria-selected')).toBe('false');
  });

  it('links each tab button to its panel via aria-controls / aria-labelledby', async () => {
    const { root, waitForChanges } = await render<HTMLGsTabsElement>(
      <gs-tabs tabs={TABS} activeTab="a" />,
    );
    await waitForChanges();
    const button = root.shadowRoot?.querySelector<HTMLButtonElement>('.gs-tabs-tab');
    const panel = root.shadowRoot?.querySelector<HTMLElement>('.gs-tabs-panel');
    expect(button?.getAttribute('aria-controls')).toBe(panel?.id);
    expect(panel?.getAttribute('aria-labelledby')).toBe(button?.id);
  });

  it('hides all but the active panel', async () => {
    const { root, waitForChanges } = await render<HTMLGsTabsElement>(
      <gs-tabs tabs={TABS} activeTab="b" />,
    );
    await waitForChanges();
    const panels = root.shadowRoot?.querySelectorAll<HTMLElement>('.gs-tabs-panel');
    expect(panels?.[0].hidden).toBe(true);
    expect(panels?.[1].hidden).toBe(false);
    expect(panels?.[2].hidden).toBe(true);
  });

  it('disables and marks aria-disabled on disabled tabs', async () => {
    const { root, waitForChanges } = await render<HTMLGsTabsElement>(<gs-tabs tabs={TABS} />);
    await waitForChanges();
    const buttons = root.shadowRoot?.querySelectorAll<HTMLButtonElement>('.gs-tabs-tab');
    expect(buttons?.[2].hasAttribute('disabled')).toBe(true);
    expect(buttons?.[2].getAttribute('aria-disabled')).toBe('true');
  });

  it('renders a count badge only when count is defined', async () => {
    const { root, waitForChanges } = await render<HTMLGsTabsElement>(<gs-tabs tabs={TABS} />);
    await waitForChanges();
    const buttons = root.shadowRoot?.querySelectorAll<HTMLButtonElement>('.gs-tabs-tab');
    expect(buttons?.[0].querySelector('.gs-tabs-count')).toBeNull();
    expect(buttons?.[1].querySelector('.gs-tabs-count')?.textContent).toBe('3');
  });

  it('clicking a tab activates it and emits gsTabChange', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsTabsElement>(
      <gs-tabs tabs={TABS} activeTab="a" />,
    );
    await waitForChanges();
    const spy = spyOnEvent('gsTabChange');
    const buttons = root.shadowRoot?.querySelectorAll<HTMLButtonElement>('.gs-tabs-tab');
    buttons?.[1].click();
    await waitForChanges();
    expect(root.activeTab).toBe('b');
    expect(spy.length).toBe(1);
    expect(spy.lastEvent?.detail).toEqual({ id: 'b' });
  });

  it('clicking a disabled tab does not activate it', async () => {
    const { root, waitForChanges } = await render<HTMLGsTabsElement>(
      <gs-tabs tabs={TABS} activeTab="a" />,
    );
    await waitForChanges();
    const buttons = root.shadowRoot?.querySelectorAll<HTMLButtonElement>('.gs-tabs-tab');
    buttons?.[2].click();
    await waitForChanges();
    expect(root.activeTab).toBe('a');
  });

  it('gives only the active tab a tabindex of 0 (roving tabindex)', async () => {
    const { root, waitForChanges } = await render<HTMLGsTabsElement>(
      <gs-tabs tabs={TABS} activeTab="b" />,
    );
    await waitForChanges();
    const buttons = root.shadowRoot?.querySelectorAll<HTMLButtonElement>('.gs-tabs-tab');
    expect(buttons?.[0].tabIndex).toBe(-1);
    expect(buttons?.[1].tabIndex).toBe(0);
    expect(buttons?.[2].tabIndex).toBe(-1);
  });

  it('re-resolves activeTab when the tabs prop changes and the old id disappears', async () => {
    const { root, waitForChanges } = await render<HTMLGsTabsElement>(
      <gs-tabs tabs={TABS} activeTab="b" />,
    );
    await waitForChanges();
    root.tabs = [{ id: 'z', label: 'Z' }];
    await waitForChanges();
    expect(root.activeTab).toBe('z');
  });

  it('reflects variant onto the host attribute', async () => {
    const { root, waitForChanges } = await render<HTMLGsTabsElement>(
      <gs-tabs tabs={TABS} variant="pill" />,
    );
    await waitForChanges();
    expect(root.getAttribute('variant')).toBe('pill');
  });
});
