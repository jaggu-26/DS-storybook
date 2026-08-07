import { render, describe, it, expect, vi } from '@stencil/vitest';

describe('gs-button', () => {
  it('renders with default variant and size', async () => {
    const { root } = await render(<gs-button>Save</gs-button>);
    expect(root.getAttribute('variant')).toBe('primary');
    expect(root.getAttribute('size')).toBe('md');
    expect(root).toHaveTextContent('Save');
  });

  it('reflects variant and size as attributes for CSS attribute-selector styling', async () => {
    const { root } = await render(
      <gs-button variant="danger" size="lg">
        Delete
      </gs-button>,
    );
    expect(root).toEqualAttribute('variant', 'danger');
    expect(root).toEqualAttribute('size', 'lg');
  });

  it('renders an <a> instead of a <button> when href is set', async () => {
    const { root } = await render(
      <gs-button href="https://example.com" target="_blank">
        Open link
      </gs-button>,
    );
    const link = root.shadowRoot?.querySelector('a');
    expect(link).not.toBeNull();
    expect(link?.getAttribute('href')).toBe('https://example.com');
    expect(link?.getAttribute('target')).toBe('_blank');
  });

  it('emits gsClick on a real click', async () => {
    const { root, waitForChanges } = await render(<gs-button>Save</gs-button>);
    const handler = vi.fn();
    root.addEventListener('gsClick', handler);

    root.shadowRoot?.querySelector('button')?.click();
    await waitForChanges();

    expect(handler).toHaveBeenCalledTimes(1);
  });

  it('does not emit gsClick when disabled', async () => {
    const { root, waitForChanges } = await render(<gs-button disabled>Save</gs-button>);
    const handler = vi.fn();
    root.addEventListener('gsClick', handler);

    root.shadowRoot?.querySelector('button')?.click();
    await waitForChanges();

    expect(handler).not.toHaveBeenCalled();
    expect(root.shadowRoot?.querySelector('button')).toHaveAttribute('disabled');
  });

  it('does not emit gsClick when loading, and shows a spinner', async () => {
    const { root, waitForChanges } = await render(<gs-button loading>Save</gs-button>);
    const handler = vi.fn();
    root.addEventListener('gsClick', handler);

    root.shadowRoot?.querySelector('button')?.click();
    await waitForChanges();

    expect(handler).not.toHaveBeenCalled();
    expect(root.shadowRoot?.querySelector('.gs-button__spinner')).not.toBeNull();
  });

  it('stretches full width when fullWidth is set', async () => {
    const { root } = await render(<gs-button fullWidth>Save</gs-button>);
    expect(root).toEqualAttribute('full-width', '');
  });
});
