import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

interface GsTextFieldArgs {
  label: string;
  placeholder: string;
  size: string;
  status: string;
  helpText: string;
  required: boolean;
  disabled: boolean;
}

const searchIcon = html`<svg
  slot="prefix"
  width="14"
  height="14"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="1.8"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="11" cy="11" r="7" />
  <line x1="21" y1="21" x2="16.65" y2="16.65" />
</svg>`;

const meta: Meta<GsTextFieldArgs> = {
  title: 'Components/TextField',
  component: 'gs-text-field',
  tags: ['autodocs', 'version:v1'],
  parameters: {
    docs: {
      description: {
        component: `
Text fields collect user input in a structured, accessible container. Two
**sizes** (Large 40px default / Small 32px for compact toolbars and tables),
a \`status\`-driven validation model, and several composition patterns
(prefix/suffix icons, addons, textarea) — all wired to the 3-tier design
token system.

**States** — default · filled (reactive, once \`value\` is non-empty) · focus
(\`:focus-within\`, blue ring) · \`status="error"\` (red border + ring) ·
\`status="success"\` (green border + ring) · disabled.

**Composition** — \`prefix\`/\`suffix\` named slots for icons or short affixes
(e.g. "$", "USD"); \`addon-before\`/\`addon-after\` string props for attached
chips (e.g. "https://"); \`multiline\` + \`rows\` renders a \`<textarea>\`
instead of an \`<input>\`.

**Accessibility** — the visible \`label\` is associated via \`for\`/\`id\`; use
\`aria-label\` only for a single, contextually obvious field (e.g. an
icon-only search bar) — never as a substitute for a visible label when one is
feasible. \`helpText\` is linked via \`aria-describedby\`, and
\`aria-invalid="true"\` is set automatically when \`status="error"\`. On
touch devices, pad \`sm\`'s surrounding tap area to at least 40px — its own
32px box is below the recommended minimum touch target.

**When to use each size** — Large for logins, settings, checkout, and any
primary data-entry flow. Small for table filters, toolbars, and sidebars —
never mix the two sizes in the same row.

**Do** — always show a visible label; mark required fields with \`required\`;
default to Large.

**Don't** — use placeholder text as a label substitute; show \`status="error"\`
before the user has interacted with the field; disable a field without
explaining why (e.g. via \`helpText\`).

Reference: Claude Design System → Primitives → Text Fields.
        `,
      },
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'lg'],
      description:
        'Control height. lg=40px (default, for forms) / sm=32px (compact toolbars, filters, tables). Reflected → `:host([size])`.',
    },
    status: {
      control: 'select',
      options: ['default', 'error', 'success'],
      description:
        'Validation state — drives border colour, focus ring, and help text colour. Reflected → `:host([status])`.',
    },
    required: {
      control: 'boolean',
      description: 'Shows a required marker next to the label.',
    },
    disabled: {
      control: 'boolean',
      description: 'Disables interaction and dims the control.',
    },
    label: {
      control: 'text',
      description:
        'Visible label rendered above the control. Omit only for a single, contextually obvious field.',
    },
    placeholder: { control: 'text' },
    helpText: {
      control: 'text',
      description:
        'Helper, error, or success message shown below the control. Colour follows `status`.',
    },
  },
  args: {
    label: 'Email address',
    placeholder: 'you@example.com',
    size: 'lg',
    status: 'default',
    helpText: '',
    required: false,
    disabled: false,
  },
  render: (args) => html`
    <gs-text-field
      label=${args.label}
      placeholder=${args.placeholder}
      size=${args.size}
      status=${args.status}
      help-text=${args.helpText}
      ?required=${args.required}
      ?disabled=${args.disabled}
    ></gs-text-field>
  `,
};
export default meta;

type Story = StoryObj<GsTextFieldArgs>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 16px; max-width: 320px;">
      <gs-text-field label="Large (40px, default)" size="lg" placeholder="Jane Doe"></gs-text-field>
      <gs-text-field label="Small (32px)" size="sm" placeholder="Filter results…"></gs-text-field>
    </div>
  `,
};

export const Labels: Story = {
  render: () => html`
    <div style="display: flex; gap: 24px; max-width: 560px;">
      <gs-text-field aria-label="Search" placeholder="Search…"> ${searchIcon} </gs-text-field>
      <gs-text-field label="Email address" placeholder="you@example.com"></gs-text-field>
      <gs-text-field label="Full name" required placeholder="Jane Doe"></gs-text-field>
    </div>
  `,
};

export const States: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 16px; max-width: 320px;">
      <gs-text-field label="Default" placeholder="Placeholder"></gs-text-field>
      <gs-text-field label="Filled" value="Filled value"></gs-text-field>
      <gs-text-field
        label="Invalid"
        status="error"
        value="not-an-email"
        help-text="Please enter a valid email address"
      ></gs-text-field>
      <gs-text-field
        label="Success"
        status="success"
        value="johndoe"
        help-text="Username is available"
      ></gs-text-field>
      <gs-text-field label="Disabled" placeholder="Disabled" disabled></gs-text-field>
    </div>
  `,
};

export const WithIcon: Story = {
  render: () => html`
    <gs-text-field placeholder="Search components…" style="max-width: 280px;">
      ${searchIcon}
    </gs-text-field>
  `,
};

export const WithAddon: Story = {
  render: () => html`
    <gs-text-field
      label="Website"
      addon-before="https://"
      value="geoserve.io"
      style="max-width: 320px;"
    ></gs-text-field>
  `,
};

export const PrefixAndSuffix: Story = {
  render: () => html`
    <gs-text-field label="Amount" value="1,200" style="max-width: 240px;">
      <span slot="prefix" style="font-size:13px;font-weight:600;">$</span>
      <span slot="suffix" style="font-size:11px;font-weight:600;">USD</span>
    </gs-text-field>
  `,
};

export const Textarea: Story = {
  render: () => html`
    <gs-text-field
      label="Notes"
      multiline
      rows="4"
      placeholder="Add your notes here…"
      help-text="Max 500 characters"
      style="max-width: 320px;"
    ></gs-text-field>
  `,
};
