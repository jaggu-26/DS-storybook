import { render, describe, it, expect } from '@stencil/vitest';
import type { GSTabItem } from './gs-tabs';

const TABS: GSTabItem[] = [
  { id: 'a', label: 'Tab A' },
  { id: 'b', label: 'Tab B' },
  { id: 'c', label: 'Tab C', disabled: true },
  { id: 'd', label: 'Tab D' },
];

const arrowKey = (key: string) =>
  new KeyboardEvent('keydown', { key, bubbles: true, composed: true });

describe('gs-tabs (browser)', () => {
  it('ArrowRight moves focus to the next enabled tab and activates it (automatic)', async () => {
    const { root, waitForChanges } = await render<HTMLGsTabsElement>(
      <gs-tabs tabs={TABS} activeTab="a" />,
    );
    await waitForChanges();
    const buttons = root.shadowRoot?.querySelectorAll<HTMLButtonElement>('.gs-tabs-tab');
    buttons?.[0].focus();

    root.shadowRoot?.querySelector('.gs-tabs-list')?.dispatchEvent(arrowKey('ArrowRight'));
    await waitForChanges();

    expect(root.shadowRoot?.activeElement).toBe(buttons?.[1]);
    expect(root.activeTab).toBe('b');
  });

  it('ArrowRight skips a disabled tab entirely', async () => {
    const { root, waitForChanges } = await render<HTMLGsTabsElement>(
      <gs-tabs tabs={TABS} activeTab="b" />,
    );
    await waitForChanges();
    const buttons = root.shadowRoot?.querySelectorAll<HTMLButtonElement>('.gs-tabs-tab');
    buttons?.[1].focus();

    root.shadowRoot?.querySelector('.gs-tabs-list')?.dispatchEvent(arrowKey('ArrowRight'));
    await waitForChanges();

    expect(root.activeTab).toBe('d');
    expect(root.shadowRoot?.activeElement).toBe(buttons?.[3]);
  });

  it('ArrowLeft wraps from the first enabled tab to the last enabled tab', async () => {
    const { root, waitForChanges } = await render<HTMLGsTabsElement>(
      <gs-tabs tabs={TABS} activeTab="a" />,
    );
    await waitForChanges();
    const buttons = root.shadowRoot?.querySelectorAll<HTMLButtonElement>('.gs-tabs-tab');
    buttons?.[0].focus();

    root.shadowRoot?.querySelector('.gs-tabs-list')?.dispatchEvent(arrowKey('ArrowLeft'));
    await waitForChanges();

    expect(root.activeTab).toBe('d');
    expect(root.shadowRoot?.activeElement).toBe(buttons?.[3]);
  });

  it('Home/End jump focus (and activation) to the first/last enabled tab', async () => {
    const { root, waitForChanges } = await render<HTMLGsTabsElement>(
      <gs-tabs tabs={TABS} activeTab="b" />,
    );
    await waitForChanges();
    const buttons = root.shadowRoot?.querySelectorAll<HTMLButtonElement>('.gs-tabs-tab');
    buttons?.[1].focus();

    root.shadowRoot?.querySelector('.gs-tabs-list')?.dispatchEvent(arrowKey('End'));
    await waitForChanges();
    expect(root.activeTab).toBe('d');
    expect(root.shadowRoot?.activeElement).toBe(buttons?.[3]);

    root.shadowRoot?.querySelector('.gs-tabs-list')?.dispatchEvent(arrowKey('Home'));
    await waitForChanges();
    expect(root.activeTab).toBe('a');
    expect(root.shadowRoot?.activeElement).toBe(buttons?.[0]);
  });

  it('manual activation: ArrowRight moves focus without activating; Enter then activates', async () => {
    const { root, waitForChanges } = await render<HTMLGsTabsElement>(
      <gs-tabs tabs={TABS} activeTab="a" activation="manual" />,
    );
    await waitForChanges();
    const buttons = root.shadowRoot?.querySelectorAll<HTMLButtonElement>('.gs-tabs-tab');
    buttons?.[0].focus();

    const list = root.shadowRoot?.querySelector('.gs-tabs-list');
    list?.dispatchEvent(arrowKey('ArrowRight'));
    await waitForChanges();

    // focus moved to "b" but activeTab has NOT changed yet
    expect(root.shadowRoot?.activeElement).toBe(buttons?.[1]);
    expect(root.activeTab).toBe('a');

    list?.dispatchEvent(arrowKey('Enter'));
    await waitForChanges();
    expect(root.activeTab).toBe('b');
  });

  it('only the active/focused tab is in the page tab order (roving tabindex) after arrow navigation', async () => {
    const { root, waitForChanges } = await render<HTMLGsTabsElement>(
      <gs-tabs tabs={TABS} activeTab="a" />,
    );
    await waitForChanges();
    const buttons = root.shadowRoot?.querySelectorAll<HTMLButtonElement>('.gs-tabs-tab');
    buttons?.[0].focus();
    root.shadowRoot?.querySelector('.gs-tabs-list')?.dispatchEvent(arrowKey('ArrowRight'));
    await waitForChanges();

    const tabIndexes = Array.from(buttons ?? []).map((b) => b.tabIndex);
    expect(tabIndexes.filter((t) => t === 0).length).toBe(1);
    expect(buttons?.[1].tabIndex).toBe(0);
  });
});
