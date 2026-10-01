import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

interface GsChipStatusArgs {
  color: string;
  label: string;
  live: boolean;
}

const STATUSES: [string, string][] = [
  ['grey', 'Inactive'],
  ['blue', 'Processing'],
  ['green', 'Active'],
  ['teal', 'Synced'],
  ['yellow', 'Pending'],
  ['orange', 'Warning'],
  ['red', 'Failed'],
];

const meta: Meta<GsChipStatusArgs> = {
  title: 'Components/Chips/ChipStatus',
  component: 'gs-chip-status',
  tags: ['autodocs', 'version:v1'],
  parameters: {
    docs: {
      description: {
        component: `
Semantic status indicator for data tables, detail panels, and record lists.
Each colour carries a standardized meaning — always a light-tint background
with dark, accessible text. No size variants. Static: never attach click
handlers.

| Colour | Meaning |
| --- | --- |
| grey | Inactive, Archived, Neutral |
| blue | Processing, In progress, Informational |
| green | Active, Completed, Success |
| teal | Synced, Connected, Live |
| yellow | Pending, Awaiting, Review needed |
| orange | Warning, Attention required |
| red | Error, Failed, Critical |

Set \`live\` only for a status that updates in place (e.g. a live sync
indicator) — it renders \`role="status"\` (pair it with \`aria-live="polite"\`
on the parent), and putting that on every row of a static list/table would
be a noisy live region.

**When to use** — communicate the current operational state of a record.

**Don't** — reuse it for categories/tags with no operational meaning (use
ChipInfo instead), or repurpose a status colour to mean something different
in a different context — that overloads the standardized colour→meaning
table above.

Reference: Claude Design System → Primitives → Chips ("Chip Status").
        `,
      },
    },
  },
  argTypes: {
    color: {
      control: 'select',
      options: STATUSES.map(([c]) => c),
      description: 'Colour — see the meaning table above.',
    },
    label: {
      control: 'text',
      description: 'Story-only control for the slotted label text.',
    },
    live: {
      control: 'boolean',
      description:
        'Announces changes to assistive tech as an ARIA live region (`role="status"`). Only for a status that updates in place.',
    },
  },
  args: {
    color: 'green',
    label: 'Active',
    live: false,
  },
  render: (args) => html`
    <gs-chip-status color=${args.color} ?live=${args.live}>${args.label}</gs-chip-status>
  `,
};
export default meta;

type Story = StoryObj<GsChipStatusArgs>;

export const Playground: Story = {};

export const AllStatuses: Story = {
  render: () => html`
    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
      ${STATUSES.map(([c, label]) => html`<gs-chip-status color=${c}>${label}</gs-chip-status>`)}
    </div>
  `,
};
