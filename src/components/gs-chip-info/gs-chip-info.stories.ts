import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

interface GsChipInfoArgs {
  variant: string;
  color: string;
  size: string;
  label: string;
}

const COLORS = ['grey', 'blue', 'red', 'yellow', 'teal', 'green'];

const meta: Meta<GsChipInfoArgs> = {
  title: 'Components/Chips/ChipInfo',
  component: 'gs-chip-info',
  tags: ['autodocs', 'version:v1'],
  parameters: {
    docs: {
      description: {
        component: `
Static, non-interactive categorical label — tags, attribute indicators.
Supports **6 colours × 3 visual styles × 2 sizes**. For clickable
filter/selection chips use **ChipInteractive** instead; for a live semantic
status use **ChipStatus**.

**Styles** — \`filled\` (solid background, contrast-safe text) ·
\`outlined\` (white background, coloured border + text) · \`light\` (tinted
background, dark text).

**Sizes** — \`sm\` = 4px/8px padding (default) · \`lg\` = 8px padding.

Font: 12px Medium, 16px line-height, 4px border radius.

**When to use** — annotate content with metadata (e.g. "New", "Beta", a
priority level) in a card, table cell, or detail panel. Keep labels to 1–3
words; use title case for status-like values, sentence/lowercase case for
plain tags.

**Don't** — make it clickable (use ChipInteractive) or use it for live
operational status (use ChipStatus). Don't mix it with ChipStatus for the
same meaning, or exceed ~3 colours in one view.

Reference: Claude Design System → Primitives → Chips ("Chip Info").
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['filled', 'outlined', 'light'],
      description: 'Visual style.',
    },
    color: {
      control: 'select',
      options: COLORS,
      description: 'Colour.',
    },
    size: {
      control: 'select',
      options: ['sm', 'lg'],
      description: 'sm = 4px/8px padding (default) · lg = 8px padding.',
    },
    label: {
      control: 'text',
      description: 'Story-only control for the slotted label text.',
    },
  },
  args: {
    variant: 'filled',
    color: 'blue',
    size: 'sm',
    label: 'Chip',
  },
  render: (args) => html`
    <gs-chip-info variant=${args.variant} color=${args.color} size=${args.size}
      >${args.label}</gs-chip-info
    >
  `,
};
export default meta;

type Story = StoryObj<GsChipInfoArgs>;

export const Playground: Story = {};

export const Filled: Story = {
  render: () => html`
    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
      ${COLORS.map((c) => html`<gs-chip-info variant="filled" color=${c}>${c}</gs-chip-info>`)}
    </div>
  `,
};

export const Outlined: Story = {
  render: () => html`
    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
      ${COLORS.map((c) => html`<gs-chip-info variant="outlined" color=${c}>${c}</gs-chip-info>`)}
    </div>
  `,
};

export const Light: Story = {
  render: () => html`
    <div style="display: flex; gap: 8px; flex-wrap: wrap;">
      ${COLORS.map((c) => html`<gs-chip-info variant="light" color=${c}>${c}</gs-chip-info>`)}
    </div>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 8px;">
      <gs-chip-info size="sm" color="blue">Small</gs-chip-info>
      <gs-chip-info size="lg" color="blue">Large</gs-chip-info>
    </div>
  `,
};
