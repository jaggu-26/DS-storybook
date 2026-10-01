# gs-breadcrumb

<!-- Auto Generated Below -->


## Properties

| Property    | Attribute    | Description                                                                                                 | Type                   | Default        |
| ----------- | ------------ | ----------------------------------------------------------------------------------------------------------- | ---------------------- | -------------- |
| `ariaLabel` | `aria-label` | Label for the `<nav>` landmark.                                                                             | `string`               | `"Breadcrumb"` |
| `items`     | --           | Ordered path segments. Last item without `href` (or any item with `disabled`) renders as non-interactive.   | `GSBreadcrumbItem[]`   | `[]`           |
| `maxItems`  | `max-items`  | Collapse to an ellipsis when item count exceeds this. Always shows the root and the tail. Ignored when < 2. | `number \| undefined`  | `undefined`    |
| `separator` | `separator`  | Separator rendered between items.                                                                           | `string`               | `"/"`          |
| `size`      | `size`       | Text + icon size. sm=12px / md=14px / lg=16px. Reflected → :host([size]).                                   | `"lg" \| "md" \| "sm"` | `"md"`         |


## Events

| Event         | Description                                                                   | Type                                                      |
| ------------- | ----------------------------------------------------------------------------- | --------------------------------------------------------- |
| `gsItemClick` | Fired when an interactive ancestor item is clicked. detail = { item, index }. | `CustomEvent<{ item: GSBreadcrumbItem; index: number; }>` |


## Shadow Parts

| Part          | Description |
| ------------- | ----------- |
| `"current"`   |             |
| `"ellipsis"`  |             |
| `"item"`      |             |
| `"link"`      |             |
| `"list"`      |             |
| `"nav"`       |             |
| `"separator"` |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
