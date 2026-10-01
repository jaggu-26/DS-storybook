import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

const meta: Meta = {
  title: 'Components/Popover/PopoverDivider',
  component: 'gs-popover-divider',
  tags: ['autodocs', 'version:v1'],
  parameters: {
    docs: {
      description: {
        component: `
Full-width 1px horizontal separator between sections of a **gs-popover**
panel, with a 12px side inset. Decorative — \`role="separator"\` and
\`aria-hidden="true"\` are set automatically.

Reference: Claude Design System → Panels → Popover.
        `,
      },
    },
  },
};
export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () => html`
    <div style="width:220px;border:1px solid #e2e8f0;border-radius:8px;padding:4px;">
      <gs-popover-item>Edit</gs-popover-item>
      <gs-popover-item>Clone</gs-popover-item>
      <gs-popover-divider></gs-popover-divider>
      <gs-popover-item danger>Delete</gs-popover-item>
    </div>
  `,
};
