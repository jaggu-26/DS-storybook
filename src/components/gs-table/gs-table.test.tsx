import { render, describe, it, expect } from '@stencil/vitest';
import type { GSTableColumn } from './gs-table';

interface Row extends Record<string, unknown> {
  id: number;
  name: string;
}

const COLUMNS: GSTableColumn[] = [{ key: 'name', header: 'Name' }];
const ROWS: Row[] = [
  { id: 1, name: 'Charlie' },
  { id: 2, name: 'Alice' },
  { id: 3, name: 'Bob' },
];

describe('gs-table (browser)', () => {
  it('a real checkbox click toggles selection and emits gsSelectionChange', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsTableElement>(
      <gs-table columns={COLUMNS} rows={ROWS} selectable />,
    );
    await waitForChanges();
    const spy = spyOnEvent('gsSelectionChange');
    const rowCheckbox = root.shadowRoot?.querySelector<HTMLInputElement>(
      '.gs-table-row .gs-table-checkbox',
    );
    rowCheckbox?.click();
    await waitForChanges();
    expect(rowCheckbox?.checked).toBe(true);
    expect(spy.lastEvent?.detail).toEqual({ selectedRowKeys: [1] });
  });

  it('header checkbox is indeterminate when some but not all rows are selected', async () => {
    const { root, waitForChanges } = await render<HTMLGsTableElement>(
      <gs-table columns={COLUMNS} rows={ROWS} selectable />,
    );
    await waitForChanges();
    const rowCheckbox = root.shadowRoot?.querySelector<HTMLInputElement>(
      '.gs-table-row .gs-table-checkbox',
    );
    rowCheckbox?.click();
    await waitForChanges();

    const headerCheckbox = root.shadowRoot?.querySelector<HTMLInputElement>(
      '.gs-table-th-cb .gs-table-checkbox',
    );
    expect(headerCheckbox?.indeterminate).toBe(true);
    expect(headerCheckbox?.checked).toBe(false);
  });

  it('header checkbox is fully checked (not indeterminate) once every row is selected', async () => {
    const { root, waitForChanges } = await render<HTMLGsTableElement>(
      <gs-table columns={COLUMNS} rows={ROWS} selectable />,
    );
    await waitForChanges();
    const rowCheckboxes = root.shadowRoot?.querySelectorAll<HTMLInputElement>(
      '.gs-table-row .gs-table-checkbox',
    );
    rowCheckboxes?.forEach((cb) => cb.click());
    await waitForChanges();

    const headerCheckbox = root.shadowRoot?.querySelector<HTMLInputElement>(
      '.gs-table-th-cb .gs-table-checkbox',
    );
    expect(headerCheckbox?.indeterminate).toBe(false);
    expect(headerCheckbox?.checked).toBe(true);
  });

  it('real click-driven select-all checks every row checkbox', async () => {
    const { root, waitForChanges } = await render<HTMLGsTableElement>(
      <gs-table columns={COLUMNS} rows={ROWS} selectable />,
    );
    await waitForChanges();
    root.shadowRoot?.querySelector<HTMLInputElement>('.gs-table-th-cb .gs-table-checkbox')?.click();
    await waitForChanges();

    const rowCheckboxes = root.shadowRoot?.querySelectorAll<HTMLInputElement>(
      '.gs-table-row .gs-table-checkbox',
    );
    rowCheckboxes?.forEach((cb) => expect(cb.checked).toBe(true));
  });
});
