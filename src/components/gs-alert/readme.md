# gs-alert



<!-- Auto Generated Below -->


## Overview

Compact, inline contextual alert strip — tied to the surrounding content
(a form section, a panel, a table), unlike gs-banner which is a
standalone announcement card. Each `type` carries a fixed, built-in icon
and colour — this isn't customizable per instance, since the whole point
is a consistent, recognizable semantic meaning across the app.

## Properties

| Property      | Attribute     | Description                                                                                                                                                       | Type                                          | Default     |
| ------------- | ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------- | ----------- |
| `closable`    | `closable`    | Shows the × dismiss button. Unlike gs-banner, defaults to false — an inline contextual alert is often meant to persist with its content rather than be dismissed. | `boolean`                                     | `false`     |
| `description` | `description` | Secondary description text.                                                                                                                                       | `string \| undefined`                         | `undefined` |
| `heading`     | `heading`     | Bold title line.                                                                                                                                                  | `string \| undefined`                         | `undefined` |
| `showIcon`    | `show-icon`   | Shows the type icon.                                                                                                                                              | `boolean`                                     | `true`      |
| `size`        | `size`        | lg = 52px min-height, 14px text (default) · sm = 8px padding, 12px text. Reflected → :host([size]).                                                               | `"lg" \| "sm"`                                | `"lg"`      |
| `type`        | `type`        | Semantic type — drives the icon and colour. Reflected → :host([type]).                                                                                            | `"error" \| "info" \| "success" \| "warning"` | `"info"`    |


## Events

| Event     | Description                                        | Type                |
| --------- | -------------------------------------------------- | ------------------- |
| `gsClose` | Fired after the 300ms dismiss animation completes. | `CustomEvent<void>` |


## Shadow Parts

| Part            | Description |
| --------------- | ----------- |
| `"action"`      |             |
| `"body"`        |             |
| `"box"`         |             |
| `"close"`       |             |
| `"description"` |             |
| `"icon"`        |             |
| `"title"`       |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
