import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

interface GsModalArgs {
  open: boolean;
  heading: string;
  size: string;
  closable: boolean;
  maskClosable: boolean;
}

const meta: Meta<GsModalArgs> = {
  title: 'Components/Modal/Modal',
  component: 'gs-modal',
  tags: ['autodocs', 'version:v1'],
  parameters: {
    docs: {
      description: {
        component: `
Focused overlay for confirmations, forms, and detail views that still need
context from the page behind them. For a single-decision confirmation
(delete/discard/success/yes-no/cancellation) with a purpose-built centred
layout, use **ConfirmModal** instead.

**Anatomy** — an optional header (heading + × close button), a scrollable
body (default slot), and an optional footer (\`slot="footer"\`, typically
right-aligned action buttons — hidden entirely when nothing is slotted).

**Sizes** — \`sm\` 400px · \`md\` 560px (default) · \`lg\` 720px · \`xl\` 960px ·
\`full\` fills the viewport minus a 64px safe zone on every edge. Always
centred, both horizontally and vertically.

**Dismissal** — every path (× button, Escape, backdrop click) fires
\`gsClose\`; the consumer owns \`open\` and sets it false in response, rather
than the component closing itself. \`closable=false\` also disables Escape;
\`maskClosable=false\` disables the backdrop-click path specifically (keep
this true for ordinary forms, set it false for destructive confirmations
so the user must make an explicit choice).

**Focus & scroll** — focus moves to the first focusable element on open and
is trapped inside (Tab/Shift+Tab cycle within the modal, across both its own
close button and any slotted content); on close, focus returns to whatever
was focused before the modal opened. Body scroll is locked while open.

**Accessibility** — \`role="dialog"\`, \`aria-modal="true"\`, \`aria-labelledby\`
bound to the heading when present. Respects \`prefers-reduced-motion\`.

**When to use** — data entry, settings, multi-step tasks that need the page
behind for context; the user should be able to cancel freely.

**Do** — use only when the user must respond before continuing; always give
a clear dismissal path (×, Cancel, overlay click, Escape); use
action-specific button labels ("Delete Record", not "OK"); keep content
focused — move complex workflows to a dedicated page.

**Don't** — open a modal from within a modal; use it for non-critical info
that belongs in a tooltip or inline callout; make it non-dismissible unless
the task is truly mandatory; auto-trigger on page load; stack multiple
primary actions in the footer.

Reference: Claude Design System → Panels → Modal.
        `,
      },
    },
  },
  argTypes: {
    open: { control: 'boolean', description: 'Controls visibility.' },
    heading: { control: 'text', description: 'Header heading text.' },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl', 'full'],
      description: 'Width variant (sm/md/lg/xl/full).',
    },
    closable: {
      control: 'boolean',
      description: 'Shows the × button; also gates Escape-to-close.',
    },
    maskClosable: {
      control: 'boolean',
      description: 'Clicking the backdrop closes the modal.',
    },
  },
  args: {
    open: true,
    heading: 'Add User',
    size: 'md',
    closable: true,
    maskClosable: true,
  },
};
export default meta;

type Story = StoryObj<GsModalArgs>;

export const Playground: Story = {
  render: (args) => html`
    <gs-modal
      ?open=${args.open}
      heading=${args.heading}
      size=${args.size}
      ?closable=${args.closable}
      ?maskClosable=${args.maskClosable}
      @gsClose=${() => console.log('gsClose')}
    >
      <p>Are you sure you want to delete this port call?</p>
      <gs-button slot="footer" variant="secondary">Cancel</gs-button>
      <gs-button slot="footer" variant="danger">Delete</gs-button>
    </gs-modal>
  `,
};

export const Sizes: Story = {
  render: () => html`
    ${(['sm', 'md', 'lg', 'xl'] as const).map(
      (size) => html`
        <div style="margin-bottom:24px;">
          <p style="font:600 12px sans-serif;color:#475569;margin-bottom:8px;">size="${size}"</p>
          <gs-modal open heading="Route details" size=${size}>
            <p>This modal is sized "${size}".</p>
          </gs-modal>
        </div>
      `,
    )}
  `,
};

export const WithoutFooter: Story = {
  render: () => html`
    <gs-modal open heading="Voyage summary">
      <p>
        Modals with nothing slotted into <code>footer</code> render without a footer bar at all.
      </p>
    </gs-modal>
  `,
};

export const NotDismissible: Story = {
  render: () => html`
    <gs-modal open heading="Mandatory step" ?closable=${false} ?maskClosable=${false}>
      <p>
        <code>closable</code> and <code>maskClosable</code> are both false — Escape, the backdrop,
        and the × button (hidden along with the rest of the closable-gated close affordances) are
        all disabled. Use only for a truly mandatory step, and always warn the user.
      </p>
      <gs-button slot="footer" variant="primary">Continue</gs-button>
    </gs-modal>
  `,
};
