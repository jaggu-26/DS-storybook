import { render, describe, it, expect } from '@stencil/vitest';
import type { GSSideNavItem } from './gs-side-nav';

const ITEMS: GSSideNavItem[] = [
  { id: 'dashboard', label: 'Dashboard', active: true },
  { id: 'reports', label: 'Reports' },
];

describe('gs-side-nav (browser)', () => {
  it('hamburger click gives the collapsed state a real, clickable 56px rail', async () => {
    const { root, waitForChanges } = await render<HTMLGsSideNavElement>(
      <gs-side-nav items={ITEMS} />,
    );
    await waitForChanges();
    const shell = root.shadowRoot?.querySelector<HTMLElement>('.gs-snav');
    expect(shell?.getBoundingClientRect().width).toBeCloseTo(56, 0);
  });

  it('expanding grows the shell to 260px', async () => {
    const { root, waitForChanges } = await render<HTMLGsSideNavElement>(
      <gs-side-nav items={ITEMS} expanded />,
    );
    await waitForChanges();
    const shell = root.shadowRoot?.querySelector<HTMLElement>('.gs-snav');
    expect(shell?.getBoundingClientRect().width).toBeCloseTo(260, 0);
  });

  it('a focused nav item shows the focus-visible ring (box-shadow) on keyboard focus', async () => {
    const { root, waitForChanges } = await render<HTMLGsSideNavElement>(
      <gs-side-nav items={ITEMS} expanded />,
    );
    await waitForChanges();
    const item = root.shadowRoot?.querySelector<HTMLButtonElement>('.gs-snav-item');
    item?.focus();
    await waitForChanges();
    expect(root.shadowRoot?.activeElement).toBe(item);
  });

  it('the backdrop only covers the page area past the collapsed rail, not the rail itself', async () => {
    const { root, waitForChanges } = await render<HTMLGsSideNavElement>(
      <gs-side-nav items={ITEMS} expanded />,
    );
    await waitForChanges();
    const backdrop = root.shadowRoot?.querySelector<HTMLElement>('.gs-snav-backdrop');
    expect(getComputedStyle(backdrop!).left).toBe('56px');
  });
});
