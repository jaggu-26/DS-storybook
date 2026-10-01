import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

interface GsPopoverItemArgs {
  label: string;
  danger: boolean;
  disabled: boolean;
  href: string;
}

const editIcon = html`<svg
  slot="icon"
  width="16"
  height="16"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
</svg>`;

const meta: Meta<GsPopoverItemArgs> = {
  title: 'Components/Popover/PopoverItem',
  component: 'gs-popover-item',
  tags: ['autodocs', 'version:v1'],
  parameters: {
    docs: {
      description: {
        component: `
A single action row inside a **gs-popover** panel — 40px min-height, 12px
padding, 14px Medium text. Renders as a real \`<a>\` when \`href\` is set,
otherwise a real \`<button>\`, so it's keyboard- and screen-reader-accessible
for free.

**Icon** — an optional \`slot="icon"\` (fixed 24×24 box); hidden entirely
when nothing is slotted.

**\`danger\`** — red text/hover for a destructive action (e.g. "Delete").
Group destructive items last, separated by a **PopoverDivider**.

Reference: Claude Design System → Panels → Popover.
        `,
      },
    },
  },
  argTypes: {
    label: { control: 'text' },
    danger: { control: 'boolean' },
    disabled: { control: 'boolean' },
    href: { control: 'text' },
  },
  args: { label: 'Edit', danger: false, disabled: false, href: '' },
};
export default meta;

type Story = StoryObj<GsPopoverItemArgs>;

export const Playground: Story = {
  render: (args) => html`
    <div style="width:220px;border:1px solid #e2e8f0;border-radius:8px;padding:4px;">
      <gs-popover-item
        ?danger=${args.danger}
        ?disabled=${args.disabled}
        href=${args.href || undefined}
      >
        ${editIcon} ${args.label}
      </gs-popover-item>
    </div>
  `,
};

export const List: Story = {
  render: () => html`
    <div style="width:220px;border:1px solid #e2e8f0;border-radius:8px;padding:4px;">
      <gs-popover-item>${editIcon} Edit</gs-popover-item>
      <gs-popover-item>Clone</gs-popover-item>
      <gs-popover-item disabled>Archive</gs-popover-item>
      <gs-popover-divider></gs-popover-divider>
      <gs-popover-item danger>Delete</gs-popover-item>
    </div>
  `,
};
