import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

interface GsPopoverToggleRowArgs {
  label: string;
}

const meta: Meta<GsPopoverToggleRowArgs> = {
  title: 'Components/Popover/PopoverToggleRow',
  component: 'gs-popover-toggle-row',
  tags: ['autodocs', 'version:v1'],
  parameters: {
    docs: {
      description: {
        component: `
A row with a label on the left and a control (typically a toggle/checkbox)
on the right, inside a **gs-popover** panel — the "Active Counterparty"
pattern: a settings action reachable without leaving the record, without
building a full settings page.

Reference: Claude Design System → Panels → Popover.
        `,
      },
    },
  },
  argTypes: {
    label: { control: 'text' },
  },
  args: { label: 'Active Counterparty' },
};
export default meta;

type Story = StoryObj<GsPopoverToggleRowArgs>;

export const Playground: Story = {
  render: (args) => html`
    <div style="width:240px;border:1px solid #e2e8f0;border-radius:8px;padding:4px;">
      <gs-popover-item>View history</gs-popover-item>
      <gs-popover-divider></gs-popover-divider>
      <gs-popover-toggle-row label=${args.label}>
        <input type="checkbox" checked />
      </gs-popover-toggle-row>
    </div>
  `,
};
