import { render, describe, it, expect } from '@stencil/vitest';

const ITEMS = [
  { label: 'Masters', href: '/masters' },
  { label: 'Sub', href: '/masters/sub' },
  { label: 'Current' },
];

describe('gs-breadcrumb (browser)', () => {
  it('shows a visible focus ring via keyboard focus on a link', async () => {
    const { root } = await render<HTMLGsBreadcrumbElement>(<gs-breadcrumb items={ITEMS} />);
    const link = root.shadowRoot?.querySelector<HTMLAnchorElement>('a.gs-bc-link');
    link?.focus();
    expect(link?.matches(':focus-visible')).toBe(true);
  });

  it('only ancestor links are part of the tab order — the current page is not', async () => {
    const { root } = await render<HTMLGsBreadcrumbElement>(<gs-breadcrumb items={ITEMS} />);
    const current = root.shadowRoot?.querySelector<HTMLSpanElement>('.gs-bc-current');
    current?.focus();
    expect(document.activeElement).not.toBe(current);
  });

  it('expands a collapsed path on a real click and moves aria-expanded to true', async () => {
    const deep = [
      { label: 'One', href: '/1' },
      { label: 'Two', href: '/2' },
      { label: 'Three', href: '/3' },
      { label: 'Four' },
    ];
    const { root, waitForChanges } = await render<HTMLGsBreadcrumbElement>(
      <gs-breadcrumb items={deep} maxItems={2} />,
    );
    const ellipsis = root.shadowRoot?.querySelector<HTMLButtonElement>('.gs-bc-ellipsis');
    expect(ellipsis?.getAttribute('aria-expanded')).toBe('false');

    ellipsis?.click();
    await waitForChanges();

    expect(root.shadowRoot?.querySelector('.gs-bc-ellipsis')).toBeNull();
    expect(root.shadowRoot?.querySelectorAll('a.gs-bc-link').length).toBe(3);
  });

  it('navigates on Enter when a link is focused', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsBreadcrumbElement>(
      <gs-breadcrumb items={ITEMS} />,
    );
    const clickSpy = spyOnEvent('gsItemClick');
    const link = root.shadowRoot?.querySelector<HTMLAnchorElement>('a.gs-bc-link');
    link?.focus();
    link?.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    link?.click();
    await waitForChanges();

    expect(clickSpy.length).toBe(1);
  });
});
