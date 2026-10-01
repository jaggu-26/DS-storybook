import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import type { GSTableColumn } from './gs-table';

interface Voyage extends Record<string, unknown> {
  id: string;
  jobNo: string;
  vessel: string;
  port: string;
  seller: string;
  fuel: string;
  stemDate: string;
  trade: string;
  status: string;
  statusColor: 'yellow' | 'orange' | 'green' | 'red' | 'teal' | 'blue' | 'grey';
}

const VOYAGES: Voyage[] = [
  {
    id: 'G6713',
    jobNo: 'G6713',
    vessel: 'STI Garnet',
    port: 'Singapore, SGP',
    seller: 'Nautical Nav LLP',
    fuel: 'VLSFO 0.5%',
    stemDate: '24 Apr 26',
    trade: 'Spot',
    status: 'For Approval',
    statusColor: 'yellow',
  },
  {
    id: 'G6701',
    jobNo: 'G6701',
    vessel: 'Crimson Tide',
    port: 'Singapore, SGP',
    seller: 'Harbor Guardian',
    fuel: '3 Fuels',
    stemDate: '24 Apr 26',
    trade: 'Spot',
    status: 'Pending Credit',
    statusColor: 'yellow',
  },
  {
    id: 'G6686',
    jobNo: 'G6686',
    vessel: 'Starry Horizon',
    port: 'Rotterdam, NLD',
    seller: 'Gulf Supply Co',
    fuel: 'VLSFO 0.5%',
    stemDate: '02 May 26',
    trade: 'Contract',
    status: 'Booked',
    statusColor: 'teal',
  },
  {
    id: 'G6654',
    jobNo: 'G6654',
    vessel: 'Ocean Voyager',
    port: 'Fujairah, ARE',
    seller: 'Bunker Trade Intl',
    fuel: 'HSFO 380',
    stemDate: '11 May 26',
    trade: 'Term',
    status: 'Active',
    statusColor: 'green',
  },
  {
    id: 'G6602',
    jobNo: 'G6602',
    vessel: 'Neptune Star',
    port: 'Houston, USA',
    seller: 'Coastal Marine Fuels',
    fuel: 'LSMGO',
    stemDate: '18 May 26',
    trade: 'Spot',
    status: 'Cancelled',
    statusColor: 'red',
  },
];

// Cell markup renders inside gs-table's shadow DOM, so a page-level <style>
// can't reach it — use real custom elements (their own shadow styles travel
// with them) instead of plain <span>+page-scoped-class markup.
const statusChip = (row: Record<string, unknown>) =>
  `<gs-chip-status color="${row.statusColor}">${row.status}</gs-chip-status>`;

const linkCell = (value: unknown) => `<span style="color:#001e4c;font-weight:600;">${value}</span>`;

const VOYAGE_COLUMNS: GSTableColumn[] = [
  { key: 'jobNo', header: 'Job No', sortable: true, render: (v) => linkCell(v) },
  { key: 'vessel', header: 'Vessel', sortable: true },
  { key: 'port', header: 'Port', sortable: true },
  { key: 'seller', header: 'Seller' },
  { key: 'fuel', header: 'Fuel' },
  { key: 'stemDate', header: 'Stem Date', sortable: true },
  { key: 'trade', header: 'Trade' },
  {
    key: 'status',
    header: 'Status',
    render: (_v, row) => statusChip(row),
  },
];

const meta: Meta = {
  title: 'Components/Table',
  component: 'gs-table',
  tags: ['autodocs', 'version:v1'],
  parameters: {
    docs: {
      description: {
        component: `
Structured tabular data — sortable columns, optional row selection,
custom per-cell markup, a loading skeleton, and an empty state. Covers the
**flat** (non-grouped) table from the source spec.

**Data shape** — pass \`columns\` and \`rows\` as JS properties (not HTML
attributes — Stencil props can't serialize arrays/objects through markup).
Each row is a plain object read by \`column.key\`; \`rowKey\` (default
\`"id"\`) names the field holding each row's unique identifier.

**Custom cells** — a column's \`render(value, row)\` returns an HTML string
inserted as the cell's \`innerHTML\` (e.g. a \`<gs-chip-status>\` or a status
badge \`<span>\`). This is **trusted-content only** — the string is not
escaped, so never pass unsanitised user input through it.

**Sorting** — \`sortable: true\` on a column shows a sort button; clicking
cycles \`none → asc → desc → none\`, emitting \`gsSort\`. \`sortMode="client"\`
(default) re-orders \`rows\` internally with a locale/numeric comparator;
\`sortMode="server"\` only updates the header's sort-icon state and leaves
row order to the consumer (bind \`gsSort\` to re-fetch/re-sort your data).

**Selection** — \`selectable\` adds a checkbox column with a header
select-all (correctly indeterminate when some but not all rows are
checked). Selection state lives in \`selectedRowKeys\`; every change emits
\`gsSelectionChange\`.

**Row interaction** — clicking anywhere in a row (outside the checkbox
cell) emits \`gsRowClick\` with that row's data.

**Loading & empty states** — \`loading\` renders 3 shimmering skeleton rows
in place of \`rows\`; when \`rows\` is empty and not loading, \`emptyMessage\`
is shown in a full-width cell instead.

**Footer** — a plain \`footer\` string prop (e.g. \`"Showing 5 of 102"\`),
matching the source spec's own API.

**Not yet implemented** — per-column inline search, stacked/grouped
parent-child rows, inline-editable cells, and independently-sticky
first/last columns (only the header row is sticky here). These can be
added on request.

**Accessibility** — semantics come from the native \`<table>\`/\`<thead>\`/
\`<tbody>\` structure; sortable headers get \`aria-sort\`, selected rows get
\`aria-selected\`, and both checkboxes carry an \`aria-label\`.

Reference: Claude Design System → Views → Table.
        `,
      },
    },
  },
};
export default meta;

type Story = StoryObj;

export const Playground: Story = {
  render: () => html`
    <gs-table
      .columns=${VOYAGE_COLUMNS}
      .rows=${VOYAGES}
      footer="Click any row to select · Showing 5 of 102 records"
      @gsSort=${(e: CustomEvent) => console.log('gsSort', e.detail)}
      @gsRowClick=${(e: CustomEvent) => console.log('gsRowClick', e.detail)}
    ></gs-table>
  `,
};

export const Selectable: Story = {
  render: () => html`
    <gs-table
      .columns=${VOYAGE_COLUMNS}
      .rows=${VOYAGES}
      selectable
      footer="Click any row to select · Showing 5 of 102 records"
      @gsSelectionChange=${(e: CustomEvent) => console.log('gsSelectionChange', e.detail)}
    ></gs-table>
  `,
};

export const ServerSort: Story = {
  render: () => html`
    <gs-table
      .columns=${VOYAGE_COLUMNS}
      .rows=${VOYAGES}
      sort-mode="server"
      @gsSort=${(e: CustomEvent) => console.log('gsSort (server — re-fetch here)', e.detail)}
    ></gs-table>
  `,
};

export const Loading: Story = {
  render: () => html` <gs-table .columns=${VOYAGE_COLUMNS} .rows=${[]} loading></gs-table> `,
};

export const Empty: Story = {
  render: () => html`
    <gs-table
      .columns=${VOYAGE_COLUMNS}
      .rows=${[]}
      empty-message="No voyages match your filters"
    ></gs-table>
  `,
};

export const StickyHeader: Story = {
  render: () => html`
    <gs-table
      .columns=${VOYAGE_COLUMNS}
      .rows=${[...VOYAGES, ...VOYAGES, ...VOYAGES]}
      max-height="280px"
    ></gs-table>
  `,
};
