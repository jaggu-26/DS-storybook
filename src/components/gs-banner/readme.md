# gs-banner

<!-- Auto Generated Below -->


## Overview

Standalone announcement card — icon, heading, description, and up to two
actions. For an inline, contextual message tied to surrounding content
(a form section, a panel, a table row) use gs-alert instead.

## Properties

| Property               | Attribute                | Description                                               | Type                  | Default     |
| ---------------------- | ------------------------ | --------------------------------------------------------- | --------------------- | ----------- |
| `closable`             | `closable`               | Shows the × dismiss button.                               | `boolean`             | `true`      |
| `description`          | `description`            | 14px Regular body text.                                   | `string \| undefined` | `undefined` |
| `heading`              | `heading`                | 18px SemiBold headline.                                   | `string \| undefined` | `undefined` |
| `primaryActionLabel`   | `primary-action-label`   | Label for the filled primary button. Omit to hide it.     | `string \| undefined` | `undefined` |
| `secondaryActionLabel` | `secondary-action-label` | Label for the outlined secondary button. Omit to hide it. | `string \| undefined` | `undefined` |


## Events

| Event               | Description                                        | Type                |
| ------------------- | -------------------------------------------------- | ------------------- |
| `gsClose`           | Fired after the 300ms dismiss animation completes. | `CustomEvent<void>` |
| `gsPrimaryAction`   | Fired when the primary action button is clicked.   | `CustomEvent<void>` |
| `gsSecondaryAction` | Fired when the secondary action button is clicked. | `CustomEvent<void>` |


## Shadow Parts

| Part                 | Description |
| -------------------- | ----------- |
| `"actions"`          |             |
| `"body"`             |             |
| `"box"`              |             |
| `"close"`            |             |
| `"description"`      |             |
| `"icon"`             |             |
| `"primary-button"`   |             |
| `"secondary-button"` |             |
| `"title"`            |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
