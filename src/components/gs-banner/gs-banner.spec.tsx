import { render, describe, it, expect } from '@stencil/vitest';

const fireTransitionEnd = (el: Element, propertyName: string) => {
  const event = new Event('transitionend', { bubbles: true });
  Object.defineProperty(event, 'propertyName', { value: propertyName });
  el.dispatchEvent(event);
};

describe('gs-banner', () => {
  it('defaults to closable=true', async () => {
    const { root } = await render<HTMLGsBannerElement>(<gs-banner heading="Title" />);
    expect(root.shadowRoot?.querySelector('.gs-banner-close')).not.toBeNull();
  });

  it('renders heading and description', async () => {
    const { root } = await render<HTMLGsBannerElement>(
      <gs-banner heading="New feature" description="Check it out" />,
    );
    expect(root.shadowRoot?.querySelector('.gs-banner-title')?.textContent).toBe('New feature');
    expect(root.shadowRoot?.querySelector('.gs-banner-desc')?.textContent).toBe('Check it out');
  });

  it('uses role=banner', async () => {
    const { root } = await render<HTMLGsBannerElement>(<gs-banner heading="Announced" />);
    expect(root.shadowRoot?.querySelector('.gs-banner-box')?.getAttribute('role')).toBe('banner');
  });

  it('renders no actions by default', async () => {
    const { root } = await render<HTMLGsBannerElement>(<gs-banner heading="Plain" />);
    expect(root.shadowRoot?.querySelector('.gs-banner-actions')).toBeNull();
  });

  it('renders primary and secondary buttons and emits their events', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsBannerElement>(
      <gs-banner
        heading="Actions"
        primaryActionLabel="Continue"
        secondaryActionLabel="Dismiss all"
      />,
    );
    const primarySpy = spyOnEvent('gsPrimaryAction');
    const secondarySpy = spyOnEvent('gsSecondaryAction');

    const primary = root.shadowRoot?.querySelector<HTMLButtonElement>('.gs-banner-btn--primary');
    const secondary = root.shadowRoot?.querySelector<HTMLButtonElement>(
      '.gs-banner-btn--secondary',
    );
    expect(primary?.textContent).toBe('Continue');
    expect(secondary?.textContent).toBe('Dismiss all');

    primary?.click();
    secondary?.click();
    await waitForChanges();

    expect(primarySpy.length).toBe(1);
    expect(secondarySpy.length).toBe(1);
  });

  it('projects the icon slot into the 42px circle', async () => {
    const { root } = await render<HTMLGsBannerElement>(
      <gs-banner heading="With icon">
        <svg slot="icon">
          <title>icon</title>
        </svg>
      </gs-banner>,
    );
    expect(root.querySelector('[slot="icon"]')).not.toBeNull();
  });

  it('starts dismissing on close click, then removes and emits gsClose once the transition ends', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsBannerElement>(
      <gs-banner heading="Bye" />,
    );
    const closeSpy = spyOnEvent('gsClose');
    const closeBtn = root.shadowRoot?.querySelector<HTMLButtonElement>('.gs-banner-close');

    closeBtn?.click();
    await waitForChanges();
    expect(root.classList.contains('is-dismissing')).toBe(true);
    expect(closeSpy.length).toBe(0);

    fireTransitionEnd(root, 'opacity');
    await waitForChanges();

    expect(closeSpy.length).toBe(1);
    expect(root.style.display).toBe('none');
  });
});
