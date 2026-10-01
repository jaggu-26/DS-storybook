# gs-popover-item



<!-- Auto Generated Below -->


## Overview

A single action row inside a gs-popover panel. Renders as `<a>` when
`href` is supplied, otherwise a `<button>`. Pair with an icon via
`slot="icon"` (a fixed 24×24 box).

## Properties

| Property   | Attribute  | Description                                                                       | Type                  | Default     |
| ---------- | ---------- | --------------------------------------------------------------------------------- | --------------------- | ----------- |
| `danger`   | `danger`   | Red text — for a destructive action (e.g. "Delete"). Reflected → :host([danger]). | `boolean`             | `false`     |
| `disabled` | `disabled` | Disables the row (button variant only — a disabled link isn't a native concept).  | `boolean`             | `false`     |
| `href`     | `href`     | Renders as `<a href={href}>` instead of a `<button>` when set.                    | `string \| undefined` | `undefined` |


## Events

| Event         | Description                                | Type                      |
| ------------- | ------------------------------------------ | ------------------------- |
| `gsItemClick` | Fired on click (not fired while disabled). | `CustomEvent<MouseEvent>` |


## Shadow Parts

| Part      | Description |
| --------- | ----------- |
| `"icon"`  |             |
| `"item"`  |             |
| `"label"` |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
