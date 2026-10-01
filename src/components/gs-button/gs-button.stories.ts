import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

const VARIANTS = [
  'primary',
  'secondary',
  'tertiary',
  'danger',
  'danger-secondary',
  'neutral',
  'link',
] as const;
const SIZES = ['sm', 'md', 'lg'] as const;

const meta: Meta = {
  title: 'Components/Button',
  component: 'gs-button',
  tags: ['version:v1'],
  argTypes: {
    variant: { control: 'select', options: VARIANTS },
    size: { control: 'select', options: SIZES },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
    href: { control: 'text' },
  },
  args: {
    variant: 'primary',
    size: 'md',
    disabled: false,
    loading: false,
    fullWidth: false,
  },
};
export default meta;

type Story = StoryObj;

export const Playground: Story = {
  args: {
    href: 'This is the end\n',
  },

  render: (args) => html`
    <gs-button
      variant=${args.variant}
      size=${args.size}
      ?disabled=${args.disabled}
      ?loading=${args.loading}
      ?fullWidth=${args.fullWidth}
      href=${args.href || undefined}
    >
      Save changes
    </gs-button>
  `,
};

export const Variants: Story = {
  render: () => html`
    <div style="display:flex; gap:0.75rem; flex-wrap:wrap; align-items:center;">
      ${VARIANTS.map((variant) => html`<gs-button variant=${variant}>${variant}</gs-button>`)}
    </div>
  `,
};

export const Sizes: Story = {
  render: () => html`
    <div style="display:flex; gap:0.75rem; align-items:center;">
      ${SIZES.map((size) => html`<gs-button size=${size}>${size}</gs-button>`)}
    </div>
  `,
};

export const States: Story = {
  render: () => html`
    <div style="display:flex; gap:0.75rem; align-items:center;">
      <gs-button>Default</gs-button>
      <gs-button disabled>Disabled</gs-button>
      <gs-button loading>Loading</gs-button>
    </div>
  `,
};

export const WithIcons: Story = {
  render: () => html`
    <div style="display:flex; gap:0.75rem; align-items:center;">
      <gs-button>
        <svg
          slot="icon-left"
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="currentColor"
        >
          <path
            d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z"
          />
        </svg>
        Icon left
      </gs-button>
      <gs-button>
        Icon right
        <svg
          slot="icon-right"
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      </gs-button>
    </div>
  `,
};

export const AsLink: Story = {
  render: () => html`<gs-button href="https://example.com" target="_blank">Open link</gs-button>`,
};

export const FullWidth: Story = {
  render: () => html`
    <div style="width: 400px; border: 1px dashed var(--gs-color-border-default); padding: 1rem;">
      <gs-button fullWidth>Full width</gs-button>
    </div>
  `,
};
