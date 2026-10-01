import { render, describe, it, expect } from '@stencil/vitest';

describe('gs-popover-divider', () => {
  it('is decorative — role=separator, aria-hidden=true', async () => {
    const { root } = await render<HTMLGsPopoverDividerElement>(<gs-popover-divider />);
    expect(root.getAttribute('role')).toBe('separator');
    expect(root.getAttribute('aria-hidden')).toBe('true');
  });
});
