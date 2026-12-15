import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import type { GSSpeedConsumptionPoint } from './gs-chart-speed-consumption';

// Fuel roughly follows a cubic speed-power law — synthetic points approximating
// the reference dashboard's scatter, laden consistently above ballast.
const cubic = (speed: number, k: number) => Number((k * Math.pow(speed / 14, 3) * 2.6).toFixed(3));

const SPEEDS = [9, 9.5, 10, 10.5, 11, 11.5, 12, 12.5, 13, 13.5, 14];

const ladenPoints: GSSpeedConsumptionPoint[] = SPEEDS.map((speed) => ({
  speed,
  fuel: cubic(speed, 1.08) + (Math.random() - 0.5) * 0.08,
}));
const ballastPoints: GSSpeedConsumptionPoint[] = SPEEDS.map((speed) => ({
  speed,
  fuel: cubic(speed, 0.85) + (Math.random() - 0.5) * 0.07,
}));

const REG_SPEEDS = Array.from({ length: 29 }, (_, i) => i * 0.5);
const ladenRegression: GSSpeedConsumptionPoint[] = REG_SPEEDS.map((speed) => ({
  speed,
  fuel: cubic(speed, 1.08),
}));
const ballastRegression: GSSpeedConsumptionPoint[] = REG_SPEEDS.map((speed) => ({
  speed,
  fuel: cubic(speed, 0.85),
}));

const meta: Meta = {
  title: 'Components/Charts/Scatter',
  component: 'gs-chart-speed-consumption',
  tags: ['autodocs', 'version:v1'],
  parameters: {
    docs: {
      description: {
        component: `
Fuel-vs-speed scatter plot with a fitted regression curve per load
condition — ported from the vessel analytics dashboard's "Speed and
Consumption" card (Operational Analytics → Version 2 palette).

**Data shape** — four JS properties (not HTML attributes), each an array
of \`{ speed, fuel }\`: \`ladenPoints\`/\`ballastPoints\` (the raw scatter) and
\`ladenRegression\`/\`ballastRegression\` (the fitted curve, rendered as a
dashed line with no markers). The component does not compute the
regression itself — curve-fitting (a cubic speed-power law for vessel fuel
consumption) is a data-pipeline concern, not something a presentational
chart component should own; feed it pre-computed curve points.

**Legend** — solid dots for the two scatter series (Laden / Ballast),
dashed line swatches for their regressions. Hovering a point shows a
tooltip with its exact speed/fuel values; the tooltip filters out the
regression series so it only ever reports real data points.

**Rendering** — built on Chart.js; colours are read from this component's
CSS custom properties (\`--chart-sc-laden\`, \`--chart-sc-ballast\`) at chart
creation time, same caveat as gs-chart-warranty-breach.

**Header actions** — drag handle, AI "Trend analysis" popover, and delete
confirmation all work the same way as gs-chart-warranty-breach.

**Empty state** — when both \`ladenPoints\` and \`ballastPoints\` are empty, a
neutral icon/heading/description panel replaces the canvas (and the legend
hides) instead of showing an empty axes grid. Customise the copy via
\`emptyTitle\`/\`emptyDescription\`.

Reference: vessel-detail analytics dashboard → Operational Analytics →
Speed and Consumption (Version 2 colour palette).
        `,
      },
    },
  },
};
export default meta;

type Story = StoryObj;

export const Playground: Story = {
  render: () => html`
    <div style="max-width: 736px;">
      <gs-chart-speed-consumption
        .ladenPoints=${ladenPoints}
        .ballastPoints=${ballastPoints}
        .ladenRegression=${ladenRegression}
        .ballastRegression=${ballastRegression}
      ></gs-chart-speed-consumption>
    </div>
  `,
};

export const ScatterOnly: Story = {
  render: () => html`
    <div style="max-width: 736px;">
      <gs-chart-speed-consumption
        .ladenPoints=${ladenPoints}
        .ballastPoints=${ballastPoints}
      ></gs-chart-speed-consumption>
    </div>
  `,
};

export const Empty: Story = {
  render: () => html`
    <div style="max-width: 736px;">
      <gs-chart-speed-consumption
        .ladenPoints=${[]}
        .ballastPoints=${[]}
      ></gs-chart-speed-consumption>
    </div>
  `,
};
