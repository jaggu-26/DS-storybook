# gs-chart-sog-slip



<!-- Auto Generated Below -->


## Overview

Dual-axis line chart plotting slip % against speed-over-ground, split by
load condition — ported from the vessel analytics "SOG and Slip" card.
Slip (%) reads off the left axis, SOG (kn) off the right.

## Properties

| Property           | Attribute           | Description                                                                              | Type                   | Default                                                                                      |
| ------------------ | ------------------- | ---------------------------------------------------------------------------------------- | ---------------------- | -------------------------------------------------------------------------------------------- |
| `condition`        | `condition`         | Mutable — toggled by the Laden/Ballast pills.                                            | `"ballast" \| "laden"` | `"laden"`                                                                                    |
| `data`             | --                  | Full dataset across both load conditions — the component filters by `condition` itself.  | `GSSogSlipPoint[]`     | `[]`                                                                                         |
| `emptyDescription` | `empty-description` | Description shown in the empty state when the active condition has no rows.              | `string`               | `"Speed-over-ground and slip readings will show up here once this vessel starts reporting."` |
| `emptyTitle`       | `empty-title`       | Heading shown in the empty state when the active condition has no rows.                  | `string`               | `"No slip data yet"`                                                                         |
| `heading`          | `heading`           |                                                                                          | `string`               | `"SOG and Slip"`                                                                             |
| `height`           | `height`            | Canvas height in px — matches the reference dashboard's ~266px plot area.                | `number`               | `266`                                                                                        |
| `subheading`       | `subheading`        |                                                                                          | `string`               | `"Laden/Ballast — slip & speed over ground"`                                                 |
| `viewMode`         | `view-mode`         | Purely a display toggle — pass different `data` per mode (see gs-chart-warranty-breach). | `"month" \| "voyage"`  | `"month"`                                                                                    |


## Events

| Event               | Description                                                                                                                   | Type                                              |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| `gsConditionChange` |                                                                                                                               | `CustomEvent<{ condition: GSSogSlipCondition; }>` |
| `gsDelete`          | Fired after the user confirms deletion in the "Delete Chart?" modal — the host is responsible for actually removing the card. | `CustomEvent<void>`                               |
| `gsDragEnd`         |                                                                                                                               | `CustomEvent<void>`                               |
| `gsDragStart`       | Fired when a drag initiated from the drag handle begins/ends — pair with a parent grid to implement reordering.               | `CustomEvent<void>`                               |
| `gsViewModeChange`  |                                                                                                                               | `CustomEvent<{ viewMode: GSSogSlipViewMode; }>`   |


## Shadow Parts

| Part             | Description |
| ---------------- | ----------- |
| `"card"`         |             |
| `"controls"`     |             |
| `"header"`       |             |
| `"header-icons"` |             |
| `"legend"`       |             |


----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
