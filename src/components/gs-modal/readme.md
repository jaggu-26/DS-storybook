# gs-modal



<!-- Auto Generated Below -->


## Overview

General-purpose overlay for forms, settings, and multi-step tasks that
still need context from the page behind them — for a single-decision
confirmation (delete/discard/success/etc.) use gs-confirm-modal instead,
which has a purpose-built centred layout for that case.

## Properties

| Property       | Attribute       | Description                                                                                                                                       | Type                                     | Default     |
| -------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------- | ----------- |
| `closable`     | `closable`      | Shows the × button; also gates Escape-to-close. Set false only for a truly mandatory step with no cancel path.                                    | `boolean`                                | `true`      |
| `heading`      | `heading`       | Heading text — not `title`, which is a reserved global HTML attribute (tooltip).                                                                  | `string \| undefined`                    | `undefined` |
| `maskClosable` | `mask-closable` | Clicking the backdrop closes the modal. Set false for destructive confirmations so the user must explicitly choose an action.                     | `boolean`                                | `true`      |
| `open`         | `open`          | Controls visibility. The component renders nothing while false.                                                                                   | `boolean`                                | `false`     |
| `size`         | `size`          | Width variant. `full` also caps height to the viewport (minus a 64px safe zone), for content that needs maximum space. Reflected → :host([size]). | `"full" \| "lg" \| "md" \| "sm" \| "xl"` | `'md'`      |


## Events

| Event     | Description                                                                                                                  | Type                |
| --------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `gsClose` | Fired on any close intent (× button, Escape, backdrop click) — the consumer owns `open` and should set it false in response. | `CustomEvent<void>` |


## Shadow Parts

| Part        | Description |
| ----------- | ----------- |
| `"body"`    |             |
| `"close"`   |             |
| `"dialog"`  |             |
| `"footer"`  |             |
| `"header"`  |             |
| `"overlay"` |             |
| `"title"`   |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
