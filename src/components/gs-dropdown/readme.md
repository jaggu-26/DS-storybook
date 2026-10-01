# gs-dropdown

<!-- Auto Generated Below -->


## Overview

Searchable select — built on the same trigger as gs-text-field. Opening
swaps the trigger into a live-filterable search input; supports single or
multi-select (chips + Apply footer).

## Properties

| Property      | Attribute     | Description                                                                                                                           | Type                  | Default     |
| ------------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | ----------- |
| `clearable`   | `clearable`   | Shows the × clear button once a value is selected.                                                                                    | `boolean`             | `true`      |
| `disabled`    | `disabled`    | Disables interaction. Reflected → :host([disabled]).                                                                                  | `boolean`             | `false`     |
| `error`       | `error`       | Error message shown below the trigger; also drives the error border/ring. Reflected → :host([error]).                                 | `string \| undefined` | `undefined` |
| `helpText`    | `help-text`   | Helper caption below the trigger. Hidden while `error` is set.                                                                        | `string \| undefined` | `undefined` |
| `label`       | `label`       | Caption label above the trigger.                                                                                                      | `string \| undefined` | `undefined` |
| `loading`     | `loading`     | Shows skeleton placeholder rows instead of the option list (e.g. while fetching).                                                     | `boolean`             | `false`     |
| `multiple`    | `multiple`    | Multi-select — selections render as chips in the trigger; the panel stays open until Apply is clicked. Reflected → :host([multiple]). | `boolean`             | `false`     |
| `options`     | --            | Selectable options. `group` values are rendered as section headers when they change between consecutive options.                      | `GSDropdownOption[]`  | `[]`        |
| `placeholder` | `placeholder` |                                                                                                                                       | `string`              | `"Select…"` |
| `required`    | `required`    | Shows a required marker next to the label.                                                                                            | `boolean`             | `false`     |
| `size`        | `size`        | 40px (lg, default) or 32px (sm) trigger height — matches gs-text-field sizes. Reflected → :host([size]).                              | `"lg" \| "sm"`        | `"lg"`      |
| `value`       | `value`       | Selected value (single mode) or values (multi mode). Mutable.                                                                         | `string \| string[]`  | `""`        |


## Events

| Event      | Description                                                                          | Type                                          |
| ---------- | ------------------------------------------------------------------------------------ | --------------------------------------------- |
| `gsChange` | Fired when the selection is committed — on pick (single) or Apply/Clear All (multi). | `CustomEvent<{ value: string \| string[]; }>` |
| `gsSearch` | Fired on every keystroke in the search input.                                        | `CustomEvent<{ term: string; }>`              |


## Shadow Parts

| Part             | Description |
| ---------------- | ----------- |
| `"apply"`        |             |
| `"chevron"`      |             |
| `"chip"`         |             |
| `"chips"`        |             |
| `"clear"`        |             |
| `"clear-all"`    |             |
| `"empty"`        |             |
| `"footer"`       |             |
| `"group-label"`  |             |
| `"help"`         |             |
| `"item"`         |             |
| `"item-content"` |             |
| `"label"`        |             |
| `"label-row"`    |             |
| `"list"`         |             |
| `"loading"`      |             |
| `"panel"`        |             |
| `"required"`     |             |
| `"search"`       |             |
| `"search-icon"`  |             |
| `"trigger"`      |             |
| `"value-area"`   |             |
| `"wrapper"`      |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
