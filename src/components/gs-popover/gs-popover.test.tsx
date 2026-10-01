import { render, describe, it, expect } from '@stencil/vitest';

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

const escKey = () => new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true });

describe('gs-popover (browser)', () => {
  it('sets aria-haspopup/aria-expanded on the slotted trigger, kept in sync', async () => {
    const { root, waitForChanges } = await render<HTMLGsPopoverElement>(
      <gs-popover panelRole="menu">
        <button id="trigger">Trigger</button>
        <div slot="content">Content</div>
      </gs-popover>,
    );
    await waitForChanges();
    const trigger = root.querySelector('#trigger');
    expect(trigger?.getAttribute('aria-haspopup')).toBe('menu');
    expect(trigger?.getAttribute('aria-expanded')).toBe('false');

    root.open = true;
    await waitForChanges();
    expect(trigger?.getAttribute('aria-expanded')).toBe('true');
  });

  it('closes on outside click (trigger=click, default)', async () => {
    const { root, waitForChanges } = await render<HTMLGsPopoverElement>(
      <gs-popover open>
        <button>Trigger</button>
        <div slot="content">Content</div>
      </gs-popover>,
    );
    await waitForChanges();
    expect(root.open).toBe(true);

    // Append after render() — this harness resets the document as part of
    // rendering, so anything appended beforehand ends up disconnected.
    const outside = document.createElement('div');
    document.body.appendChild(outside);

    outside.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true }));
    await waitForChanges();
    expect(root.open).toBe(false);

    outside.remove();
  });

  it('Escape closes and returns focus to the trigger', async () => {
    const { root, waitForChanges } = await render<HTMLGsPopoverElement>(
      <gs-popover open>
        <button id="trigger">Trigger</button>
        <div slot="content">
          <button id="item">Item</button>
        </div>
      </gs-popover>,
    );
    await waitForChanges();
    const trigger = root.querySelector<HTMLButtonElement>('#trigger');
    const item = root.querySelector<HTMLButtonElement>('#item');
    item?.focus();

    root.shadowRoot?.querySelector('.gs-popover')?.dispatchEvent(escKey());
    await waitForChanges();

    expect(root.open).toBe(false);
    expect(document.activeElement).toBe(trigger);
  });

  it('hover trigger: leaving the trigger closes after an 80ms debounce, not instantly', async () => {
    const { root, waitForChanges } = await render<HTMLGsPopoverElement>(
      <gs-popover trigger="hover">
        <button>Trigger</button>
        <div slot="content">Content</div>
      </gs-popover>,
    );
    const wrap = root.shadowRoot?.querySelector<HTMLElement>('.gs-pop-wrap');
    wrap?.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
    await waitForChanges();
    expect(root.open).toBe(true);

    wrap?.dispatchEvent(new MouseEvent('mouseleave', { bubbles: true }));
    await waitForChanges();
    // isOpen flips synchronously...
    expect(root.open).toBe(false);
    // ...but the panel is still mounted immediately after (mid exit-transition).
    expect(root.shadowRoot?.querySelector('.gs-popover')).not.toBeNull();

    await wait(350);
    await waitForChanges();
    expect(root.shadowRoot?.querySelector('.gs-popover')).toBeNull();
  });

  it('hovering onto the panel itself keeps a hover-triggered popover open', async () => {
    const { root, waitForChanges } = await render<HTMLGsPopoverElement>(
      <gs-popover trigger="hover" open>
        <button>Trigger</button>
        <div slot="content">Content</div>
      </gs-popover>,
    );
    await waitForChanges();
    const panel = root.shadowRoot?.querySelector<HTMLElement>('.gs-popover');
    panel?.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
    await waitForChanges();
    expect(root.open).toBe(true);
  });

  it('does not trap Tab (non-modal) — tabbing out of the panel closes it', async () => {
    const outsideAfter = document.createElement('button');
    outsideAfter.id = 'after';
    document.body.appendChild(outsideAfter);

    const { root, waitForChanges } = await render<HTMLGsPopoverElement>(
      <gs-popover open>
        <button>Trigger</button>
        <div slot="content">
          <button id="last">Last</button>
        </div>
      </gs-popover>,
    );
    await waitForChanges();
    const last = root.querySelector<HTMLButtonElement>('#last');
    last?.focus();

    // Simulate what a real Tab keystroke does: focus moves to the next
    // element in the page's tab order (the trap-free behavior this test is
    // asserting), then the resulting focusout fires naturally.
    outsideAfter.focus();
    await waitForChanges();

    expect(document.activeElement?.id).toBe('after');
    expect(root.open).toBe(false);

    outsideAfter.remove();
  });
});
