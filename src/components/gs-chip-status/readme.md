# gs-chip-status

<!-- Auto Generated Below -->


## Overview

Semantic status indicator for data tables, detail panels, and record
lists. Always a light tint background with dark, accessible text. No size
variants — one fixed size. Static: do not attach click handlers.

## Properties

| Property | Attribute | Description                                                                                                                                                                                                                                         | Type                                                                     | Default  |
| -------- | --------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------ | -------- |
| `color`  | `color`   | Colour — each carries a standardized semantic meaning (see readme). Reflected → :host([color]).                                                                                                                                                     | `"blue" \| "green" \| "grey" \| "orange" \| "red" \| "teal" \| "yellow"` | `'grey'` |
| `live`   | `live`    | Announces changes to assistive tech as an ARIA live region. Only enable for a status that updates in place (e.g. a live sync indicator) — leave off for static status columns in a list/table, where a `role="status"` on every row would be noisy. | `boolean`                                                                | `false`  |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
