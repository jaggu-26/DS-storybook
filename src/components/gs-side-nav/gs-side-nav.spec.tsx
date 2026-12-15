import { render, describe, it, expect } from '@stencil/vitest';
import type { GSSideNavItem } from './gs-side-nav';

const ITEMS: GSSideNavItem[] = [
  { id: 'dashboard', label: 'Dashboard', active: true },
  { id: 'reports', label: 'Reports' },
  {
    id: 'accounts',
    label: 'Accounts',
    children: [
      { id: 'accounts-1', label: 'Option 01' },
      { id: 'accounts-2', label: 'Option 02' },
    ],
  },
  { id: 'compliance', label: 'Compliance', disabled: true },
];

describe('gs-side-nav', () => {
  it('defaults to collapsed', async () => {
    const { root } = await render<HTMLGsSideNavElement>(<gs-side-nav items={ITEMS} />);
    expect(root.expanded).toBe(false);
    expect(root.classList.contains('is-expanded')).toBe(false);
  });

  it('renders one top-level item per entry, including groups', async () => {
    const { root, waitForChanges } = await render<HTMLGsSideNavElement>(
      <gs-side-nav items={ITEMS} />,
    );
    await waitForChanges();
    expect(
      root.shadowRoot?.querySelectorAll(
        '.gs-snav-content > .gs-snav-item, .gs-snav-content > .gs-snav-group',
      ).length,
    ).toBe(4);
  });

  it('marks the active leaf item with aria-current and the active class', async () => {
    const { root, waitForChanges } = await render<HTMLGsSideNavElement>(
      <gs-side-nav items={ITEMS} />,
    );
    await waitForChanges();
    const first = root.shadowRoot?.querySelector('.gs-snav-item');
    expect(first?.getAttribute('aria-current')).toBe('page');
    expect(first?.classList.contains('gs-snav-item--active')).toBe(true);
  });

  it('disables and marks aria-disabled on disabled items, excluding them from clicks', async () => {
    const { root, waitForChanges } = await render<HTMLGsSideNavElement>(
      <gs-side-nav items={ITEMS} />,
    );
    await waitForChanges();
    const buttons = root.shadowRoot?.querySelectorAll<HTMLButtonElement>('.gs-snav-item');
    const disabled = Array.from(buttons ?? []).find((b: HTMLButtonElement) =>
      b.textContent?.includes('Compliance'),
    );
    expect(disabled?.hasAttribute('disabled')).toBe(true);
    expect(disabled?.getAttribute('aria-disabled')).toBe('true');
  });

  it('clicking the hamburger expands and emits gsExpandedChange', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsSideNavElement>(
      <gs-side-nav items={ITEMS} />,
    );
    await waitForChanges();
    const spy = spyOnEvent('gsExpandedChange');
    root.shadowRoot?.querySelector<HTMLButtonElement>('.gs-snav-hamburger')?.click();
    await waitForChanges();
    expect(root.expanded).toBe(true);
    expect(root.classList.contains('is-expanded')).toBe(true);
    expect(spy.lastEvent?.detail).toEqual({ expanded: true });
  });

  it('clicking close, or the backdrop, collapses', async () => {
    const { root, waitForChanges } = await render<HTMLGsSideNavElement>(
      <gs-side-nav items={ITEMS} expanded />,
    );
    await waitForChanges();
    root.shadowRoot?.querySelector<HTMLButtonElement>('.gs-snav-close')?.click();
    await waitForChanges();
    expect(root.expanded).toBe(false);

    root.expanded = true;
    await waitForChanges();
    root.shadowRoot?.querySelector<HTMLElement>('.gs-snav-backdrop')?.click();
    await waitForChanges();
    expect(root.expanded).toBe(false);
  });

  it('Escape collapses an expanded sidebar', async () => {
    const { root, waitForChanges } = await render<HTMLGsSideNavElement>(
      <gs-side-nav items={ITEMS} expanded />,
    );
    await waitForChanges();
    root.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true }),
    );
    await waitForChanges();
    expect(root.expanded).toBe(false);
  });

  it('clicking a leaf item emits gsItemSelect with id and item', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsSideNavElement>(
      <gs-side-nav items={ITEMS} />,
    );
    await waitForChanges();
    const spy = spyOnEvent('gsItemSelect');
    const buttons = root.shadowRoot?.querySelectorAll<HTMLButtonElement>('.gs-snav-item');
    const reports = Array.from(buttons ?? []).find((b: HTMLButtonElement) =>
      b.textContent?.includes('Reports'),
    );
    reports?.click();
    await waitForChanges();
    expect(spy.length).toBe(1);
    expect(spy.lastEvent?.detail.id).toBe('reports');
  });

  it('clicking a disabled item does not emit gsItemSelect', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsSideNavElement>(
      <gs-side-nav items={ITEMS} />,
    );
    await waitForChanges();
    const spy = spyOnEvent('gsItemSelect');
    const buttons = root.shadowRoot?.querySelectorAll<HTMLButtonElement>('.gs-snav-item');
    const disabled = Array.from(buttons ?? []).find((b: HTMLButtonElement) =>
      b.textContent?.includes('Compliance'),
    );
    disabled?.click();
    await waitForChanges();
    expect(spy.length).toBe(0);
  });

  it('clicking a group header toggles its accordion open and closed, without emitting gsItemSelect', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsSideNavElement>(
      <gs-side-nav items={ITEMS} />,
    );
    await waitForChanges();
    const spy = spyOnEvent('gsItemSelect');
    const group = root.shadowRoot?.querySelector('.gs-snav-group');
    expect(group?.classList.contains('is-open')).toBe(false);
    group?.querySelector<HTMLButtonElement>('.gs-snav-item')?.click();
    await waitForChanges();
    expect(group?.classList.contains('is-open')).toBe(true);
    expect(spy.length).toBe(0);
    group?.querySelector<HTMLButtonElement>('.gs-snav-item')?.click();
    await waitForChanges();
    expect(group?.classList.contains('is-open')).toBe(false);
  });

  it('auto-opens a group containing an active child', async () => {
    const withActiveChild: GSSideNavItem[] = [
      {
        id: 'accounts',
        label: 'Accounts',
        children: [{ id: 'accounts-1', label: 'Option 01', active: true }],
      },
    ];
    const { root, waitForChanges } = await render<HTMLGsSideNavElement>(
      <gs-side-nav items={withActiveChild} />,
    );
    await waitForChanges();
    expect(root.shadowRoot?.querySelector('.gs-snav-group')?.classList.contains('is-open')).toBe(
      true,
    );
  });

  it('renders footer actions with badges and emits gsFooterAction', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsSideNavElement>(
      <gs-side-nav
        items={ITEMS}
        footerActions={[{ id: 'bell', title: 'Notifications', icon: '<svg></svg>', badge: 3 }]}
      />,
    );
    await waitForChanges();
    const spy = spyOnEvent('gsFooterAction');
    const btn = root.shadowRoot?.querySelector<HTMLButtonElement>('.gs-snav-ftr-btn');
    expect(btn?.querySelector('.gs-snav-ftr-badge')?.textContent).toBe('3');
    btn?.click();
    await waitForChanges();
    expect(spy.lastEvent?.detail).toEqual({ id: 'bell' });
  });

  it('shows the avatar only when avatarLabel is set, and emits gsAvatarClick', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsSideNavElement>(
      <gs-side-nav items={ITEMS} avatarLabel="J" />,
    );
    await waitForChanges();
    const spy = spyOnEvent('gsAvatarClick');
    const avatar = root.shadowRoot?.querySelector<HTMLElement>('.gs-snav-avatar');
    expect(avatar?.textContent).toBe('J');
    avatar?.click();
    await waitForChanges();
    expect(spy.length).toBe(1);
  });

  it('omits the footer entirely when there are no actions and no avatar', async () => {
    const { root, waitForChanges } = await render<HTMLGsSideNavElement>(
      <gs-side-nav items={ITEMS} />,
    );
    await waitForChanges();
    expect(root.shadowRoot?.querySelector('.gs-snav-footer')).toBeNull();
  });
});
