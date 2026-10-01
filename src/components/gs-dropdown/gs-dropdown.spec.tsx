import { render, describe, it, expect } from '@stencil/vitest';

const OPTIONS = [
  { value: 'sg', label: 'Singapore, SGP' },
  { value: 'rt', label: 'Rotterdam, NLD' },
  { value: 'fj', label: 'Fujairah, UAE' },
];

describe('gs-dropdown', () => {
  it('shows the placeholder when nothing is selected', async () => {
    const { root } = await render<HTMLGsDropdownElement>(
      <gs-dropdown options={OPTIONS} placeholder="Pick a port…" />,
    );
    const display = root.shadowRoot?.querySelector('.gs-dd-display');
    expect(display?.textContent).toBe('Pick a port…');
    expect(display?.classList.contains('is-placeholder')).toBe(true);
  });

  it('opens on trigger click and reflects aria-expanded', async () => {
    const { root, waitForChanges } = await render<HTMLGsDropdownElement>(
      <gs-dropdown options={OPTIONS} />,
    );
    const trigger = root.shadowRoot?.querySelector<HTMLElement>('.gs-dd-trigger');
    expect(trigger?.getAttribute('aria-expanded')).toBe('false');

    trigger?.click();
    await waitForChanges();

    expect(trigger?.getAttribute('aria-expanded')).toBe('true');
    expect(root.shadowRoot?.querySelector('.gs-dd-panel')).not.toBeNull();
    expect(root.shadowRoot?.querySelectorAll('.gs-dd-item').length).toBe(3);
  });

  it('does not open when disabled', async () => {
    const { root, waitForChanges } = await render<HTMLGsDropdownElement>(
      <gs-dropdown options={OPTIONS} disabled />,
    );
    root.shadowRoot?.querySelector<HTMLElement>('.gs-dd-trigger')?.click();
    await waitForChanges();
    expect(root.shadowRoot?.querySelector('.gs-dd-panel')).toBeNull();
  });

  it('selects an option, closes the panel, and emits gsChange (single)', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsDropdownElement>(
      <gs-dropdown options={OPTIONS} />,
    );
    const changeSpy = spyOnEvent('gsChange');
    root.shadowRoot?.querySelector<HTMLElement>('.gs-dd-trigger')?.click();
    await waitForChanges();

    const items = root.shadowRoot?.querySelectorAll<HTMLElement>('.gs-dd-item');
    items?.[1].click();
    await waitForChanges();

    expect(root.value).toBe('rt');
    expect(changeSpy.length).toBe(1);
    expect(changeSpy.lastEvent?.detail).toEqual({ value: 'rt' });
    expect(root.shadowRoot?.querySelector('.gs-dd-panel')).toBeNull();
    expect(root.shadowRoot?.querySelector('.gs-dd-display')?.textContent).toBe('Rotterdam, NLD');
  });

  it('filters the list by label as the search term changes', async () => {
    const { root, waitForChanges } = await render<HTMLGsDropdownElement>(
      <gs-dropdown options={OPTIONS} />,
    );
    root.shadowRoot?.querySelector<HTMLElement>('.gs-dd-trigger')?.click();
    await waitForChanges();

    const search = root.shadowRoot?.querySelector<HTMLInputElement>('.gs-dd-search');
    search!.value = 'sing';
    search?.dispatchEvent(new Event('input'));
    await waitForChanges();

    const items = root.shadowRoot?.querySelectorAll<HTMLElement>('.gs-dd-item');
    expect(items?.length).toBe(1);
    expect(items?.[0].textContent).toContain('Singapore');
  });

  it('shows an empty state when no options match', async () => {
    const { root, waitForChanges } = await render<HTMLGsDropdownElement>(
      <gs-dropdown options={OPTIONS} />,
    );
    root.shadowRoot?.querySelector<HTMLElement>('.gs-dd-trigger')?.click();
    await waitForChanges();

    const search = root.shadowRoot?.querySelector<HTMLInputElement>('.gs-dd-search');
    search!.value = 'zzz';
    search?.dispatchEvent(new Event('input'));
    await waitForChanges();

    expect(root.shadowRoot?.querySelector('.gs-dd-empty')).not.toBeNull();
  });

  it('shows and wires the clear button once a value is selected', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsDropdownElement>(
      <gs-dropdown options={OPTIONS} value="sg" />,
    );
    const changeSpy = spyOnEvent('gsChange');
    const clear = root.shadowRoot?.querySelector<HTMLButtonElement>('.gs-dd-clear');
    expect(clear?.getAttribute('aria-label')).toBe('Clear selection');

    clear?.click();
    await waitForChanges();

    expect(root.value).toBe('');
    expect(changeSpy.length).toBe(1);
  });

  it('reflects an error message and applies the error state', async () => {
    const { root } = await render<HTMLGsDropdownElement>(
      <gs-dropdown options={OPTIONS} error="This field is required" />,
    );
    expect(root.getAttribute('error')).toBe('This field is required');
    const help = root.shadowRoot?.querySelector('.gs-dd-help');
    expect(help?.classList.contains('is-error')).toBe(true);
    expect(help?.textContent).toBe('This field is required');
  });

  it('renders a required marker next to the label', async () => {
    const { root } = await render<HTMLGsDropdownElement>(
      <gs-dropdown options={OPTIONS} label="Port" required />,
    );
    expect(root.shadowRoot?.querySelector('.gs-dd-required')).not.toBeNull();
  });

  it('groups options and renders one group label per distinct group', async () => {
    const grouped = [
      { value: 'a', label: 'Alpha', group: 'Group A' },
      { value: 'b', label: 'Beta', group: 'Group A' },
      { value: 'c', label: 'Gamma', group: 'Group B' },
    ];
    const { root, waitForChanges } = await render<HTMLGsDropdownElement>(
      <gs-dropdown options={grouped} />,
    );
    root.shadowRoot?.querySelector<HTMLElement>('.gs-dd-trigger')?.click();
    await waitForChanges();

    const groupLabels = root.shadowRoot?.querySelectorAll('.gs-dd-group-label');
    expect(groupLabels?.length).toBe(2);
    expect(groupLabels?.[0].textContent).toBe('Group A');
    expect(groupLabels?.[1].textContent).toBe('Group B');
  });

  it('multi-select: toggling items does not commit until Apply is clicked', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsDropdownElement>(
      <gs-dropdown options={OPTIONS} multiple />,
    );
    const changeSpy = spyOnEvent('gsChange');
    root.shadowRoot?.querySelector<HTMLElement>('.gs-dd-trigger')?.click();
    await waitForChanges();

    const items = root.shadowRoot?.querySelectorAll<HTMLElement>('.gs-dd-item');
    items?.[0].click();
    items?.[1].click();
    await waitForChanges();

    expect(changeSpy.length).toBe(0);
    expect(root.value).toEqual('');

    root.shadowRoot?.querySelector<HTMLButtonElement>('.gs-dd-apply')?.click();
    await waitForChanges();

    expect(changeSpy.length).toBe(1);
    expect(root.value).toEqual(['sg', 'rt']);
    expect(root.shadowRoot?.querySelector('.gs-dd-panel')).toBeNull();
  });

  it('multi-select: renders a chip per selected value with a remove button', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsDropdownElement>(
      <gs-dropdown options={OPTIONS} multiple value={['sg', 'rt']} />,
    );
    const changeSpy = spyOnEvent('gsChange');
    const chips = root.shadowRoot?.querySelectorAll('.gs-dd-chip');
    expect(chips?.length).toBe(2);

    root.shadowRoot?.querySelector<HTMLButtonElement>('.gs-dd-chip-del')?.click();
    await waitForChanges();

    expect(root.value).toEqual(['rt']);
    expect(changeSpy.length).toBe(1);
  });

  it('multi-select: Clear All immediately commits an empty selection', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsDropdownElement>(
      <gs-dropdown options={OPTIONS} multiple value={['sg', 'rt']} label="Ports" />,
    );
    const changeSpy = spyOnEvent('gsChange');
    root.shadowRoot?.querySelector<HTMLButtonElement>('.gs-dd-clear-all')?.click();
    await waitForChanges();

    expect(root.value).toEqual([]);
    expect(changeSpy.length).toBe(1);
  });

  it('reflects size and multiple as host attributes', async () => {
    const { root } = await render<HTMLGsDropdownElement>(
      <gs-dropdown options={OPTIONS} size="sm" multiple />,
    );
    expect(root.getAttribute('size')).toBe('sm');
    expect(root.hasAttribute('multiple')).toBe(true);
  });

  it('shows skeleton rows instead of the list while loading', async () => {
    const { root, waitForChanges } = await render<HTMLGsDropdownElement>(
      <gs-dropdown options={OPTIONS} loading />,
    );
    root.shadowRoot?.querySelector<HTMLElement>('.gs-dd-trigger')?.click();
    await waitForChanges();

    expect(root.shadowRoot?.querySelector('.gs-dd-loading')).not.toBeNull();
    expect(root.shadowRoot?.querySelector('.gs-dd-list')).toBeNull();
  });

  it('projects a per-option icon slot keyed by value', async () => {
    const { root, waitForChanges } = await render<HTMLGsDropdownElement>(
      <gs-dropdown options={OPTIONS}>
        <span slot="icon-sg">flag</span>
      </gs-dropdown>,
    );
    root.shadowRoot?.querySelector<HTMLElement>('.gs-dd-trigger')?.click();
    await waitForChanges();

    expect(root.querySelector('[slot="icon-sg"]')?.textContent).toBe('flag');
  });
});
