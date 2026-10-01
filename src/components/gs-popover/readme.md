# gs-popover



<!-- Auto Generated Below -->


## Overview

Floating content panel anchored to a trigger — wraps any trigger element
(default slot) and shows a composable panel (`slot="content"`) on click or
hover. Pair panel content with gs-popover-item / gs-popover-divider /
gs-popover-toggle-row.

Unlike gs-modal/gs-slideout, this manages its own open state internally
(triggered by interacting with its own slotted trigger) rather than being
externally controlled — matching the source spec. `open` is still exposed,
mutable, for programmatic control (e.g. closing from a menu item's own
click handler).

## Properties

| Property    | Attribute    | Description                                                                                                                                              | Type                                                                                                         | Default    |
| ----------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ | ---------- |
| `minWidth`  | `min-width`  | Panel minimum width — numbers are converted to px. Spec: never go below 200 (the default) — shorter panels look cramped and break at higher zoom levels. | `number \| string`                                                                                           | `200`      |
| `open`      | `open`       | Mutable — reflects current visibility; can also be set externally to open/close programmatically (e.g. from a menu item's click handler).                | `boolean`                                                                                                    | `false`    |
| `panelRole` | `panel-role` | `dialog` for rich/mixed content, `menu` for an action list (pairs with gs-popover-item as menuitem-like rows).                                           | `"dialog" \| "menu"`                                                                                         | `"dialog"` |
| `placement` | `placement`  | Where the panel appears relative to the trigger.                                                                                                         | `"bottom" \| "bottom-center" \| "bottom-right" \| "left" \| "right" \| "top" \| "top-center" \| "top-right"` | `"bottom"` |
| `trigger`   | `trigger`    | How the popover opens. `hover` adds an 80ms close debounce so the panel stays reachable when moving from trigger to panel.                               | `"click" \| "hover"`                                                                                         | `"click"`  |


## Events

| Event          | Description                                                                    | Type                              |
| -------------- | ------------------------------------------------------------------------------ | --------------------------------- |
| `gsOpenChange` | Fired whenever `open` changes, from either interaction or external assignment. | `CustomEvent<{ open: boolean; }>` |


## Shadow Parts

| Part        | Description |
| ----------- | ----------- |
| `"content"` |             |
| `"panel"`   |             |
| `"wrap"`    |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
