import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

interface GsChipInteractiveArgs {
  color: string;
  selected: boolean;
  disabled: boolean;
  outlined: boolean;
  label: string;
}

const COLORS = ['grey', 'navy', 'blue', 'red', 'yellow', 'teal', 'green'];

const checkIcon = html`<svg
  slot="icon"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2.5"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M20 6L9 17l-5-5" />
</svg>`;

const meta: Meta<GsChipInteractiveArgs> = {
  title: 'Components/Chips/ChipInteractive',
  component: 'gs-chip-interactive',
  tags: ['autodocs', 'version:v1'],
  parameters: {
    docs: {
      description: {
        component: `
Clickable filter/selection chip for search bars, toolbars, and filter
panels. Always a real \`<button>\`. The resting appearance is always neutral
grey — colour is only expressed once \`selected\`.

**States** — default (grey/50 bg) · hover (grey/100 bg) · selected (solid
\`color\` fill, white text — except yellow, which uses dark text for
contrast) · disabled (40% opacity, \`pointer-events: none\`) · focused
(1.5px brand-colour outline ring, 2px offset — never suppress
\`:focus-visible\`) · \`outlined\` (white bg + border at rest; selected still
fills solid and drops the border).

\`selected\` is mutable — toggled internally on click, but can also be driven
externally for group selection (single- or multi-select filter groups; wrap
a set in \`role="group"\` with an \`aria-label\`, see **Filter Group** below).
\`aria-pressed\` mirrors \`selected\` automatically.

**When to use** — filter bars, faceted search, tag selection — anywhere a
user toggles a filter/option on or off. Match the label exactly to the
filter value (e.g. "Marketing", not "Mktg").

**Don't** — use it for status display (use ChipStatus) or one-time
navigation actions (use a button/link). Don't abbreviate labels.

Reference: Claude Design System → Primitives → Chips ("Chip Interactive").
        `,
      },
    },
  },
  argTypes: {
    color: {
      control: 'select',
      options: COLORS,
      description: 'Colour applied once selected.',
    },
    selected: {
      control: 'boolean',
      description: 'Selected state — drives `aria-pressed` and the solid colour fill.',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables interaction and dims the chip.',
    },
    outlined: {
      control: 'boolean',
      description: 'White background + border at rest instead of filled grey.',
    },
    label: {
      control: 'text',
      description: 'Story-only control for the slotted label text.',
    },
  },
  args: {
    color: 'blue',
    selected: false,
    disabled: false,
    outlined: false,
    label: 'Chip',
  },
  render: (args) => html`
    <gs-chip-interactive
      color=${args.color}
      ?selected=${args.selected}
      ?disabled=${args.disabled}
      ?outlined=${args.outlined}
      >${args.label}</gs-chip-interactive
    >
  `,
};
export default meta;

type Story = StoryObj<GsChipInteractiveArgs>;

export const Playground: Story = {};

export const Colors: Story = {
  render: () => html`
    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
      ${COLORS.map(
        (c) => html`<gs-chip-interactive color=${c} selected>${c}</gs-chip-interactive>`,
      )}
    </div>
  `,
};

export const States: Story = {
  render: () => html`
    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
      <gs-chip-interactive>Default</gs-chip-interactive>
      <gs-chip-interactive selected>Selected</gs-chip-interactive>
      <gs-chip-interactive disabled>Disabled</gs-chip-interactive>
      <gs-chip-interactive outlined>Outlined</gs-chip-interactive>
      <gs-chip-interactive outlined selected>Outlined + Selected</gs-chip-interactive>
    </div>
  `,
};

export const WithIcon: Story = {
  render: () => html`
    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
      <gs-chip-interactive>${checkIcon}Chip</gs-chip-interactive>
      <gs-chip-interactive selected>${checkIcon}Chip</gs-chip-interactive>
    </div>
  `,
};

export const FilterGroup: Story = {
  render: () => html`
    <div role="group" aria-label="Filter by status" style="display: flex; gap: 8px;">
      <gs-chip-interactive color="green" selected>Active</gs-chip-interactive>
      <gs-chip-interactive color="yellow">Pending</gs-chip-interactive>
      <gs-chip-interactive color="red">Failed</gs-chip-interactive>
    </div>
  `,
};
