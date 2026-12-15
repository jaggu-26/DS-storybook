import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import type { GSSogSlipPoint } from './gs-chart-sog-slip';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function buildSeries(condition: 'laden' | 'ballast', seed: number): GSSogSlipPoint[] {
  let avg = condition === 'laden' ? 2.2 : 3.1;
  return MONTHS.map((label, i) => {
    const noisy = avg + Math.sin(i * 1.3 + seed) * 2.4 + (Math.random() - 0.5) * 1.2;
    avg += 0.18;
    const sog = (condition === 'laden' ? 12.2 : 12.8) + i * 0.16 + Math.sin(i * 0.7) * 0.2;
    return {
      label,
      condition,
      slip: Number(Math.max(0.5, noisy).toFixed(2)),
      slipAvg: Number(avg.toFixed(2)),
      sog: Number(sog.toFixed(2)),
    };
  });
}

const DATA: GSSogSlipPoint[] = [...buildSeries('laden', 0), ...buildSeries('ballast', 2)];

const meta: Meta = {
  title: 'Components/Charts/Line',
  component: 'gs-chart-sog-slip',
  tags: ['autodocs', 'version:v1'],
  parameters: {
    docs: {
      description: {
        component: `
Dual-axis line chart plotting slip % against speed-over-ground, split by
load condition — ported from the vessel analytics dashboard's "SOG and
Slip" card (Operational Analytics → Version 2 palette).

**Data shape** — pass \`data\` as a JS property: an array of \`{ label,
condition: 'laden'|'ballast', slip, slipAvg, sog }\`. Like
gs-chart-warranty-breach, the component filters by \`condition\` itself but
treats \`viewMode\` (Month/Voyage) as a display-only toggle — pass a
different \`data\` array per mode if needed.

**Axes** — slip % reads off the **left** axis, SOG (knots) off the
**right**; Chart.js keeps them as independent scales (\`y\` / \`y1\`) so the
two units never get compared on the same gridlines.

**Series** — a noisy daily/monthly slip % (dashed), its smoothed 7-day
average (solid — the only non-dashed line, matching the source dashboard),
and SOG (dashed, right axis). Legend labels pick up the active condition
automatically (e.g. "Laden Slip %" → "Ballast Slip %" when toggled).

**Rendering** — built on Chart.js; colours are read from this component's
CSS custom properties (\`--chart-ss-slip\`, \`--chart-ss-slip-avg\`,
\`--chart-ss-sog\`) at chart creation time, same caveat as the other two
chart components.

**Header actions** — drag handle, AI "Trend analysis" popover, and delete
confirmation all work the same way as gs-chart-warranty-breach.

**Empty state** — when the active condition has no rows, a neutral
icon/heading/description panel replaces the canvas (and the legend hides)
instead of showing an empty axes grid. Customise the copy via
\`emptyTitle\`/\`emptyDescription\`.

Reference: vessel-detail analytics dashboard → Operational Analytics →
SOG and Slip (Version 2 colour palette).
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
      <gs-chart-sog-slip
        .data=${DATA}
        @gsConditionChange=${(e: CustomEvent) => console.log('gsConditionChange', e.detail)}
        @gsViewModeChange=${(e: CustomEvent) => console.log('gsViewModeChange', e.detail)}
      ></gs-chart-sog-slip>
    </div>
  `,
};

export const BallastDefault: Story = {
  render: () => html`
    <div style="max-width: 736px;">
      <gs-chart-sog-slip .data=${DATA} condition="ballast"></gs-chart-sog-slip>
    </div>
  `,
};

export const Empty: Story = {
  render: () => html`
    <div style="max-width: 736px;">
      <gs-chart-sog-slip .data=${[]}></gs-chart-sog-slip>
    </div>
  `,
};
