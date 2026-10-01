# gs-tabs



<!-- Auto Generated Below -->


## Overview

Parallel content sections, one visible at a time — implements the ARIA
Tabs pattern (roving tabindex, arrow-key navigation) exactly. Panel
content is provided via a named slot per tab (`slot="panel-{id}"`) since
Stencil props can't carry renderable JSX the way the source spec's React
`tabs[].content` field does.

## Properties

| Property     | Attribute    | Description                                                                                                                               | Type                      | Default       |
| ------------ | ------------ | ----------------------------------------------------------------------------------------------------------------------------------------- | ------------------------- | ------------- |
| `activation` | `activation` | `automatic` (default) — arrow-key focus also activates the tab immediately. `manual` — arrow keys only move focus; Enter/Space activates. | `"automatic" \| "manual"` | `"automatic"` |
| `activeTab`  | `active-tab` | Currently active tab id. Defaults to the first non-disabled tab. Mutable — update it to change tabs programmatically.                     | `string \| undefined`     | `undefined`   |
| `tabs`       | --           | Tab metadata — `{ id, label, count?, disabled? }`. Panel content goes in a `slot="panel-{id}"` child instead of a `content` field.        | `GSTabItem[]`             | `[]`          |
| `variant`    | `variant`    | `line` (default, underlined strip) or `pill` (segmented, filled active pill). Reflected → :host([variant]).                               | `"line" \| "pill"`        | `"line"`      |


## Events

| Event         | Description                                                           | Type                           |
| ------------- | --------------------------------------------------------------------- | ------------------------------ |
| `gsTabChange` | Fired when the active tab changes, from click or keyboard activation. | `CustomEvent<{ id: string; }>` |


## Shadow Parts

| Part      | Description |
| --------- | ----------- |
| `"count"` |             |
| `"list"`  |             |
| `"panel"` |             |
| `"tab"`   |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
