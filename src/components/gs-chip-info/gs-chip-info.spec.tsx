import { render, describe, it, expect } from '@stencil/vitest';

describe('gs-chip-info', () => {
  it('renders slotted label content', async () => {
    const { root } = await render<HTMLGsChipInfoElement>(<gs-chip-info>New</gs-chip-info>);
    expect(root.textContent?.trim()).toBe('New');
  });

  it('defaults to filled / grey / sm', async () => {
    const { root } = await render<HTMLGsChipInfoElement>(<gs-chip-info>Chip</gs-chip-info>);
    expect(root.getAttribute('variant')).toBe('filled');
    expect(root.getAttribute('color')).toBe('grey');
    expect(root.getAttribute('size')).toBe('sm');
  });

  it('reflects variant, color, and size as host attributes', async () => {
    const { root } = await render<HTMLGsChipInfoElement>(
      <gs-chip-info variant="outlined" color="blue" size="lg">
        Chip
      </gs-chip-info>,
    );
    expect(root.getAttribute('variant')).toBe('outlined');
    expect(root.getAttribute('color')).toBe('blue');
    expect(root.getAttribute('size')).toBe('lg');
  });
});
