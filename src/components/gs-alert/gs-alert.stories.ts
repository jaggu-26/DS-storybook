import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

interface GsAlertArgs {
  type: string;
  size: string;
  heading: string;
  description: string;
  showIcon: boolean;
  closable: boolean;
}

const meta: Meta<GsAlertArgs> = {
  title: 'Components/Banners/Alert',
  component: 'gs-alert',
  tags: ['autodocs', 'version:v1'],
  parameters: {
    docs: {
      description: {
        component: `
Compact, inline contextual alert strip — tied to the surrounding content
(a form section, a panel, a table row), unlike **Banner** which is a
standalone announcement card floating on its own.

**Types** — \`info\` (blue) · \`success\` (teal) · \`warning\` (yellow) ·
\`error\` (red). Each carries a fixed, built-in icon and colour — not
customizable per instance, since the whole point of a semantic alert is a
consistent, recognizable meaning across the app.

**Sizes** — \`lg\` (default, 52px min-height, 14px text) · \`sm\` (8px
padding, 12px text).

**Anatomy** — type icon (\`showIcon\`, default true) → title + description
body → optional \`slot="action"\` (a custom control, e.g. a "Retry" link) →
optional × close button (\`closable\`, defaults to **false** here — unlike
Banner — an inline alert is often meant to persist alongside its content
rather than be dismissed).

**Dismiss** — same 300ms height/opacity collapse as Banner, firing
\`gsClose\` once complete. Respects \`prefers-reduced-motion\`.

**Accessibility** — \`role="alert"\` + \`aria-live="polite"\` on every type
(not just error) — matching the spec's own choice not to differentiate
assertive vs. polite by severity. The icon is \`aria-hidden\`; the close
button has \`aria-label="Dismiss"\`.

**When to use** — validation feedback tied to a specific form/section,
inline status callouts inside a panel or card, contextual warnings scoped
to the content around them.

**Don't** — use it for page-level announcements with actions (use Banner);
stack more than 2 at once; use error styling for a non-error message.

Reference: Claude Design System → Primitives → Banners ("Info Banner" / Alert).
        `,
      },
    },
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['info', 'success', 'warning', 'error'],
    },
    size: { control: 'select', options: ['lg', 'sm'] },
    heading: { control: 'text' },
    description: { control: 'text' },
    showIcon: { control: 'boolean' },
    closable: { control: 'boolean' },
  },
  args: {
    type: 'info',
    size: 'lg',
    heading: 'Heads up',
    description: 'This section auto-saves every 30 seconds.',
    showIcon: true,
    closable: false,
  },
};
export default meta;

type Story = StoryObj<GsAlertArgs>;

export const Playground: Story = {
  render: (args) => html`
    <gs-alert
      type=${args.type}
      size=${args.size}
      heading=${args.heading}
      description=${args.description}
      ?showIcon=${args.showIcon}
      ?closable=${args.closable}
      @gsClose=${() => console.log('gsClose')}
    ></gs-alert>
  `,
};

export const AllTypes: Story = {
  render: () => html`
    <div style="display:flex; flex-direction:column; gap:12px; max-width:480px;">
      <gs-alert
        type="info"
        heading="Info"
        description="Informational context for the surrounding section."
      ></gs-alert>
      <gs-alert
        type="success"
        heading="Success"
        description="The port call was submitted successfully."
      ></gs-alert>
      <gs-alert
        type="warning"
        heading="Warning"
        description="This vessel's ETA has changed since last review."
      ></gs-alert>
      <gs-alert
        type="error"
        heading="Error"
        description="Failed to save — check the required fields below."
      ></gs-alert>
    </div>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display:flex; flex-direction:column; gap:12px; max-width:480px;">
      <gs-alert
        type="info"
        size="lg"
        heading="Large (default)"
        description="52px min-height, 14px text."
      ></gs-alert>
      <gs-alert
        type="info"
        size="sm"
        heading="Small"
        description="8px padding, 12px text."
      ></gs-alert>
    </div>
  `,
};

export const Closable: Story = {
  render: () => html`
    <gs-alert
      type="warning"
      heading="Unsaved changes"
      description="Your edits haven't been saved yet."
      closable
      @gsClose=${() => console.log('gsClose')}
    ></gs-alert>
  `,
};

export const WithAction: Story = {
  render: () => html`
    <gs-alert type="error" heading="Sync failed" description="Couldn't reach the server.">
      <a slot="action" href="#" style="font-size:13px;font-weight:600;color:inherit;">Retry</a>
    </gs-alert>
  `,
};

export const NoIcon: Story = {
  render: () => html`
    <gs-alert
      type="info"
      heading="No icon"
      description="showIcon is set to false."
      .showIcon=${false}
    ></gs-alert>
  `,
};
