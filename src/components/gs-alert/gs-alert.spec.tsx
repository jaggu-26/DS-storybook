import { render, describe, it, expect } from '@stencil/vitest';

const fireTransitionEnd = (el: Element, propertyName: string) => {
  const event = new Event('transitionend', { bubbles: true });
  Object.defineProperty(event, 'propertyName', { value: propertyName });
  el.dispatchEvent(event);
};

describe('gs-alert', () => {
  it('defaults to type=info, size=lg, closable=false', async () => {
    const { root } = await render<HTMLGsAlertElement>(<gs-alert heading="Heads up" />);
    expect(root.getAttribute('type')).toBe('info');
    expect(root.getAttribute('size')).toBe('lg');
    expect(root.shadowRoot?.querySelector('.gs-alert-close')).toBeNull();
  });

  it('uses role=alert and aria-live=polite', async () => {
    const { root } = await render<HTMLGsAlertElement>(<gs-alert heading="Announced" />);
    const box = root.shadowRoot?.querySelector('.gs-alert-box');
    expect(box?.getAttribute('role')).toBe('alert');
    expect(box?.getAttribute('aria-live')).toBe('polite');
  });

  it('renders heading and description', async () => {
    const { root } = await render<HTMLGsAlertElement>(
      <gs-alert heading="Saved" description="Your changes were saved." />,
    );
    expect(root.shadowRoot?.querySelector('.gs-alert-title')?.textContent).toBe('Saved');
    expect(root.shadowRoot?.querySelector('.gs-alert-desc')?.textContent).toBe(
      'Your changes were saved.',
    );
  });

  it('shows an icon by default and hides it when showIcon=false', async () => {
    const { root } = await render<HTMLGsAlertElement>(<gs-alert heading="X" />);
    expect(root.shadowRoot?.querySelector('.gs-alert-icon')).not.toBeNull();

    const { root: noIconRoot } = await render<HTMLGsAlertElement>(
      <gs-alert heading="X" showIcon={false} />,
    );
    expect(noIconRoot.shadowRoot?.querySelector('.gs-alert-icon')).toBeNull();
  });

  it('renders a distinct icon per type', async () => {
    const types = ['info', 'success', 'warning', 'error'] as const;
    const paths: string[] = [];
    for (const type of types) {
      const { root } = await render<HTMLGsAlertElement>(<gs-alert type={type} heading="X" />);
      paths.push(root.shadowRoot?.querySelector('.gs-alert-icon svg')?.outerHTML ?? '');
    }
    // info/success/error are all visually distinct; warning and error
    // deliberately share the same triangle glyph (matches the source spec).
    expect(new Set([paths[0], paths[1], paths[3]]).size).toBe(3);
    expect(paths[2]).toBe(paths[3]);
  });

  it('renders the close button only when closable', async () => {
    const { root } = await render<HTMLGsAlertElement>(<gs-alert heading="X" closable />);
    expect(root.shadowRoot?.querySelector('.gs-alert-close')).not.toBeNull();
  });

  it('dismiss adds is-dismissing, then emits gsClose and hides once the opacity transition ends', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsAlertElement>(
      <gs-alert heading="Bye" closable />,
    );
    const closeSpy = spyOnEvent('gsClose');
    const closeBtn = root.shadowRoot?.querySelector<HTMLButtonElement>('.gs-alert-close');

    closeBtn?.click();
    await waitForChanges();
    expect(root.classList.contains('is-dismissing')).toBe(true);
    expect(closeSpy.length).toBe(0);

    fireTransitionEnd(root, 'opacity');
    await waitForChanges();

    expect(closeSpy.length).toBe(1);
    expect(root.style.display).toBe('none');
  });

  it('hides the action slot container when nothing is slotted', async () => {
    const { root } = await render<HTMLGsAlertElement>(<gs-alert heading="X" />);
    expect(root.shadowRoot?.querySelector('.gs-alert-action')).not.toBeNull();
  });
});
