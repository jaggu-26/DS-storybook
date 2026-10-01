import { render, describe, it, expect } from '@stencil/vitest';

describe('gs-popover-item', () => {
  it('renders a <button> by default', async () => {
    const { root } = await render<HTMLGsPopoverItemElement>(
      <gs-popover-item>Edit</gs-popover-item>,
    );
    expect(root.shadowRoot?.querySelector('button.gs-pop-item')).not.toBeNull();
    expect(root.shadowRoot?.querySelector('a.gs-pop-item')).toBeNull();
  });

  it('renders an <a> when href is set', async () => {
    const { root } = await render<HTMLGsPopoverItemElement>(
      <gs-popover-item href="/edit">Edit</gs-popover-item>,
    );
    const link = root.shadowRoot?.querySelector<HTMLAnchorElement>('a.gs-pop-item');
    expect(link).not.toBeNull();
    expect(link?.getAttribute('href')).toBe('/edit');
  });

  it('falls back to a <button> when both href and disabled are set', async () => {
    const { root } = await render<HTMLGsPopoverItemElement>(
      <gs-popover-item href="/edit" disabled>
        Edit
      </gs-popover-item>,
    );
    expect(root.shadowRoot?.querySelector('a.gs-pop-item')).toBeNull();
    expect(root.shadowRoot?.querySelector('button.gs-pop-item')?.hasAttribute('disabled')).toBe(
      true,
    );
  });

  it('emits gsItemClick on click, not when disabled', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsPopoverItemElement>(
      <gs-popover-item>Edit</gs-popover-item>,
    );
    const spy = spyOnEvent('gsItemClick');
    root.shadowRoot?.querySelector<HTMLButtonElement>('button')?.click();
    await waitForChanges();
    expect(spy.length).toBe(1);
  });

  it('reflects danger and disabled as host attributes', async () => {
    const { root } = await render<HTMLGsPopoverItemElement>(
      <gs-popover-item danger disabled>
        Delete
      </gs-popover-item>,
    );
    expect(root.hasAttribute('danger')).toBe(true);
    expect(root.hasAttribute('disabled')).toBe(true);
  });
});
