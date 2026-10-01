import { render, describe, it, expect } from '@stencil/vitest';

describe('gs-popover', () => {
  it('does not render the panel until opened', async () => {
    const { root } = await render<HTMLGsPopoverElement>(
      <gs-popover>
        <button>Trigger</button>
        <div slot="content">Content</div>
      </gs-popover>,
    );
    expect(root.shadowRoot?.querySelector('.gs-popover')).toBeNull();
  });

  it('opens on trigger click (default trigger=click) and reflects via the open prop', async () => {
    const { root, waitForChanges } = await render<HTMLGsPopoverElement>(
      <gs-popover>
        <button>Trigger</button>
        <div slot="content">Content</div>
      </gs-popover>,
    );
    root.shadowRoot?.querySelector<HTMLElement>('.gs-pop-wrap')?.click();
    await waitForChanges();
    expect(root.open).toBe(true);
    expect(root.shadowRoot?.querySelector('.gs-popover')).not.toBeNull();
  });

  it('closing removes the panel from the DOM only after the exit transition timer', async () => {
    const { root, waitForChanges } = await render<HTMLGsPopoverElement>(
      <gs-popover open>
        <button>Trigger</button>
        <div slot="content">Content</div>
      </gs-popover>,
    );
    await waitForChanges();
    expect(root.shadowRoot?.querySelector('.gs-popover')).not.toBeNull();

    root.open = false;
    await waitForChanges();
    // still mounted immediately after closing — exit transition in progress
    expect(root.shadowRoot?.querySelector('.gs-popover')).not.toBeNull();
    expect(root.shadowRoot?.querySelector('.gs-popover')?.classList.contains('is-open')).toBe(
      false,
    );
  });

  it('emits gsOpenChange when open is toggled externally', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsPopoverElement>(
      <gs-popover>
        <button>Trigger</button>
        <div slot="content">Content</div>
      </gs-popover>,
    );
    const spy = spyOnEvent('gsOpenChange');
    root.open = true;
    await waitForChanges();
    expect(spy.length).toBe(1);
    expect(spy.lastEvent?.detail).toEqual({ open: true });
  });

  it('defaults panelRole to dialog', async () => {
    const { root, waitForChanges } = await render<HTMLGsPopoverElement>(
      <gs-popover open>
        <button>Trigger</button>
        <div slot="content">Content</div>
      </gs-popover>,
    );
    await waitForChanges();
    expect(root.shadowRoot?.querySelector('.gs-popover')?.getAttribute('role')).toBe('dialog');
  });

  it('applies minWidth as an inline style, converting numbers to px', async () => {
    const { root, waitForChanges } = await render<HTMLGsPopoverElement>(
      <gs-popover open minWidth={240}>
        <button>Trigger</button>
        <div slot="content">Content</div>
      </gs-popover>,
    );
    await waitForChanges();
    const panel = root.shadowRoot?.querySelector<HTMLElement>('.gs-popover');
    expect(panel?.style.minWidth).toBe('240px');
  });

  it('ignores trigger clicks entirely when trigger=hover', async () => {
    const { root, waitForChanges } = await render<HTMLGsPopoverElement>(
      <gs-popover trigger="hover">
        <button>Trigger</button>
        <div slot="content">Content</div>
      </gs-popover>,
    );
    root.shadowRoot?.querySelector<HTMLElement>('.gs-pop-wrap')?.click();
    await waitForChanges();
    expect(root.open).toBe(false);
  });
});
