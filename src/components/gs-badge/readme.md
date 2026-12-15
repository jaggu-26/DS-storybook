# gs-badge

<!-- Auto Generated Below -->


## Overview

Compact, non-interactive indicator for count, notification state, or
product novelty — attaches to icons, avatars, or nav items. Never the
sole carrier of information: the parent element must expose the
accessible label (e.g. `aria-label="Notifications, 3 unread"`); the
badge itself is `aria-hidden`.

## Properties

| Property   | Attribute  | Description                                                                                                                                                                                                                                                                       | Type                                                                                         | Default           |
| ---------- | ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------- | ----------------- |
| `animated` | `animated` | Plays a spring scale-in animation on mount. Count types only. Respects `prefers-reduced-motion`. Named `animated`, not the design spec's `animate` — `animate` collides with the native, non-overridable `Element.prototype.animate()` method (Stencil refuses to build with it). | `boolean`                                                                                    | `false`           |
| `count`    | `count`    | Numeric value to display. Count types only — ignored for Dot and `new`. A count of 0 (or omitted) hides the badge entirely.                                                                                                                                                       | `number \| undefined`                                                                        | `undefined`       |
| `loading`  | `loading`  | Shows an empty neutral placeholder instead of `count` while data loads — never shows a stale value. Count types only.                                                                                                                                                             | `boolean`                                                                                    | `false`           |
| `max`      | `max`      | Overflow threshold — renders `{max}+` once `count` exceeds this.                                                                                                                                                                                                                  | `number`                                                                                     | `99`              |
| `type`     | `type`     | Badge variant. Reflected → :host([type]).                                                                                                                                                                                                                                         | `"Count-Alert" \| "Count-Neutral" \| "Dot-Alert" \| "Dot-Success" \| "Dot-Warning" \| "new"` | `'Count-Neutral'` |


## Shadow Parts

| Part      | Description |
| --------- | ----------- |
| `"count"` |             |
| `"dot"`   |             |
| `"new"`   |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
