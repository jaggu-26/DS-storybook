import { render, describe, it, expect } from '@stencil/vitest';

const ITEMS = [
  { label: 'Masters', href: '/masters' },
  { label: 'Sub', href: '/masters/sub' },
  { label: 'Current' },
];

describe('gs-breadcrumb', () => {
  it('renders one item per entry, separated by separators', async () => {
    const { root } = await render<HTMLGsBreadcrumbElement>(<gs-breadcrumb items={ITEMS} />);
    const items = root.shadowRoot?.querySelectorAll('.gs-bc-item');
    const seps = root.shadowRoot?.querySelectorAll('.gs-bc-sep');
    expect(items?.length).toBe(3);
    expect(seps?.length).toBe(2);
  });

  it('renders items with href as links', async () => {
    const { root } = await render<HTMLGsBreadcrumbElement>(<gs-breadcrumb items={ITEMS} />);
    const links = root.shadowRoot?.querySelectorAll('a.gs-bc-link');
    expect(links?.length).toBe(2);
    expect(links?.[0].getAttribute('href')).toBe('/masters');
  });

  it('renders the item without href as the non-interactive current page', async () => {
    const { root } = await render<HTMLGsBreadcrumbElement>(<gs-breadcrumb items={ITEMS} />);
    const current = root.shadowRoot?.querySelector('.gs-bc-current');
    expect(current?.getAttribute('aria-current')).toBe('page');
    expect(current?.textContent?.trim()).toBe('Current');
  });

  it('renders a disabled item as a non-interactive span', async () => {
    const { root } = await render<HTMLGsBreadcrumbElement>(
      <gs-breadcrumb items={[{ label: 'Masters', href: '/masters', disabled: true }]} />,
    );
    const disabled = root.shadowRoot?.querySelector('.gs-bc-link.is-disabled');
    expect(disabled?.tagName).toBe('SPAN');
    expect(disabled?.getAttribute('aria-disabled')).toBe('true');
  });

  it('emits gsItemClick with item and index when a link is clicked', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsBreadcrumbElement>(
      <gs-breadcrumb items={ITEMS} />,
    );
    const clickSpy = spyOnEvent('gsItemClick');
    const link = root.shadowRoot?.querySelector<HTMLAnchorElement>('a.gs-bc-link');
    link?.click();
    await waitForChanges();

    expect(clickSpy.length).toBe(1);
    expect(clickSpy.lastEvent?.detail).toEqual({ item: ITEMS[0], index: 0 });
  });

  it('reflects size as a host attribute', async () => {
    const { root } = await render<HTMLGsBreadcrumbElement>(
      <gs-breadcrumb items={ITEMS} size="lg" />,
    );
    expect(root.getAttribute('size')).toBe('lg');
  });

  it('does not collapse when item count is within maxItems', async () => {
    const { root } = await render<HTMLGsBreadcrumbElement>(
      <gs-breadcrumb items={ITEMS} maxItems={5} />,
    );
    expect(root.shadowRoot?.querySelector('.gs-bc-ellipsis')).toBeNull();
  });

  it('collapses to an ellipsis, keeping the root and the tail, when item count exceeds maxItems', async () => {
    const deep = [
      { label: 'One', href: '/1' },
      { label: 'Two', href: '/2' },
      { label: 'Three', href: '/3' },
      { label: 'Four', href: '/4' },
      { label: 'Five' },
    ];
    const { root } = await render<HTMLGsBreadcrumbElement>(
      <gs-breadcrumb items={deep} maxItems={3} />,
    );
    const ellipsis = root.shadowRoot?.querySelector('.gs-bc-ellipsis');
    expect(ellipsis).not.toBeNull();
    expect(ellipsis?.getAttribute('aria-expanded')).toBe('false');

    const items = root.shadowRoot?.querySelectorAll('.gs-bc-item');
    // root + ellipsis + (maxItems - 1) tail items = 4
    expect(items?.length).toBe(4);
  });

  it('expands the full path when the ellipsis is clicked', async () => {
    const deep = [
      { label: 'One', href: '/1' },
      { label: 'Two', href: '/2' },
      { label: 'Three', href: '/3' },
      { label: 'Four', href: '/4' },
      { label: 'Five' },
    ];
    const { root, waitForChanges } = await render<HTMLGsBreadcrumbElement>(
      <gs-breadcrumb items={deep} maxItems={3} />,
    );
    const ellipsis = root.shadowRoot?.querySelector<HTMLButtonElement>('.gs-bc-ellipsis');
    ellipsis?.click();
    await waitForChanges();

    expect(root.shadowRoot?.querySelector('.gs-bc-ellipsis')).toBeNull();
    expect(root.shadowRoot?.querySelectorAll('.gs-bc-item').length).toBe(deep.length);
  });

  it('projects per-item icon slots keyed by original index', async () => {
    const { root } = await render<HTMLGsBreadcrumbElement>(
      <gs-breadcrumb items={ITEMS}>
        <span slot="icon-0">star</span>
      </gs-breadcrumb>,
    );
    expect(root.querySelector('[slot="icon-0"]')?.textContent).toBe('star');
  });
});
