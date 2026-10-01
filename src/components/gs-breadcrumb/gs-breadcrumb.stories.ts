import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

interface GsBreadcrumbArgs {
  size: string;
  separator: string;
}

const SAMPLE_ITEMS = [
  { label: 'Masters', href: '/masters' },
  { label: 'Masters', href: '/masters/sub' },
  { label: 'Masters' },
];

const starIcon = (index: number) =>
  html`<svg
    slot="icon-${index}"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <polygon
      points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"
    />
  </svg>`;

const meta: Meta<GsBreadcrumbArgs> = {
  title: 'Components/Breadcrumb',
  component: 'gs-breadcrumb',
  tags: ['autodocs', 'version:v1'],
  parameters: {
    docs: {
      description: {
        component: `
Breadcrumbs show the user's current location in a navigation hierarchy. They
are secondary orientation aids — not primary controls — and let users jump to
any ancestor level. Each item is an icon-optional link; the final item is
always the current, non-interactive page.

**Anatomy** — \`nav[aria-label]\` → \`ol\` → per-item \`li\`: ancestor links
(\`<a>\`), an \`aria-hidden\` separator \`li\`, and a non-interactive current-page
\`<span>\` carrying \`aria-current="page"\`. An optional \`···\` button appears
when \`max-items\` collapses a deep path, and expands the hidden middle levels
on click.

**States** — default (muted link) · hover (brand colour) · current page
(bold, dark) · disabled (muted, non-interactive).

**Accessibility** — the \`<nav>\` carries \`aria-label\` (default
\`"Breadcrumb"\`) as a landmark distinct from primary navigation; separators
are \`aria-hidden\`; only ancestor links sit in the tab order — the current
page and separators are skipped. When multiple breadcrumbs appear on one
page (see **Sizes** below), give each a distinct \`aria-label\` — the
\`landmark-unique\` a11y rule fails otherwise. Icons (the \`icon-{index}\`
slots) are always wrapped \`aria-hidden\` regardless of what's slotted, since
the label already names the destination.

**When to use** — apps with 3+ real levels of parent–child structure (detail
pages nested in lists, multi-step settings, deep-linkable pages). Skip it in
flat apps under 3 levels, in wizards/checkout flows (use a Stepper — it
communicates linear progress, not free back-navigation), inside
modals/drawers, or in mobile-only contexts already covered by the OS back
gesture.

**Content** — keep labels short (1–3 words), title case, matching the
destination page's own heading; if used, an icon must appear on every item
in the trail, never mixed.

**Common mistakes** — making the current page clickable; forgetting
\`aria-hidden\` on decorative icons; reusing one \`aria-label\` across multiple
breadcrumbs on the same page; mixing icon and non-icon items in one trail.

Reference: Claude Design System → Primitives → Breadcrumb.
        `,
      },
    },
  },
  argTypes: {
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Text + icon size. sm=12px / md=14px / lg=16px. Reflected → `:host([size])`.',
    },
    separator: {
      control: 'text',
      description: 'Separator rendered between items.',
    },
  },
  args: {
    size: 'md',
    separator: '/',
  },
  render: (args) => html`
    <gs-breadcrumb
      size=${args.size}
      separator=${args.separator}
      .items=${SAMPLE_ITEMS}
    ></gs-breadcrumb>
  `,
};
export default meta;

type Story = StoryObj<GsBreadcrumbArgs>;

export const Playground: Story = {};

export const Sizes: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Each instance needs a distinct `aria-label` — multiple `<nav>` landmarks on the same page with the same accessible name fail the `landmark-unique` a11y rule.',
      },
    },
  },
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 20px;">
      <gs-breadcrumb
        size="sm"
        aria-label="Breadcrumb, small"
        .items=${SAMPLE_ITEMS}
      ></gs-breadcrumb>
      <gs-breadcrumb
        size="md"
        aria-label="Breadcrumb, medium"
        .items=${SAMPLE_ITEMS}
      ></gs-breadcrumb>
      <gs-breadcrumb
        size="lg"
        aria-label="Breadcrumb, large"
        .items=${SAMPLE_ITEMS}
      ></gs-breadcrumb>
    </div>
  `,
};

export const WithIcon: Story = {
  render: () => html`
    <gs-breadcrumb .items=${SAMPLE_ITEMS}>
      ${starIcon(0)} ${starIcon(1)} ${starIcon(2)}
    </gs-breadcrumb>
  `,
};

export const DisabledItem: Story = {
  render: () => html`
    <gs-breadcrumb
      .items=${[
        { label: 'Masters', href: '/masters' },
        { label: 'Masters', href: '/masters/sub', disabled: true },
        { label: 'Masters' },
      ]}
    ></gs-breadcrumb>
  `,
};

export const Collapsed: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Collapses to root / ··· / tail once the item count exceeds `max-items`. Root and the current page are always visible; click the ellipsis to reveal the hidden middle levels.',
      },
    },
  },
  render: () => html`
    <gs-breadcrumb
      max-items="3"
      .items=${[
        { label: 'Masters', href: '/1' },
        { label: 'Masters', href: '/2' },
        { label: 'Masters', href: '/3' },
        { label: 'Masters', href: '/4' },
        { label: 'Masters' },
      ]}
    ></gs-breadcrumb>
  `,
};

export const CustomSeparator: Story = {
  args: { separator: '>' },
};

export const ItemClickEvent: Story = {
  render: () => html`
    <gs-breadcrumb
      .items=${SAMPLE_ITEMS}
      @gsItemClick=${(e: CustomEvent) => console.log('gsItemClick', e.detail)}
    ></gs-breadcrumb>
  `,
};
