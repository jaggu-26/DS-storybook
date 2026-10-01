# gs-text-field

<!-- Auto Generated Below -->


## Properties

| Property      | Attribute      | Description                                                                                                                                                  | Type                                                                        | Default     |
| ------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------- | ----------- |
| `addonAfter`  | `addon-after`  | Plain-text addon rendered as an attached chip after the control (e.g. "USD").                                                                                | `string \| undefined`                                                       | `undefined` |
| `addonBefore` | `addon-before` | Plain-text addon rendered as an attached chip before the control (e.g. "https://").                                                                          | `string \| undefined`                                                       | `undefined` |
| `ariaLabel`   | `aria-label`   | Accessible name for the control when there's no visible `label` — e.g. an icon-only search field. Not a substitute for a visible label when one is feasible. | `string`                                                                    | `""`        |
| `disabled`    | `disabled`     | Disables interaction and dims the control. Reflected → :host([disabled]).                                                                                    | `boolean`                                                                   | `false`     |
| `helpText`    | `help-text`    | Helper, error, or success message shown below the control. Colour follows `status`.                                                                          | `string \| undefined`                                                       | `undefined` |
| `label`       | `label`        | Visible label rendered above the control. Omit only for a single, contextually obvious field (e.g. a global search bar).                                     | `string \| undefined`                                                       | `undefined` |
| `multiline`   | `multiline`    | Renders a `<textarea>` instead of an `<input>`.                                                                                                              | `boolean`                                                                   | `false`     |
| `name`        | `name`         |                                                                                                                                                              | `string \| undefined`                                                       | `undefined` |
| `placeholder` | `placeholder`  |                                                                                                                                                              | `string \| undefined`                                                       | `undefined` |
| `readOnly`    | `readonly`     |                                                                                                                                                              | `boolean`                                                                   | `false`     |
| `required`    | `required`     | Shows a required marker next to the label. Not reflected.                                                                                                    | `boolean`                                                                   | `false`     |
| `rows`        | `rows`         | Textarea row count. Only applies when `multiline` is set.                                                                                                    | `number`                                                                    | `3`         |
| `size`        | `size`         | Control height. lg=40px (default, for forms) / sm=32px (compact toolbars, filters, tables). Reflected → :host([size]).                                       | `"lg" \| "sm"`                                                              | `"lg"`      |
| `status`      | `status`       | Validation state — drives border colour, focus ring, and help text colour. Reflected → :host([status]).                                                      | `"default" \| "error" \| "success"`                                         | `"default"` |
| `type`        | `type`         | HTML input type. Ignored when `multiline` is set.                                                                                                            | `"email" \| "number" \| "password" \| "search" \| "tel" \| "text" \| "url"` | `"text"`    |
| `value`       | `value`        | Current value. Mutable — updated internally as the user types, but can also be driven externally.                                                            | `string`                                                                    | `""`        |


## Events

| Event      | Description                                                                   | Type                              |
| ---------- | ----------------------------------------------------------------------------- | --------------------------------- |
| `gsChange` | Fired when the control commits a value (native `change`). detail = { value }. | `CustomEvent<{ value: string; }>` |
| `gsInput`  | Fired on every keystroke. detail = { value }.                                 | `CustomEvent<{ value: string; }>` |


## Shadow Parts

| Part             | Description |
| ---------------- | ----------- |
| `"addon-after"`  |             |
| `"addon-before"` |             |
| `"addon-wrap"`   |             |
| `"box"`          |             |
| `"control"`      |             |
| `"help"`         |             |
| `"label"`        |             |
| `"label-row"`    |             |
| `"required"`     |             |
| `"wrapper"`      |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
