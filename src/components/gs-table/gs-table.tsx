import { Component, Prop, Event, EventEmitter, State, Host } from '@stencil/core';

export type GSTableAlign = 'left' | 'center' | 'right';
export type GSTableSortDirection = 'asc' | 'desc' | 'none';
export type GSTableSortMode = 'client' | 'server';

export interface GSTableColumn {
  /** Key read off each row object (`row[key]`). */
  key: string;
  /** Column header label. */
  header: string;
  /** Enables the sort button + aria-sort on this column's header. */
  sortable?: boolean;
  align?: GSTableAlign;
  /** CSS width, e.g. "160px" or "20%". */
  width?: string;
  /** Ellipsis-truncates overflowing cell text instead of wrapping. */
  truncate?: boolean;
  /**
   * Custom cell markup for this column, given the cell's raw value and the
   * full row — return an HTML string (e.g. `<gs-chip-status status="...">`).
   * Trusted-content only: it is inserted as innerHTML, not escaped.
   */
  render?: (value: unknown, row: Record<string, unknown>) => string;
}

export interface GSTableSortEventDetail {
  key?: string;
  direction: GSTableSortDirection;
}

export interface GSTableSelectionEventDetail {
  selectedRowKeys: Array<string | number>;
}

export interface GSTableRowClickEventDetail {
  row: Record<string, unknown>;
}

const SKELETON_ROW_COUNT = 3;

function defaultCompare(a: unknown, b: unknown): number {
  if (a == null && b == null) return 0;
  if (a == null) return -1;
  if (b == null) return 1;
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a).localeCompare(String(b), undefined, {
    numeric: true,
    sensitivity: 'base',
  });
}

/**
 * Structured tabular data — sortable columns, optional row selection,
 * custom per-cell markup, loading skeleton, and an empty state. Covers the
 * flat (non-grouped) table from the source spec; per-column inline search,
 * stacked/grouped rows, inline-editable cells, and dual sticky columns are
 * not yet implemented.
 */
@Component({
  tag: 'gs-table',
  styleUrl: 'gs-table.css',
  shadow: true,
})
export class GsTable {
  /** Column definitions — set as a JS property, not an HTML attribute. */
  @Prop() columns: GSTableColumn[] = [];

  /** Row data — set as a JS property, not an HTML attribute. */
  @Prop() rows: Record<string, unknown>[] = [];

  /** Key on each row object holding its unique identifier. */
  @Prop() rowKey = 'id';

  /** Renders 3 shimmering skeleton rows in place of `rows`. */
  @Prop() loading = false;

  /** Message shown when `rows` is empty and `loading` is false. */
  @Prop() emptyMessage = 'No data to display';

  /** Adds a checkbox column with row + select-all selection. */
  @Prop() selectable = false;

  /** Currently selected row keys. Mutable — update it to select rows programmatically. */
  @Prop({ mutable: true }) selectedRowKeys: Array<string | number> = [];

  /**
   * `client` (default) re-sorts `rows` internally using a locale/numeric
   * comparator. `server` only tracks header sort-icon state and leaves
   * `rows` order untouched — use this when the API does the sorting.
   */
  @Prop() sortMode: GSTableSortMode = 'client';

  /** Plain text footer, e.g. `"Showing 20 of 240"`. */
  @Prop() footer?: string;

  /** Bounds the table height and pins the header while scrolling — pass e.g. "480px". */
  @Prop() maxHeight?: string;

  /**
   * Accessible label for the scrollable wrapper (it can always scroll
   * horizontally, and vertically too when `maxHeight` is set). Also makes
   * the region keyboard-focusable, per the WAI-ARIA scrollable-region
   * pattern — satisfies axe's `scrollable-region-focusable` rule.
   */
  @Prop() ariaLabel = 'Scrollable table';

  /** Fired when a sortable header is clicked, with the resulting {key, direction}. */
  @Event() gsSort!: EventEmitter<GSTableSortEventDetail>;

  /** Fired whenever the selected row keys change. */
  @Event() gsSelectionChange!: EventEmitter<GSTableSelectionEventDetail>;

  /** Fired when a data row is clicked (not fired for skeleton/empty rows or the checkbox cell). */
  @Event() gsRowClick!: EventEmitter<GSTableRowClickEventDetail>;

  @State() private sortKey?: string;
  @State() private sortDirection: GSTableSortDirection = 'none';

  private handleSort = (key: string) => {
    if (this.sortKey !== key) {
      this.sortKey = key;
      this.sortDirection = 'asc';
    } else if (this.sortDirection === 'asc') {
      this.sortDirection = 'desc';
    } else if (this.sortDirection === 'desc') {
      this.sortKey = undefined;
      this.sortDirection = 'none';
    } else {
      this.sortDirection = 'asc';
    }
    this.gsSort.emit({ key: this.sortKey, direction: this.sortDirection });
  };

  private get sortedRows(): Record<string, unknown>[] {
    if (this.sortMode !== 'client' || !this.sortKey || this.sortDirection === 'none') {
      return this.rows;
    }
    const key = this.sortKey;
    const dir = this.sortDirection === 'asc' ? 1 : -1;
    return [...this.rows].sort((a, b) => defaultCompare(a[key], b[key]) * dir);
  }

  private toggleRow(key: string | number) {
    const set = new Set(this.selectedRowKeys);
    if (set.has(key)) {
      set.delete(key);
    } else {
      set.add(key);
    }
    this.selectedRowKeys = Array.from(set);
    this.gsSelectionChange.emit({ selectedRowKeys: this.selectedRowKeys });
  }

  private toggleSelectAll = () => {
    const allKeys = this.rows.map((row) => row[this.rowKey] as string | number);
    const allSelected =
      allKeys.length > 0 && allKeys.every((key) => this.selectedRowKeys.includes(key));
    this.selectedRowKeys = allSelected ? [] : allKeys;
    this.gsSelectionChange.emit({ selectedRowKeys: this.selectedRowKeys });
  };

  private headerCheckboxEl?: HTMLInputElement;

  private headerCheckboxRef = (el?: HTMLInputElement) => {
    this.headerCheckboxEl = el;
  };

  componentDidRender() {
    if (!this.headerCheckboxEl) return;
    const allKeys = this.rows.map((row) => row[this.rowKey]);
    const selectedCount = allKeys.filter((key) =>
      this.selectedRowKeys.includes(key as string | number),
    ).length;
    this.headerCheckboxEl.indeterminate = selectedCount > 0 && selectedCount < allKeys.length;
  }

  private renderSortIcon(colKey: string) {
    const active = this.sortKey === colKey ? this.sortDirection : 'none';
    return (
      <span class="gs-table-sort-icon" aria-hidden="true">
        <svg class={{ 'is-active': active === 'asc' }} viewBox="0 0 24 24">
          <polyline points="7 9 12 4 17 9" />
        </svg>
        <svg class={{ 'is-active': active === 'desc' }} viewBox="0 0 24 24">
          <polyline points="7 15 12 20 17 15" />
        </svg>
      </span>
    );
  }

  private renderHeaderCell(col: GSTableColumn) {
    const isSortable = !!col.sortable;
    const ariaSort = !isSortable
      ? undefined
      : this.sortKey !== col.key || this.sortDirection === 'none'
        ? 'none'
        : this.sortDirection === 'asc'
          ? 'ascending'
          : 'descending';

    return (
      <th
        class={{
          'gs-table-th': true,
          'gs-table-th--sortable': isSortable,
          'is-active': this.sortKey === col.key && this.sortDirection !== 'none',
        }}
        scope="col"
        style={{ width: col.width, textAlign: col.align ?? 'left' }}
        aria-sort={ariaSort as never}
        onClick={isSortable ? () => this.handleSort(col.key) : undefined}
      >
        <span class="gs-table-th-inner">
          <span class="gs-table-th-label">{col.header}</span>
          {isSortable && this.renderSortIcon(col.key)}
        </span>
      </th>
    );
  }

  private renderCell(col: GSTableColumn, row: Record<string, unknown>) {
    const value = row[col.key];
    const style = { textAlign: col.align ?? 'left' };
    const cls = { 'gs-table-td': true, 'gs-table-td--truncate': !!col.truncate };
    if (col.render) {
      return <td class={cls} style={style} innerHTML={col.render(value, row)}></td>;
    }
    return (
      <td class={cls} style={style}>
        {value as string}
      </td>
    );
  }

  private renderRow(row: Record<string, unknown>) {
    const key = row[this.rowKey] as string | number;
    const isSelected = this.selectedRowKeys.includes(key);
    return (
      <tr
        class={{ 'gs-table-row': true, 'is-selected': isSelected }}
        aria-selected={this.selectable ? String(isSelected) : null}
        onClick={() => this.gsRowClick.emit({ row })}
      >
        {this.selectable && (
          <td class="gs-table-td-cb" onClick={(e) => e.stopPropagation()}>
            <input
              type="checkbox"
              class="gs-table-checkbox"
              checked={isSelected}
              aria-label="Select row"
              onChange={() => this.toggleRow(key)}
            />
          </td>
        )}
        {this.columns.map((col) => this.renderCell(col, row))}
      </tr>
    );
  }

  private get colCount() {
    return this.columns.length + (this.selectable ? 1 : 0);
  }

  private renderSkeletonRows() {
    return Array.from({ length: SKELETON_ROW_COUNT }).map((_, i) => (
      <tr class="gs-table-skeleton-row" key={`skeleton-${i}`}>
        {Array.from({ length: this.colCount }).map((__, j) => (
          <td key={j}>
            <div class="gs-table-skeleton-cell"></div>
          </td>
        ))}
      </tr>
    ));
  }

  private renderEmptyRow() {
    return (
      <tr class="gs-table-empty-row">
        <td class="gs-table-empty-cell" colSpan={this.colCount}>
          {this.emptyMessage}
        </td>
      </tr>
    );
  }

  render() {
    const allKeys = this.rows.map((row) => row[this.rowKey]);
    const allSelected =
      allKeys.length > 0 &&
      allKeys.every((key) => this.selectedRowKeys.includes(key as string | number));

    return (
      <Host>
        <div
          class="gs-table-wrap"
          part="wrap"
          style={{ maxHeight: this.maxHeight }}
          role="region"
          aria-label={this.ariaLabel}
          tabindex="0"
        >
          <table part="table">
            <thead>
              <tr>
                {this.selectable && (
                  <th class="gs-table-th-cb" scope="col">
                    <input
                      type="checkbox"
                      class="gs-table-checkbox"
                      checked={allSelected}
                      ref={this.headerCheckboxRef}
                      aria-label="Select all rows"
                      onChange={this.toggleSelectAll}
                    />
                  </th>
                )}
                {this.columns.map((col) => this.renderHeaderCell(col))}
              </tr>
            </thead>
            <tbody>
              {this.loading
                ? this.renderSkeletonRows()
                : this.rows.length === 0
                  ? this.renderEmptyRow()
                  : this.sortedRows.map((row) => this.renderRow(row))}
            </tbody>
          </table>
        </div>
        {this.footer && (
          <div class="gs-table-footer" part="footer">
            {this.footer}
          </div>
        )}
      </Host>
    );
  }
}
