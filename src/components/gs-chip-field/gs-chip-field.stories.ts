import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

interface GsChipFieldArgs {
  label: string;
  size: string;
  status: string;
}

const meta: Meta<GsChipFieldArgs> = {
  title: 'Components/Chips/ChipField',
  component: 'gs-chip-field',
  tags: ['autodocs', 'version:v1'],
  parameters: {
    docs: {
      description: {
        component: `
Person or input value chip used inside multi-select fields. Pill-shaped
(999px radius), with a label and a dismissible close \`<button>\` — always a
real button, never a \`<div>\`/\`<span>\`, so it's keyboard- and
screen-reader-accessible for free.

**Leading element** — two mutually-exclusive slots: \`avatar\` (circular, for
person initials/photos) and \`icon\` (square, for a plain leading icon). Each
wrapper only renders when that specific slot has content — don't fill both
on the same chip.

**Sizes** — \`sm\` = 12px label / 16px avatar (default) · \`lg\` = 16px
SemiBold label / 24px avatar, with reduced left padding since the avatar
already gives a visual inset on that side.

**Status** — \`default\` (blue/10 bg) · \`caution\` (yellow/10 bg) · \`error\`
(red/10 bg).

**Accessibility** — the close button's accessible name is built from
\`label\` automatically ("Remove {label}") — never a generic "Remove" alone.
Clicking it fires \`gsRemove\`.

**When to use** — representing selected people, assignees, or input tokens
inside a multi-select text field. Keep names concise; cap avatar initials
at 2 characters.

**Don't** — use ChipField for static, non-editable name display outside an
input context — it's built to live inside a field.

Reference: Claude Design System → Primitives → Chips ("Chip Field").
        `,
      },
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'lg'],
      description:
        'sm = 12px label / 16px avatar (default) · lg = 16px SemiBold label / 24px avatar.',
    },
    status: {
      control: 'select',
      options: ['default', 'caution', 'error'],
      description: "Semantic state — drives the pill's background tint.",
    },
    label: {
      control: 'text',
      description:
        'Visible label — also used to build the close button\'s accessible name ("Remove {label}").',
    },
  },
  args: {
    label: 'Bruce Wayne',
    size: 'sm',
    status: 'default',
  },
  render: (args) => html`
    <gs-chip-field label=${args.label} size=${args.size} status=${args.status}>
      <span
        slot="avatar"
        style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;background:#bedbfe;color:#1d40af;font-size:9px;font-weight:600;"
        >BW</span
      >
    </gs-chip-field>
  `,
};
export default meta;

type Story = StoryObj<GsChipFieldArgs>;

export const Playground: Story = {};

export const Statuses: Story = {
  render: () => html`
    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
      <gs-chip-field label="Batman" status="default">
        <span
          slot="avatar"
          style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;background:#bedbfe;color:#1d40af;font-size:9px;font-weight:600;"
          >BW</span
        >
      </gs-chip-field>
      <gs-chip-field label="Snoop Dog" status="caution">
        <span
          slot="avatar"
          style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;background:#fde68a;color:#92400e;font-size:9px;font-weight:600;"
          >SD</span
        >
      </gs-chip-field>
      <gs-chip-field label="John Samuel" status="error">
        <span
          slot="avatar"
          style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;background:#fecaca;color:#981b1b;font-size:9px;font-weight:600;"
          >JS</span
        >
      </gs-chip-field>
    </div>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 12px;">
      <gs-chip-field label="Bruce Wayne" size="sm">
        <span
          slot="avatar"
          style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;background:#bedbfe;color:#1d40af;font-size:9px;font-weight:600;"
          >BW</span
        >
      </gs-chip-field>
      <gs-chip-field label="Bruce Wayne" size="lg">
        <span
          slot="avatar"
          style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;background:#bedbfe;color:#1d40af;font-size:9px;font-weight:600;"
          >BW</span
        >
      </gs-chip-field>
    </div>
  `,
};

export const WithIcon: Story = {
  render: () => html`
    <gs-chip-field label="Batman">
      <svg
        slot="icon"
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#64748b"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <circle cx="12" cy="8" r="4" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
      </svg>
    </gs-chip-field>
  `,
};

export const RemoveEvent: Story = {
  render: () => html`
    <gs-chip-field label="Bruce Wayne" @gsRemove=${() => console.log('gsRemove')}>
      <span
        slot="avatar"
        style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;background:#bedbfe;color:#1d40af;font-size:9px;font-weight:600;"
        >BW</span
      >
    </gs-chip-field>
  `,
};
