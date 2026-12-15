import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import type { GSWarrantyBreachPoint } from './gs-chart-warranty-breach';

const DATA: GSWarrantyBreachPoint[] = [
  { label: 'May', condition: 'laden', speedBreach: 9, consumptionBreach: 14 },
  { label: 'Jun', condition: 'laden', speedBreach: 23, consumptionBreach: 20 },
  { label: 'Jul', condition: 'laden', speedBreach: 15, consumptionBreach: 9 },
  { label: 'Aug', condition: 'laden', speedBreach: 13, consumptionBreach: 17 },
  { label: 'Sep', condition: 'laden', speedBreach: 20, consumptionBreach: 12 },
  { label: 'Oct', condition: 'laden', speedBreach: 9, consumptionBreach: 7 },

  { label: 'May', condition: 'ballast', speedBreach: 5, consumptionBreach: 8 },
  { label: 'Jun', condition: 'ballast', speedBreach: 12, consumptionBreach: 10 },
  { label: 'Jul', condition: 'ballast', speedBreach: 8, consumptionBreach: 6 },
  { label: 'Aug', condition: 'ballast', speedBreach: 6, consumptionBreach: 9 },
  { label: 'Sep', condition: 'ballast', speedBreach: 11, consumptionBreach: 7 },
  { label: 'Oct', condition: 'ballast', speedBreach: 4, consumptionBreach: 3 },
];

const meta: Meta = {
  title: 'Components/Charts/Bar',
  component: 'gs-chart-warranty-breach',
  tags: ['autodocs', 'version:v1'],
  parameters: {
    docs: {
      description: {
        component: `
Grouped bar chart of warranty-breach counts (speed vs consumption) per
month or voyage, split by load condition — ported from the vessel
analytics dashboard's "Warranty Breach" card (Operational Analytics →
Version 2 palette).

**Data shape** — pass \`data\` as a JS property (not an HTML attribute):
an array of \`{ label, condition: 'laden'|'ballast', speedBreach,
consumptionBreach }\`. The component filters client-side by \`condition\`;
it does not re-bucket by month vs voyage itself — the **Month / Voyage**
toggle is a display control only, so pass a different \`data\` array for
each mode if your data model distinguishes them.

**Controls** — **Laden / Ballast** pills filter which condition's bars are
shown (mutable \`condition\` prop, emits \`gsConditionChange\`). **Month /
Voyage** switches the x-axis grouping label (mutable \`viewMode\` prop,
emits \`gsViewModeChange\`) — purely cosmetic, as above.

**Rendering** — built on Chart.js (a new dependency for this design
system); the canvas reads its colours from this component's CSS custom
properties at creation time (canvas content can't resolve \`var()\` itself),
so overriding \`--chart-wb-speed\`/\`--chart-wb-consumption\` after the first
render needs the chart to be recreated (e.g. force a re-mount).

**Header actions** — the drag handle (real HTML5 drag, emits
\`gsDragStart\`/\`gsDragEnd\` for a parent grid to implement reordering), the
AI sparkle icon (opens a "Trend analysis" popover with a lightweight
first-half-vs-second-half trend computed from the active condition's data),
and the delete icon (opens the "Delete Chart?" confirmation, emits
\`gsDelete\` once confirmed) are all pixel-matched against the reference.
The "Deep Dive" drill-down modal and the box/eye icons that open it are
out of scope for this pass; a \`slot="actions"\` is exposed in the header
for adding them later without changing the chart itself.

**Empty state** — when the active condition has no rows, a neutral
icon/heading/description panel replaces the canvas (and the legend hides)
instead of showing an empty axes grid. Customise the copy via
\`emptyTitle\`/\`emptyDescription\`.

Reference: vessel-detail analytics dashboard → Operational Analytics →
Warranty Breach (Version 2 colour palette).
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
      <gs-chart-warranty-breach
        .data=${DATA}
        @gsConditionChange=${(e: CustomEvent) => console.log('gsConditionChange', e.detail)}
        @gsViewModeChange=${(e: CustomEvent) => console.log('gsViewModeChange', e.detail)}
      ></gs-chart-warranty-breach>
    </div>
  `,
};

export const BallastDefault: Story = {
  render: () => html`
    <div style="max-width: 736px;">
      <gs-chart-warranty-breach .data=${DATA} condition="ballast"></gs-chart-warranty-breach>
    </div>
  `,
};

export const Empty: Story = {
  render: () => html`
    <div style="max-width: 736px;">
      <gs-chart-warranty-breach .data=${[]}></gs-chart-warranty-breach>
    </div>
  `,
};
