import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

interface GsSlideoutArgs {
  open: boolean;
  heading: string;
  side: string;
  width: number;
  closable: boolean;
  maskClosable: boolean;
}

const meta: Meta<GsSlideoutArgs> = {
  title: 'Components/Slideout',
  component: 'gs-slideout',
  tags: ['autodocs', 'version:v1'],
  parameters: {
    docs: {
      description: {
        component: `
Side panel (drawer) that slides in from a screen edge for contextual detail
or forms — keeps the user oriented in the page behind it, unlike the
fully-centred, more attention-grabbing **Modal**.

This implements the design spec's **Overlay** variant (dark backdrop,
fixed-position, closes on backdrop click) — the spec also documents
**Push** (shifts the page's main content over) and **Inline** (embedded, no
backdrop) variants, plus responsive breakpoint overrides and swipe-to-dismiss
on mobile, none of which are implemented here yet.

**Anatomy** — an optional header (heading + × close button), a scrollable
body (default slot), and an optional footer (\`slot="footer"\`, hidden
entirely when nothing is slotted).

**Sizing** — \`width\` in px (default 480), capped at
\`calc(100vw - 32px)\` so it never overflows a narrow viewport. \`side\`
picks which edge it slides from (\`right\` default, or \`left\`).

**Dismissal** — every path (× button, Escape, backdrop click) fires
\`gsClose\`; the consumer owns \`open\` and sets it false in response.
\`closable=false\` also disables Escape; \`maskClosable=false\` disables the
backdrop-click path specifically.

**Focus & scroll** — focus moves to the first focusable element on open and
is trapped inside; on close, focus returns to whatever was focused before
opening. Body scroll is locked while open. Unlike Modal, the panel stays
mounted in the DOM while closed (just translated off-screen and made
\`visibility: hidden\` once its slide-out transition finishes) so the
closing animation can actually play — it's excluded from the tab order and
hit-testing while hidden.

**Accessibility** — \`role="dialog"\`, \`aria-modal="true"\`, \`aria-labelledby\`
bound to the heading when present. A visually-hidden \`aria-live="polite"\`
region announces "Panel opened: {heading}" on open, since some screen
readers don't automatically announce a slide-in \`role="dialog"\` the way
they would a dialog opened via full navigation. Respects
\`prefers-reduced-motion\` (falls back to a 150ms opacity fade instead of
the slide transform).

Reference: Claude Design System → Panels → Slideout (Drawer).
        `,
      },
    },
  },
  argTypes: {
    open: { control: 'boolean', description: 'Controls visibility.' },
    heading: { control: 'text', description: 'Header heading text.' },
    side: {
      control: 'select',
      options: ['left', 'right'],
      description: 'Which screen edge the panel slides from.',
    },
    width: { control: 'number', description: 'Panel width in px.' },
    closable: {
      control: 'boolean',
      description: 'Shows the × button; also gates Escape-to-close.',
    },
    maskClosable: {
      control: 'boolean',
      description: 'Clicking the backdrop closes the panel.',
    },
  },
  args: {
    open: true,
    heading: 'Vessel Details',
    side: 'right',
    width: 480,
    closable: true,
    maskClosable: true,
  },
};
export default meta;

type Story = StoryObj<GsSlideoutArgs>;

export const Playground: Story = {
  render: (args) => html`
    <gs-slideout
      ?open=${args.open}
      heading=${args.heading}
      side=${args.side}
      width=${args.width}
      ?closable=${args.closable}
      ?maskClosable=${args.maskClosable}
      @gsClose=${() => console.log('gsClose')}
    >
      <p>
        Panel content goes here — forms, detail views, or anything else that benefits from staying
        anchored to a screen edge.
      </p>
      <gs-button slot="footer" variant="secondary">Cancel</gs-button>
      <gs-button slot="footer" variant="primary">Save</gs-button>
    </gs-slideout>
  `,
};

export const LeftSide: Story = {
  render: () => html`
    <gs-slideout open heading="Filters" side="left" width="360">
      <p>Slides in from the left edge instead.</p>
    </gs-slideout>
  `,
};

export const WithoutFooter: Story = {
  render: () => html`
    <gs-slideout open heading="Voyage Summary">
      <p>
        Panels with nothing slotted into <code>footer</code> render without a footer bar at all.
      </p>
    </gs-slideout>
  `,
};

export const NotDismissible: Story = {
  render: () => html`
    <gs-slideout open heading="Unsaved Changes" ?closable=${false} ?maskClosable=${false}>
      <p>
        <code>closable</code> and <code>maskClosable</code> are both false — Escape, the backdrop,
        and the × button are all disabled. Use only when unsaved changes require an explicit choice.
      </p>
      <gs-button slot="footer" variant="secondary">Discard</gs-button>
      <gs-button slot="footer" variant="primary">Save</gs-button>
    </gs-slideout>
  `,
};
