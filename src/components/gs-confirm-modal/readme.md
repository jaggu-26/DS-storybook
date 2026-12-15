# gs-confirm-modal



<!-- Auto Generated Below -->


## Overview

Single-decision confirmation dialog — a centred illustration, title,
and description with horizontal, equal-width footer buttons. Use it
before any destructive action (delete/discard), to require an explicit
yes/no, or to acknowledge a completed async action (success). For
anything else — forms, settings, multi-step tasks — use gs-modal instead.

## Properties

| Property       | Attribute       | Description                                                                                                                                                                                                  | Type                                                               | Default     |
| -------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ | ----------- |
| `cancelLabel`  | `cancel-label`  | Overrides the variant's default secondary button label.                                                                                                                                                      | `string \| undefined`                                              | `undefined` |
| `confirmLabel` | `confirm-label` | Overrides the variant's default primary button label.                                                                                                                                                        | `string \| undefined`                                              | `undefined` |
| `heading`      | `heading`       | Heading text.                                                                                                                                                                                                | `string \| undefined`                                              | `undefined` |
| `maskClosable` | `mask-closable` | Clicking the backdrop closes the modal — same rationale as gs-modal's `maskClosable`, but defaults to false here since confirmation dialogs (especially destructive ones) should require an explicit choice. | `boolean`                                                          | `false`     |
| `message`      | `message`       | Body description below the heading.                                                                                                                                                                          | `string \| undefined`                                              | `undefined` |
| `open`         | `open`          | Controls visibility. The component renders nothing while false.                                                                                                                                              | `boolean`                                                          | `false`     |
| `remarksLabel` | `remarks-label` | `cancellation` variant only — label above the required remarks textarea.                                                                                                                                     | `string`                                                           | `'Remarks'` |
| `remarksMax`   | `remarks-max`   | `cancellation` variant only — max characters for the remarks textarea.                                                                                                                                       | `number`                                                           | `500`       |
| `variant`      | `variant`       | Which confirmation pattern this is — drives default button labels/colours and whether Cancel/Remarks show.                                                                                                   | `"cancellation" \| "delete" \| "discard" \| "success" \| "yes-no"` | `'delete'`  |


## Events

| Event       | Description                                                                                              | Type                                |
| ----------- | -------------------------------------------------------------------------------------------------------- | ----------------------------------- |
| `gsClose`   | Fired on × / Cancel / backdrop click (when maskClosable).                                                | `CustomEvent<void>`                 |
| `gsConfirm` | Fired when the primary action is clicked, with the remarks text (empty unless `variant="cancellation"`). | `CustomEvent<{ remarks: string; }>` |


## Shadow Parts

| Part             | Description |
| ---------------- | ----------- |
| `"body"`         |             |
| `"close"`        |             |
| `"dialog"`       |             |
| `"footer"`       |             |
| `"header"`       |             |
| `"illustration"` |             |
| `"overlay"`      |             |
| `"remarks"`      |             |
| `"text"`         |             |


## Dependencies

### Depends on

- [gs-button](../gs-button)

### Graph
```mermaid
graph TD;
  gs-confirm-modal --> gs-button
  style gs-confirm-modal fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
