# gs-chart-warranty-breach



<!-- Auto Generated Below -->


## Overview

Grouped bar chart of warranty-breach counts (speed vs consumption) per
month or voyage, split by load condition — ported from the vessel
analytics "Warranty Breach" card.

## Properties

| Property           | Attribute           | Description                                                                                                                 | Type                      | Default                                                                                                   |
| ------------------ | ------------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------- | --------------------------------------------------------------------------------------------------------- |
| `condition`        | `condition`         | Which load condition's series is plotted. Mutable — toggled by the Laden/Ballast pills.                                     | `"ballast" \| "laden"`    | `"laden"`                                                                                                 |
| `data`             | --                  | Full dataset across both load conditions — the component filters by `condition` itself.                                     | `GSWarrantyBreachPoint[]` | `[]`                                                                                                      |
| `emptyDescription` | `empty-description` | Description shown in the empty state when the active condition has no rows.                                                 | `string`                  | `"Once speed and consumption readings come in for this period, warranty breach counts will appear here."` |
| `emptyTitle`       | `empty-title`       | Heading shown in the empty state when the active condition has no rows.                                                     | `string`                  | `"No breach data yet"`                                                                                    |
| `heading`          | `heading`           |                                                                                                                             | `string`                  | `"Warranty Breach"`                                                                                       |
| `height`           | `height`            | Canvas height in px — matches the reference dashboard's ~264px plot area.                                                   | `number`                  | `264`                                                                                                     |
| `subheading`       | `subheading`        |                                                                                                                             | `string`                  | `"Warranty Breach — Monthly breach count"`                                                                |
| `viewMode`         | `view-mode`         | Purely a display toggle — re-bucketing by voyage vs month is the data provider's job (pass different `data` for each mode). | `"month" \| "voyage"`     | `"month"`                                                                                                 |


## Events

| Event               | Description                                                                                                                   | Type                                               |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| `gsConditionChange` |                                                                                                                               | `CustomEvent<{ condition: GSWarrantyCondition; }>` |
| `gsDelete`          | Fired after the user confirms deletion in the "Delete Chart?" modal — the host is responsible for actually removing the card. | `CustomEvent<void>`                                |
| `gsDragEnd`         |                                                                                                                               | `CustomEvent<void>`                                |
| `gsDragStart`       | Fired when a drag initiated from the drag handle begins/ends — pair with a parent grid to implement reordering.               | `CustomEvent<void>`                                |
| `gsViewModeChange`  |                                                                                                                               | `CustomEvent<{ viewMode: GSWarrantyViewMode; }>`   |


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
