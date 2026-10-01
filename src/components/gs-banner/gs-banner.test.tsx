import { render, describe, it, expect } from '@stencil/vitest';

describe('gs-banner (browser)', () => {
  it('shows a visible focus ring on the close button via keyboard focus', async () => {
    const { root } = await render<HTMLGsBannerElement>(<gs-banner heading="Closable" />);
    const close = root.shadowRoot?.querySelector<HTMLButtonElement>('.gs-banner-close');
    close?.focus();
    expect(close?.matches(':focus-visible')).toBe(true);
  });

  it('dismisses on a real click, running the actual CSS transition end-to-end', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsBannerElement>(
      <gs-banner heading="Bye" />,
    );
    const closeSpy = spyOnEvent('gsClose');
    root.shadowRoot?.querySelector<HTMLButtonElement>('.gs-banner-close')?.click();
    await waitForChanges();

    await new Promise<void>((resolve) => {
      root.addEventListener('gsClose', () => resolve(), { once: true });
    });

    expect(closeSpy.length).toBe(1);
    expect(root.style.display).toBe('none');
  });
});
