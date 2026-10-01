# gs-button

<!-- Auto Generated Below -->


## Overview

gs-button — ported from Pelagos's Button (geoserves-pelagos-design-system),
which currently wraps Ant Design (React) / ng-zorro-antd (Angular). This is
the framework-agnostic replacement: same variants, sizes, and visual spec,
zero AntD/ng-zorro dependency.

V1 deliberately excludes shape="circle"/"round" and ghost — add only if a
real consuming component needs them (see docs/creating-components.md).

## Properties

| Property    | Attribute    | Description                                                             | Type                                                                                              | Default     |
| ----------- | ------------ | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ----------- |
| `disabled`  | `disabled`   | Disables the button — no clicks, no focus, dimmed.                      | `boolean`                                                                                         | `false`     |
| `fullWidth` | `full-width` | Stretches the button to the full width of its container.                | `boolean`                                                                                         | `false`     |
| `href`      | `href`       | Renders an <a> instead of a <button> when set.                          | `string \| undefined`                                                                             | `undefined` |
| `loading`   | `loading`    | Shows a spinner and blocks interaction, same as disabled functionally.  | `boolean`                                                                                         | `false`     |
| `size`      | `size`       | Height / padding / font-size.                                           | `"lg" \| "md" \| "sm"`                                                                            | `'md'`      |
| `target`    | `target`     | Only meaningful together with `href`.                                   | `string \| undefined`                                                                             | `undefined` |
| `type`      | `type`       | HTML button type — ignored when `href` is set (renders an <a> instead). | `"button" \| "reset" \| "submit"`                                                                 | `'button'`  |
| `variant`   | `variant`    | Visual style. Maps 1:1 to Pelagos's Button variant.                     | `"danger" \| "danger-secondary" \| "link" \| "neutral" \| "primary" \| "secondary" \| "tertiary"` | `'primary'` |


## Events

| Event     | Description                                       | Type                      |
| --------- | ------------------------------------------------- | ------------------------- |
| `gsClick` | Fires on a real, non-disabled, non-loading click. | `CustomEvent<MouseEvent>` |


## Shadow Parts

| Part       | Description |
| ---------- | ----------- |
| `"button"` |             |


## Dependencies

### Used by

 - [gs-confirm-modal](../gs-confirm-modal)

### Graph
```mermaid
graph TD;
  gs-confirm-modal --> gs-button
  style gs-button fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
