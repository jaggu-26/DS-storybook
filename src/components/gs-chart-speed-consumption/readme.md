# gs-chart-speed-consumption



<!-- Auto Generated Below -->


## Overview

Fuel-vs-speed scatter plot with a fitted regression curve for each load
condition — ported from the vessel analytics "Speed and Consumption"
card. Regression points are supplied by the caller rather than computed
here: curve-fitting (quadratic/cubic speed-power law) is a data-pipeline
concern, not something a presentational chart component should own.

## Properties

| Property            | Attribute           | Description                                                                    | Type                        | Default                                                                                 |
| ------------------- | ------------------- | ------------------------------------------------------------------------------ | --------------------------- | --------------------------------------------------------------------------------------- |
| `ballastPoints`     | --                  |                                                                                | `GSSpeedConsumptionPoint[]` | `[]`                                                                                    |
| `ballastRegression` | --                  | Fitted curve for the ballast condition — rendered as a dashed line, no points. | `GSSpeedConsumptionPoint[]` | `[]`                                                                                    |
| `emptyDescription`  | `empty-description` | Description shown in the empty state when there are no scatter points at all.  | `string`                    | `"Speed and fuel consumption readings will appear here once recorded for this vessel."` |
| `emptyTitle`        | `empty-title`       | Heading shown in the empty state when there are no scatter points at all.      | `string`                    | `"No consumption data yet"`                                                             |
| `heading`           | `heading`           |                                                                                | `string`                    | `"Speed and Consumption"`                                                               |
| `height`            | `height`            | Canvas height in px — matches the reference dashboard's ~265px plot area.      | `number`                    | `265`                                                                                   |
| `ladenPoints`       | --                  |                                                                                | `GSSpeedConsumptionPoint[]` | `[]`                                                                                    |
| `ladenRegression`   | --                  | Fitted curve for the laden condition — rendered as a dashed line, no points.   | `GSSpeedConsumptionPoint[]` | `[]`                                                                                    |
| `subheading`        | `subheading`        |                                                                                | `string`                    | `"Ballast vs Laden — At Sea"`                                                           |


## Events

| Event         | Description                                                                                                                   | Type                |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| `gsDelete`    | Fired after the user confirms deletion in the "Delete Chart?" modal — the host is responsible for actually removing the card. | `CustomEvent<void>` |
| `gsDragEnd`   |                                                                                                                               | `CustomEvent<void>` |
| `gsDragStart` | Fired when a drag initiated from the drag handle begins/ends — pair with a parent grid to implement reordering.               | `CustomEvent<void>` |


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
