import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

interface GsConfirmModalArgs {
  open: boolean;
  variant: string;
  heading: string;
  message: string;
}

const successIllustration = html`<svg
  slot="illustration"
  viewBox="0 0 24 24"
  fill="none"
  stroke="#22c55e"
  stroke-width="1.5"
>
  <circle cx="12" cy="12" r="10" fill="#dcfce7" stroke="none" />
  <polyline
    points="7 12.5 10.5 16 17 8.5"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
  />
</svg>`;

const meta: Meta<GsConfirmModalArgs> = {
  title: 'Components/Modal/ConfirmModal',
  component: 'gs-confirm-modal',
  tags: ['autodocs', 'version:v1'],
  parameters: {
    docs: {
      description: {
        component: `
Single-decision confirmation dialog — a centred illustration, title, and
description, with horizontal, equal-width footer buttons. For anything else
(forms, settings, multi-step tasks) use **Modal** instead.

**Variants** — \`success\` (OK only, no cancel) · \`delete\` (Cancel + red
Delete) · \`discard\` (Cancel + blue Discard) · \`yes-no\` (explicit "No, I
will select myself" + "Yes") · \`cancellation\` (adds a required Remarks
textarea, Close + red "Yes, Cancel"). Each variant sets sensible default
button labels and colours — override either with \`confirmLabel\`/\`cancelLabel\`.

**Anatomy** — × close (top-right, no title bar) → optional \`slot="illustration"\`
(150×150px) → centred heading + description → optional remarks textarea
(\`cancellation\` only) → equal-width horizontal footer buttons.

**maskClosable defaults to false** here (unlike Modal, which defaults to
true) — confirmations, especially destructive ones, should require an
explicit button choice rather than an accidental backdrop click.

**Events** — \`gsClose\` fires from × / Cancel / backdrop (when
\`maskClosable\`); \`gsConfirm\` fires \`{ remarks }\` from the primary button
(remarks is always \`""\` outside the \`cancellation\` variant).

**When to use each type** — Destructive: before delete/discard, must state
the consequence and require explicit confirmation. Success: acknowledge a
completed async action when inline feedback isn't enough. Neutral
(yes-no/discard): significant but non-destructive state changes.

**Do** — use action-specific labels ("Delete Record", not "OK"); always show
this before a destructive action executes; trap focus and return it to the
trigger on close.

**Don't** — use vague labels like "Yes"/"No"/"OK"; nest a confirm modal
inside another modal; auto-trigger on page load.

Reference: Claude Design System → Panels → Modal ("Confirmation modal").
        `,
      },
    },
  },
  argTypes: {
    open: { control: 'boolean' },
    variant: {
      control: 'select',
      options: ['success', 'delete', 'discard', 'yes-no', 'cancellation'],
    },
    heading: { control: 'text' },
    message: { control: 'text' },
  },
  args: {
    open: true,
    variant: 'delete',
    heading: 'Delete Port Call',
    message: 'This action cannot be undone. All associated records will be permanently removed.',
  },
};
export default meta;

type Story = StoryObj<GsConfirmModalArgs>;

export const Playground: Story = {
  render: (args) => html`
    <gs-confirm-modal
      ?open=${args.open}
      variant=${args.variant}
      heading=${args.heading}
      message=${args.message}
      @gsClose=${() => console.log('gsClose')}
      @gsConfirm=${(e: CustomEvent) => console.log('gsConfirm', e.detail)}
    ></gs-confirm-modal>
  `,
};

export const Success: Story = {
  render: () => html`
    <gs-confirm-modal open variant="success" heading="Route Approved" message="Email has been sent">
      ${successIllustration}
    </gs-confirm-modal>
  `,
};

export const Cancellation: Story = {
  render: () => html`
    <gs-confirm-modal
      open
      variant="cancellation"
      heading="Cancel Portcall?"
      message="Please provide a reason for cancelling this port call."
    ></gs-confirm-modal>
  `,
};

export const YesNo: Story = {
  render: () => html`
    <gs-confirm-modal
      open
      variant="yes-no"
      heading="Select Berth Automatically?"
      message="We can suggest the best available berth based on vessel draft and ETA."
    ></gs-confirm-modal>
  `,
};

export const OverrideLabels: Story = {
  render: () => html`
    <gs-confirm-modal
      open
      variant="delete"
      heading="Remove Attachment"
      message="The file will be removed from this record."
      confirmLabel="Remove file"
      cancelLabel="Keep file"
    ></gs-confirm-modal>
  `,
};
