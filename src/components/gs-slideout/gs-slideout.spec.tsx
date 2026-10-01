import { render, describe, it, expect } from '@stencil/vitest';

describe('gs-slideout', () => {
  it('stays mounted (unlike gs-modal) but marks itself aria-hidden while closed', async () => {
    const { root } = await render<HTMLGsSlideoutElement>(
      <gs-slideout heading="Hidden">
        <p>Body</p>
      </gs-slideout>,
    );
    const panel = root.shadowRoot?.querySelector('.gs-so-panel');
    expect(panel).not.toBeNull();
    expect(panel?.getAttribute('aria-hidden')).toBe('true');
    expect(panel?.classList.contains('is-open')).toBe(false);
    expect(root.shadowRoot?.querySelector('.gs-so-overlay')).toBeNull();
  });

  it('renders a labelled, non-hidden dialog when open', async () => {
    const { root } = await render<HTMLGsSlideoutElement>(
      <gs-slideout open heading="Vessel Details">
        <p>Body</p>
      </gs-slideout>,
    );
    const panel = root.shadowRoot?.querySelector('.gs-so-panel');
    expect(panel?.getAttribute('role')).toBe('dialog');
    expect(panel?.getAttribute('aria-modal')).toBe('true');
    expect(panel?.getAttribute('aria-hidden')).toBeNull();
    expect(panel?.classList.contains('is-open')).toBe(true);
    expect(root.shadowRoot?.querySelector('.gs-so-overlay')).not.toBeNull();
    expect(root.shadowRoot?.querySelector('.gs-so-title')?.textContent).toBe('Vessel Details');
  });

  it('defaults to side=right, width=480', async () => {
    const { root } = await render<HTMLGsSlideoutElement>(<gs-slideout open />);
    expect(root.getAttribute('side')).toBe('right');
    expect(root.style.getPropertyValue('--gs-so-width')).toBe('480px');
  });

  it('close button emits gsClose', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsSlideoutElement>(
      <gs-slideout open heading="Panel" />,
    );
    const closeSpy = spyOnEvent('gsClose');
    root.shadowRoot?.querySelector<HTMLButtonElement>('.gs-so-close')?.click();
    await waitForChanges();
    expect(closeSpy.length).toBe(1);
  });

  it('hides the close button when closable=false', async () => {
    const { root } = await render<HTMLGsSlideoutElement>(
      <gs-slideout open heading="Mandatory" closable={false} />,
    );
    expect(root.shadowRoot?.querySelector('.gs-so-close')).toBeNull();
  });

  it('backdrop click emits gsClose when maskClosable (default)', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsSlideoutElement>(
      <gs-slideout open heading="Panel" />,
    );
    const closeSpy = spyOnEvent('gsClose');
    root.shadowRoot
      ?.querySelector<HTMLDivElement>('.gs-so-overlay')
      ?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await waitForChanges();
    expect(closeSpy.length).toBe(1);
  });

  it('backdrop click is ignored when maskClosable=false', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsSlideoutElement>(
      <gs-slideout open heading="Panel" maskClosable={false} />,
    );
    const closeSpy = spyOnEvent('gsClose');
    root.shadowRoot
      ?.querySelector<HTMLDivElement>('.gs-so-overlay')
      ?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await waitForChanges();
    expect(closeSpy.length).toBe(0);
  });

  it('announces the panel opening via a live region, and clears it on close', async () => {
    const { root, waitForChanges } = await render<HTMLGsSlideoutElement>(
      <gs-slideout heading="Vessel Details" />,
    );
    expect(root.shadowRoot?.querySelector('.gs-so-announce')?.textContent).toBe('');

    root.open = true;
    await waitForChanges();
    expect(root.shadowRoot?.querySelector('.gs-so-announce')?.textContent).toBe(
      'Panel opened: Vessel Details',
    );

    root.open = false;
    await waitForChanges();
    expect(root.shadowRoot?.querySelector('.gs-so-announce')?.textContent).toBe('');
  });
});
