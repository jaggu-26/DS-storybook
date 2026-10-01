import { render, describe, it, expect } from '@stencil/vitest';
import type { GSTableColumn } from './gs-table';

interface Row extends Record<string, unknown> {
  id: number;
  name: string;
  age: number;
}

const COLUMNS: GSTableColumn[] = [
  { key: 'name', header: 'Name', sortable: true },
  { key: 'age', header: 'Age', sortable: true },
];

const ROWS: Row[] = [
  { id: 1, name: 'Charlie', age: 40 },
  { id: 2, name: 'Alice', age: 30 },
  { id: 3, name: 'Bob', age: 20 },
];

describe('gs-table', () => {
  it('renders headers and rows from columns/rows properties', async () => {
    const { root, waitForChanges } = await render<HTMLGsTableElement>(
      <gs-table columns={COLUMNS} rows={ROWS} />,
    );
    await waitForChanges();
    const headers = root.shadowRoot?.querySelectorAll('.gs-table-th');
    expect(headers?.length).toBe(2);
    expect(headers?.[0].textContent).toContain('Name');
    const rows = root.shadowRoot?.querySelectorAll('.gs-table-row');
    expect(rows?.length).toBe(3);
  });

  it('renders plain cell text from row[column.key] when no render fn is given', async () => {
    const { root, waitForChanges } = await render<HTMLGsTableElement>(
      <gs-table columns={COLUMNS} rows={ROWS} />,
    );
    await waitForChanges();
    const firstRowCells = root.shadowRoot
      ?.querySelectorAll('.gs-table-row')[0]
      .querySelectorAll('.gs-table-td');
    expect(firstRowCells?.[0].textContent).toBe('Charlie');
    expect(firstRowCells?.[1].textContent).toBe('40');
  });

  it('uses column.render to set innerHTML for a cell', async () => {
    const columns: GSTableColumn[] = [
      { key: 'name', header: 'Name', render: (v) => `<b>${v}</b>` },
    ];
    const { root, waitForChanges } = await render<HTMLGsTableElement>(
      <gs-table columns={columns} rows={ROWS} />,
    );
    await waitForChanges();
    const cell = root.shadowRoot?.querySelector('.gs-table-td');
    expect(cell?.querySelector('b')?.textContent).toBe('Charlie');
  });

  it('shows the empty message when rows is empty and not loading', async () => {
    const { root, waitForChanges } = await render<HTMLGsTableElement>(
      <gs-table columns={COLUMNS} rows={[]} emptyMessage="Nothing here" />,
    );
    await waitForChanges();
    expect(root.shadowRoot?.querySelector('.gs-table-empty-cell')?.textContent).toBe(
      'Nothing here',
    );
  });

  it('renders 3 skeleton rows when loading, instead of data or empty state', async () => {
    const { root, waitForChanges } = await render<HTMLGsTableElement>(
      <gs-table columns={COLUMNS} rows={ROWS} loading />,
    );
    await waitForChanges();
    expect(root.shadowRoot?.querySelectorAll('.gs-table-skeleton-row').length).toBe(3);
    expect(root.shadowRoot?.querySelector('.gs-table-row')).toBeNull();
  });

  it('clicking a sortable header cycles asc -> desc -> none and emits gsSort', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsTableElement>(
      <gs-table columns={COLUMNS} rows={ROWS} />,
    );
    await waitForChanges();
    const spy = spyOnEvent('gsSort');
    const nameHeader = root.shadowRoot?.querySelector<HTMLElement>('.gs-table-th--sortable');

    nameHeader?.click();
    await waitForChanges();
    expect(spy.lastEvent?.detail).toEqual({ key: 'name', direction: 'asc' });
    let cells = root.shadowRoot?.querySelectorAll('.gs-table-td');
    expect(cells?.[0].textContent).toBe('Alice');

    nameHeader?.click();
    await waitForChanges();
    expect(spy.lastEvent?.detail).toEqual({ key: 'name', direction: 'desc' });
    cells = root.shadowRoot?.querySelectorAll('.gs-table-td');
    expect(cells?.[0].textContent).toBe('Charlie');

    nameHeader?.click();
    await waitForChanges();
    expect(spy.lastEvent?.detail).toEqual({ key: undefined, direction: 'none' });
  });

  it('sortMode=server leaves row order untouched but still emits gsSort', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsTableElement>(
      <gs-table columns={COLUMNS} rows={ROWS} sortMode="server" />,
    );
    await waitForChanges();
    const spy = spyOnEvent('gsSort');
    root.shadowRoot?.querySelector<HTMLElement>('.gs-table-th--sortable')?.click();
    await waitForChanges();
    expect(spy.length).toBe(1);
    const cells = root.shadowRoot?.querySelectorAll('.gs-table-td');
    expect(cells?.[0].textContent).toBe('Charlie');
  });

  it('sets aria-sort on the active sortable header', async () => {
    const { root, waitForChanges } = await render<HTMLGsTableElement>(
      <gs-table columns={COLUMNS} rows={ROWS} />,
    );
    await waitForChanges();
    const header = root.shadowRoot?.querySelector<HTMLElement>('.gs-table-th--sortable');
    expect(header?.getAttribute('aria-sort')).toBe('none');
    header?.click();
    await waitForChanges();
    expect(header?.getAttribute('aria-sort')).toBe('ascending');
  });

  it('selectable adds a checkbox column and toggling a row emits gsSelectionChange', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsTableElement>(
      <gs-table columns={COLUMNS} rows={ROWS} selectable />,
    );
    await waitForChanges();
    expect(root.shadowRoot?.querySelector('.gs-table-th-cb')).not.toBeNull();
    const spy = spyOnEvent('gsSelectionChange');
    const rowCheckbox = root.shadowRoot?.querySelector<HTMLInputElement>(
      '.gs-table-row .gs-table-checkbox',
    );
    rowCheckbox!.checked = true;
    rowCheckbox?.dispatchEvent(new Event('change', { bubbles: true }));
    await waitForChanges();
    expect(spy.lastEvent?.detail).toEqual({ selectedRowKeys: [1] });
    expect(root.shadowRoot?.querySelector('.gs-table-row')?.classList.contains('is-selected')).toBe(
      true,
    );
  });

  it('clicking a row checkbox does not also emit gsRowClick', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsTableElement>(
      <gs-table columns={COLUMNS} rows={ROWS} selectable />,
    );
    await waitForChanges();
    const rowClickSpy = spyOnEvent('gsRowClick');
    root.shadowRoot?.querySelector<HTMLInputElement>('.gs-table-row .gs-table-checkbox')?.click();
    await waitForChanges();
    expect(rowClickSpy.length).toBe(0);
  });

  it('clicking a data row emits gsRowClick with that row', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsTableElement>(
      <gs-table columns={COLUMNS} rows={ROWS} />,
    );
    await waitForChanges();
    const spy = spyOnEvent('gsRowClick');
    root.shadowRoot?.querySelector<HTMLElement>('.gs-table-row')?.click();
    await waitForChanges();
    expect(spy.lastEvent?.detail).toEqual({ row: ROWS[0] });
  });

  it('header select-all selects/deselects every row and emits gsSelectionChange', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsTableElement>(
      <gs-table columns={COLUMNS} rows={ROWS} selectable />,
    );
    await waitForChanges();
    const spy = spyOnEvent('gsSelectionChange');
    const headerCheckbox = root.shadowRoot?.querySelector<HTMLInputElement>(
      '.gs-table-th-cb .gs-table-checkbox',
    );
    headerCheckbox!.checked = true;
    headerCheckbox?.dispatchEvent(new Event('change', { bubbles: true }));
    await waitForChanges();
    expect(spy.lastEvent?.detail).toEqual({ selectedRowKeys: [1, 2, 3] });

    headerCheckbox!.checked = false;
    headerCheckbox?.dispatchEvent(new Event('change', { bubbles: true }));
    await waitForChanges();
    expect(spy.lastEvent?.detail).toEqual({ selectedRowKeys: [] });
  });

  it('renders the footer text only when the footer prop is set', async () => {
    const { root, waitForChanges } = await render<HTMLGsTableElement>(
      <gs-table columns={COLUMNS} rows={ROWS} footer="Showing 3 of 3" />,
    );
    await waitForChanges();
    expect(root.shadowRoot?.querySelector('.gs-table-footer')?.textContent).toBe('Showing 3 of 3');
  });

  it('omits the footer entirely when no footer prop is given', async () => {
    const { root, waitForChanges } = await render<HTMLGsTableElement>(
      <gs-table columns={COLUMNS} rows={ROWS} />,
    );
    await waitForChanges();
    expect(root.shadowRoot?.querySelector('.gs-table-footer')).toBeNull();
  });
});
