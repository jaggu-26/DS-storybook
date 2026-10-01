# gs-chip-field

<!-- Auto Generated Below -->


## Overview

Person/input value chip used inside multi-select fields. Pill-shaped,
with an optional avatar/icon, a label, and a dismissible close button.

## Properties

| Property             | Attribute | Description                                                                                                  | Type                                | Default     |
| -------------------- | --------- | ------------------------------------------------------------------------------------------------------------ | ----------------------------------- | ----------- |
| `label` _(required)_ | `label`   | Visible label — also used to build the close button's accessible name ("Remove {label}").                    | `string`                            | `undefined` |
| `size`               | `size`    | sm = 12px label / 16px avatar (default) · lg = 16px SemiBold label / 24px avatar. Reflected → :host([size]). | `"lg" \| "sm"`                      | `"sm"`      |
| `status`             | `status`  | Semantic state. Reflected → :host([status]).                                                                 | `"caution" \| "default" \| "error"` | `"default"` |


## Events

| Event      | Description                             | Type                |
| ---------- | --------------------------------------- | ------------------- |
| `gsRemove` | Fired when the close button is clicked. | `CustomEvent<void>` |


## Shadow Parts

| Part          | Description |
| ------------- | ----------- |
| `"avatar"`    |             |
| `"close"`     |             |
| `"icon-wrap"` |             |
| `"label"`     |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
