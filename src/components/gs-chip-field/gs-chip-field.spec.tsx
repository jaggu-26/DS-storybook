import { render, describe, it, expect } from '@stencil/vitest';

describe('gs-chip-field', () => {
  it('renders the label', async () => {
    const { root } = await render<HTMLGsChipFieldElement>(<gs-chip-field label="Bruce Wayne" />);
    expect(root.shadowRoot?.querySelector('.gs-cf-label')?.textContent).toBe('Bruce Wayne');
  });

  it("builds the close button's accessible name from the label", async () => {
    const { root } = await render<HTMLGsChipFieldElement>(<gs-chip-field label="Bruce Wayne" />);
    const close = root.shadowRoot?.querySelector('.gs-cf-close');
    expect(close?.getAttribute('aria-label')).toBe('Remove Bruce Wayne');
    expect(close?.tagName).toBe('BUTTON');
  });

  it('emits gsRemove when the close button is clicked', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsChipFieldElement>(
      <gs-chip-field label="Batman" />,
    );
    const removeSpy = spyOnEvent('gsRemove');
    const close = root.shadowRoot?.querySelector<HTMLButtonElement>('.gs-cf-close');
    close?.click();
    await waitForChanges();

    expect(removeSpy.length).toBe(1);
  });

  it('defaults to size sm and status default', async () => {
    const { root } = await render<HTMLGsChipFieldElement>(<gs-chip-field label="Batman" />);
    expect(root.getAttribute('size')).toBe('sm');
    expect(root.getAttribute('status')).toBe('default');
  });

  it('reflects size and status as host attributes', async () => {
    const { root } = await render<HTMLGsChipFieldElement>(
      <gs-chip-field label="Batman" size="lg" status="error" />,
    );
    expect(root.getAttribute('size')).toBe('lg');
    expect(root.getAttribute('status')).toBe('error');
  });

  it('projects avatar slot content', async () => {
    const { root } = await render<HTMLGsChipFieldElement>(
      <gs-chip-field label="Batman">
        <span slot="avatar">BW</span>
      </gs-chip-field>,
    );
    expect(root.querySelector('[slot="avatar"]')?.textContent).toBe('BW');
  });
});
