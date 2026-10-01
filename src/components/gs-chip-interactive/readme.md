# gs-chip-interactive

<!-- Auto Generated Below -->


## Overview

Clickable filter/selection chip used in search bars, toolbars, and filter
panels. Default state is always neutral grey — colour is only expressed
once selected.

## Properties

| Property   | Attribute  | Description                                                                                                                              | Type                                                                   | Default  |
| ---------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | -------- |
| `color`    | `color`    | Colour applied once selected. Reflected → :host([color]).                                                                                | `"blue" \| "green" \| "grey" \| "navy" \| "red" \| "teal" \| "yellow"` | `"grey"` |
| `disabled` | `disabled` | Disables interaction and dims the chip. Reflected → :host([disabled]).                                                                   | `boolean`                                                              | `false`  |
| `outlined` | `outlined` | White background + border at rest instead of filled grey. Reflected → :host([outlined]).                                                 | `boolean`                                                              | `false`  |
| `selected` | `selected` | Selected state. Mutable — toggled internally on click, can also be driven externally for group selection. Reflected → :host([selected]). | `boolean`                                                              | `false`  |


## Events

| Event      | Description                                                                                     | Type                                  |
| ---------- | ----------------------------------------------------------------------------------------------- | ------------------------------------- |
| `gsSelect` | Fired on click (or Enter/Space via the native button) when not disabled. detail = { selected }. | `CustomEvent<{ selected: boolean; }>` |


## Shadow Parts

| Part       | Description |
| ---------- | ----------- |
| `"button"` |             |
| `"icon"`   |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
