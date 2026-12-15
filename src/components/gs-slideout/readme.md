# gs-slideout



<!-- Auto Generated Below -->


## Overview

Side panel (drawer) that slides in from a screen edge for contextual
detail or forms — lets the user stay oriented in the page behind it
without the fully-centred, attention-grabbing weight of gs-modal. This
implements the design spec's "Overlay" variant (dark backdrop, always
fixed-position) — the spec also documents "Push" (shifts page content)
and "Inline" (embedded, no backdrop) variants, and responsive
breakpoint/swipe-to-dismiss behavior, none of which exist here yet.

## Properties

| Property       | Attribute       | Description                                                                                                      | Type                  | Default     |
| -------------- | --------------- | ---------------------------------------------------------------------------------------------------------------- | --------------------- | ----------- |
| `closable`     | `closable`      | Shows the × button; also gates Escape-to-close.                                                                  | `boolean`             | `true`      |
| `heading`      | `heading`       | Header heading text.                                                                                             | `string \| undefined` | `undefined` |
| `maskClosable` | `mask-closable` | Clicking the backdrop closes the panel.                                                                          | `boolean`             | `true`      |
| `open`         | `open`          | Controls visibility. Unlike gs-modal, the panel stays mounted while closed so its slide-out transition can play. | `boolean`             | `false`     |
| `side`         | `side`          | Which screen edge the panel slides from. Reflected → :host([side]).                                              | `"left" \| "right"`   | `'right'`   |
| `width`        | `width`         | Panel width in px (capped at `calc(100vw - 32px)` so it never overflows a narrow viewport).                      | `number`              | `480`       |


## Events

| Event     | Description                                                   | Type                |
| --------- | ------------------------------------------------------------- | ------------------- |
| `gsClose` | Fired on any close intent (× button, Escape, backdrop click). | `CustomEvent<void>` |


## Shadow Parts

| Part        | Description |
| ----------- | ----------- |
| `"body"`    |             |
| `"close"`   |             |
| `"footer"`  |             |
| `"header"`  |             |
| `"overlay"` |             |
| `"panel"`   |             |
| `"title"`   |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
