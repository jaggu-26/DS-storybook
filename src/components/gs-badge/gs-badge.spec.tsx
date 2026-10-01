import { render, describe, it, expect } from '@stencil/vitest';

describe('gs-badge', () => {
  it('defaults to Count-Neutral', async () => {
    const { root } = await render<HTMLGsBadgeElement>(<gs-badge count={7} />);
    expect(root.getAttribute('type')).toBe('Count-Neutral');
  });

  it('renders the count value', async () => {
    const { root } = await render<HTMLGsBadgeElement>(<gs-badge type="Count-Alert" count={3} />);
    expect(root.shadowRoot?.querySelector('.gs-badge-count')?.textContent).toBe('3');
  });

  it('hides the badge entirely when count is 0', async () => {
    const { root } = await render<HTMLGsBadgeElement>(<gs-badge count={0} />);
    expect(root.style.display).toBe('none');
  });

  it('hides the badge entirely when count is omitted', async () => {
    const { root } = await render<HTMLGsBadgeElement>(<gs-badge />);
    expect(root.style.display).toBe('none');
  });

  it('renders {max}+ once count exceeds max', async () => {
    const { root } = await render<HTMLGsBadgeElement>(
      <gs-badge type="Count-Alert" count={120} max={99} />,
    );
    expect(root.shadowRoot?.querySelector('.gs-badge-count')?.textContent).toBe('99+');
  });

  it('defaults max to 99', async () => {
    const { root } = await render<HTMLGsBadgeElement>(<gs-badge count={150} />);
    expect(root.shadowRoot?.querySelector('.gs-badge-count')?.textContent).toBe('99+');
  });

  it('shows an empty placeholder while loading, even with a count set', async () => {
    const { root } = await render<HTMLGsBadgeElement>(<gs-badge count={7} loading />);
    const count = root.shadowRoot?.querySelector('.gs-badge-count');
    expect(count?.textContent).toBe('');
    expect(count?.classList.contains('is-loading')).toBe(true);
    expect(root.style.display).not.toBe('none');
  });

  it('renders an empty dot for Dot types', async () => {
    const { root } = await render<HTMLGsBadgeElement>(<gs-badge type="Dot-Success" />);
    const dot = root.shadowRoot?.querySelector('.gs-badge-dot');
    expect(dot).not.toBeNull();
    expect(dot?.textContent).toBe('');
    expect(root.shadowRoot?.querySelector('.gs-badge-count')).toBeNull();
  });

  it('renders the NEW label for type=new', async () => {
    const { root } = await render<HTMLGsBadgeElement>(<gs-badge type="new" />);
    expect(root.shadowRoot?.querySelector('.gs-badge-new')?.textContent).toBe('NEW');
  });

  it('is always aria-hidden', async () => {
    const types: HTMLGsBadgeElement['type'][] = ['Count-Neutral', 'Dot-Alert', 'new'];
    for (const type of types) {
      const { root } = await render<HTMLGsBadgeElement>(<gs-badge type={type} count={1} />);
      expect(root.getAttribute('aria-hidden')).toBe('true');
    }
  });

  it('reflects animated as a host attribute', async () => {
    const { root } = await render<HTMLGsBadgeElement>(<gs-badge count={1} animated />);
    expect(root.hasAttribute('animated')).toBe(true);
  });
});
