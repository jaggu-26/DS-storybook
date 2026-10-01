# gs-table



<!-- Auto Generated Below -->


## Overview

Structured tabular data — sortable columns, optional row selection,
custom per-cell markup, loading skeleton, and an empty state. Covers the
flat (non-grouped) table from the source spec; per-column inline search,
stacked/grouped rows, inline-editable cells, and dual sticky columns are
not yet implemented.

## Properties

| Property          | Attribute       | Description                                                                                                                                                                                                                                                             | Type                        | Default                |
| ----------------- | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------- | ---------------------- |
| `ariaLabel`       | `aria-label`    | Accessible label for the scrollable wrapper (it can always scroll horizontally, and vertically too when `maxHeight` is set). Also makes the region keyboard-focusable, per the WAI-ARIA scrollable-region pattern — satisfies axe's `scrollable-region-focusable` rule. | `string`                    | `"Scrollable table"`   |
| `columns`         | --              | Column definitions — set as a JS property, not an HTML attribute.                                                                                                                                                                                                       | `GSTableColumn[]`           | `[]`                   |
| `emptyMessage`    | `empty-message` | Message shown when `rows` is empty and `loading` is false.                                                                                                                                                                                                              | `string`                    | `"No data to display"` |
| `footer`          | `footer`        | Plain text footer, e.g. `"Showing 20 of 240"`.                                                                                                                                                                                                                          | `string \| undefined`       | `undefined`            |
| `loading`         | `loading`       | Renders 3 shimmering skeleton rows in place of `rows`.                                                                                                                                                                                                                  | `boolean`                   | `false`                |
| `maxHeight`       | `max-height`    | Bounds the table height and pins the header while scrolling — pass e.g. "480px".                                                                                                                                                                                        | `string \| undefined`       | `undefined`            |
| `rowKey`          | `row-key`       | Key on each row object holding its unique identifier.                                                                                                                                                                                                                   | `string`                    | `"id"`                 |
| `rows`            | --              | Row data — set as a JS property, not an HTML attribute.                                                                                                                                                                                                                 | `Record<string, unknown>[]` | `[]`                   |
| `selectable`      | `selectable`    | Adds a checkbox column with row + select-all selection.                                                                                                                                                                                                                 | `boolean`                   | `false`                |
| `selectedRowKeys` | --              | Currently selected row keys. Mutable — update it to select rows programmatically.                                                                                                                                                                                       | `(string \| number)[]`      | `[]`                   |
| `sortMode`        | `sort-mode`     | `client` (default) re-sorts `rows` internally using a locale/numeric comparator. `server` only tracks header sort-icon state and leaves `rows` order untouched — use this when the API does the sorting.                                                                | `"client" \| "server"`      | `"client"`             |


## Events

| Event               | Description                                                                                | Type                                       |
| ------------------- | ------------------------------------------------------------------------------------------ | ------------------------------------------ |
| `gsRowClick`        | Fired when a data row is clicked (not fired for skeleton/empty rows or the checkbox cell). | `CustomEvent<GSTableRowClickEventDetail>`  |
| `gsSelectionChange` | Fired whenever the selected row keys change.                                               | `CustomEvent<GSTableSelectionEventDetail>` |
| `gsSort`            | Fired when a sortable header is clicked, with the resulting {key, direction}.              | `CustomEvent<GSTableSortEventDetail>`      |


## Shadow Parts

| Part       | Description |
| ---------- | ----------- |
| `"footer"` |             |
| `"table"`  |             |
| `"wrap"`   |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
