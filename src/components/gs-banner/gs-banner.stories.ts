import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

interface GsBannerArgs {
  heading: string;
  description: string;
  primaryActionLabel: string;
  secondaryActionLabel: string;
  closable: boolean;
}

const fileIcon = html`<svg
  slot="icon"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect x="3" y="3" width="18" height="18" rx="2" />
  <path d="M3 9h18M9 21V9" />
</svg>`;

const meta: Meta<GsBannerArgs> = {
  title: 'Components/Banners/Banner',
  component: 'gs-banner',
  tags: ['autodocs', 'version:v1'],
  parameters: {
    docs: {
      description: {
        component: `
Standalone announcement card — icon, heading, description, and up to two
actions. For an inline, contextual message tied to surrounding content
(a form section, a panel, a table row) use **Alert** instead.

**Anatomy** — an optional 42×42px circular \`icon\` slot (blue/10 fill), a
body (18px SemiBold heading + 14px Regular description), an optional
secondary (outlined) + primary (filled) button pair, and a close button.

Unlike Alert, \`closable\` defaults to **true** here — general announcements
are expected to be dismissible by default.

**Actions** — \`primaryActionLabel\`/\`secondaryActionLabel\` render the
buttons; clicking them fires \`gsPrimaryAction\`/\`gsSecondaryAction\` rather
than auto-dismissing — call the close behaviour yourself if a given action
should also dismiss the banner.

**Dismiss** — same 300ms height/opacity collapse as Alert, firing \`gsClose\` once
complete. Respects \`prefers-reduced-motion\`.

**Accessibility** — the card uses \`role="banner"\` as a landmark for
page-level notices; the icon is \`aria-hidden\`; the close button has
\`aria-label="Dismiss"\`.

**When to use** — page-level notices that need visual weight and up to two
actions. **Don't** — stack more than 2 at once, or use it inside
constrained cards/panels (its 32px vertical padding is meant for full-width,
page-level notices).

Reference: Claude Design System → Primitives → Banners ("General Banner").
        `,
      },
    },
  },
  argTypes: {
    heading: { control: 'text', description: '18px SemiBold headline.' },
    description: {
      control: 'text',
      description: '14px Regular body text.',
    },
    primaryActionLabel: {
      control: 'text',
      description: 'Label for the filled primary button. Omit to hide it.',
    },
    secondaryActionLabel: {
      control: 'text',
      description: 'Label for the outlined secondary button. Omit to hide it.',
    },
    closable: {
      control: 'boolean',
      description: 'Shows the × dismiss button.',
    },
  },
  args: {
    heading: 'Title',
    description: 'Description comes here explaining the announcement.',
    primaryActionLabel: 'Button',
    secondaryActionLabel: 'Archive',
    closable: true,
  },
  render: (args) => html`
    <gs-banner
      heading=${args.heading}
      description=${args.description}
      primary-action-label=${args.primaryActionLabel}
      secondary-action-label=${args.secondaryActionLabel}
      ?closable=${args.closable}
    >
      ${fileIcon}
    </gs-banner>
  `,
};
export default meta;

type Story = StoryObj<GsBannerArgs>;

export const Playground: Story = {};

export const IconTitleDescriptionActions: Story = {};

export const TitleOnly: Story = {
  render: () => html` <gs-banner heading="Scheduled maintenance this weekend"></gs-banner> `,
};

export const SingleAction: Story = {
  render: () => html`
    <gs-banner
      heading="Verify your email"
      description="We sent a confirmation link to your inbox."
      primary-action-label="Resend email"
    >
      ${fileIcon}
    </gs-banner>
  `,
};

export const NotClosable: Story = {
  args: { closable: false },
};

export const Events: Story = {
  render: () => html`
    <gs-banner
      heading="Title"
      description="Listens for primary/secondary/close events — check the console."
      primary-action-label="Button"
      secondary-action-label="Archive"
      @gsPrimaryAction=${() => console.log('gsPrimaryAction')}
      @gsSecondaryAction=${() => console.log('gsSecondaryAction')}
      @gsClose=${() => console.log('gsClose')}
    >
      ${fileIcon}
    </gs-banner>
  `,
};
