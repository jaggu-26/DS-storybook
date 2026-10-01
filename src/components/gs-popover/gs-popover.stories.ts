import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

interface GsPopoverArgs {
  placement: string;
  trigger: string;
  minWidth: number;
  panelRole: string;
}

const chevronIcon = html`<svg
  width="14"
  height="14"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <polyline points="6 9 12 15 18 9" />
</svg>`;

const editIcon = html`<svg
  slot="icon"
  width="16"
  height="16"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
</svg>`;

const cloneIcon = html`<svg
  slot="icon"
  width="16"
  height="16"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <rect x="9" y="9" width="13" height="13" rx="2" />
  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
</svg>`;

const deleteIcon = html`<svg
  slot="icon"
  width="16"
  height="16"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <polyline points="3 6 5 6 21 6" />
  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
</svg>`;

const meta: Meta<GsPopoverArgs> = {
  title: 'Components/Popover/Popover',
  component: 'gs-popover',
  tags: ['autodocs', 'version:v1'],
  parameters: {
    docs: {
      description: {
        component: `
Floating content panel anchored to a trigger — wraps any trigger element
(default slot) and shows a composable panel (\`slot="content"\`) on click or
hover. Pair panel content with **PopoverItem**, **PopoverDivider**, and
**PopoverToggleRow**.

Unlike Modal/Slideout, a popover manages its own open/close state
internally by listening to its own slotted trigger — there's no external
\`open\` prop to wire up for the common case, though \`open\` is exposed
(mutable) for programmatic control, e.g. closing from a menu item's own
click handler.

**Placement** — \`bottom\` (default) · \`bottom-center\` · \`bottom-right\` ·
\`top\` · \`top-center\` · \`top-right\` · \`left\` · \`right\`.

**Trigger** — \`click\` (default; dismisses on outside click, Escape, or
clicking the trigger again) or \`hover\` (80ms close debounce so moving from
the trigger onto the panel doesn't dismiss it — keep hover-triggered
content **read-only**; interactive items are unreachable on touch devices
and fail WCAG 2.1 §1.4.13).

**Sizing** — \`minWidth\` (default 200, matching Figma) — never go lower;
shorter panels look cramped and break at higher zoom levels.

**Accessibility** — the component sets \`aria-haspopup\`/\`aria-expanded\` on
the slotted trigger element automatically, kept in sync with open state.
The panel gets \`role="dialog"\` (rich content, default) or \`role="menu"\`
(\`panelRole="menu"\`, action lists). Escape closes and returns focus to the
trigger. Unlike Modal/Slideout (\`aria-modal="true"\`), a popover is
non-modal (\`aria-modal="false"\`) and does **not** trap Tab — per the spec's
own keyboard table, Tab "moves focus through interactive items; exits panel
on last item" — so tabbing past the panel's last focusable item closes it
naturally instead of cycling back.

**When to use** — secondary/overflow actions on a row or card, status or
assignment pickers, quick toggles tied to a record, contextual info on
hover, lightweight confirmations (Cancel + Confirm).

**When not to use** — complex forms or multi-step flows (use Modal or
Slideout instead — popovers have no scroll containment guarantee); brief
single-line hints (use Tooltip); primary/persistent navigation; error or
success feedback (use Toast — popovers require a trigger, feedback should
be unprompted).

**Best practices** — only one popover open at a time; limit items to 7±2,
grouping with dividers beyond that; always provide a dismiss path (click
outside, Escape, or an explicit Cancel button); default to a left-aligned
placement (\`bottom\`) since that matches LTR reading direction.

**Anti-patterns** — nesting a popover inside a popover item (flatten the
hierarchy, or open a Modal for deeper options); interactive content under
\`trigger="hover"\`; a panel narrower than 200px.

Reference: Claude Design System → Panels → Popover.
        `,
      },
    },
  },
  argTypes: {
    placement: {
      control: 'select',
      options: [
        'bottom',
        'bottom-center',
        'bottom-right',
        'top',
        'top-center',
        'top-right',
        'left',
        'right',
      ],
    },
    trigger: { control: 'select', options: ['click', 'hover'] },
    minWidth: { control: 'number' },
    panelRole: { control: 'select', options: ['dialog', 'menu'] },
  },
  args: {
    placement: 'bottom',
    trigger: 'click',
    minWidth: 200,
    panelRole: 'menu',
  },
};
export default meta;

type Story = StoryObj<GsPopoverArgs>;

export const Playground: Story = {
  render: (args) => html`
    <gs-popover
      placement=${args.placement}
      trigger=${args.trigger}
      min-width=${args.minWidth}
      panel-role=${args.panelRole}
    >
      <gs-button variant="secondary" size="sm"> Actions ${chevronIcon} </gs-button>
      <div slot="content">
        <gs-popover-item>${editIcon} Edit Details</gs-popover-item>
        <gs-popover-item>${cloneIcon} Clone Claim</gs-popover-item>
        <gs-popover-divider></gs-popover-divider>
        <gs-popover-item danger>${deleteIcon} Delete</gs-popover-item>
      </div>
    </gs-popover>
  `,
};

export const RowOverflowMenu: Story = {
  name: 'Pattern: Row overflow menu',
  render: () => html`
    <div
      style="display:flex;align-items:center;justify-content:space-between;width:360px;padding:12px 16px;border:1px solid #e2e8f0;border-radius:8px;"
    >
      <span style="font-size:14px;color:#0e1a33;">MV Pacific Star — Port Call #4821</span>
      <gs-popover placement="bottom-right" panel-role="menu">
        <gs-button variant="neutral" size="sm">⋯</gs-button>
        <div slot="content">
          <gs-popover-item>${editIcon} Edit Details</gs-popover-item>
          <gs-popover-item>${cloneIcon} Clone Claim</gs-popover-item>
          <gs-popover-divider></gs-popover-divider>
          <gs-popover-item danger>${deleteIcon} Delete</gs-popover-item>
        </div>
      </gs-popover>
    </div>
  `,
};

export const ToggleRow: Story = {
  name: 'Pattern: Toggle row',
  render: () => html`
    <gs-popover placement="bottom">
      <gs-button variant="secondary" size="sm">Settings</gs-button>
      <div slot="content">
        <gs-popover-item>View history</gs-popover-item>
        <gs-popover-divider></gs-popover-divider>
        <gs-popover-toggle-row label="Active Counterparty">
          <input type="checkbox" checked />
        </gs-popover-toggle-row>
      </div>
    </gs-popover>
  `,
};

export const HoverInfoCard: Story = {
  name: 'Pattern: Info hover card',
  render: () => html`
    <gs-popover trigger="hover" panel-role="dialog" placement="right">
      <gs-button variant="link" size="sm">ⓘ Vessel summary</gs-button>
      <div slot="content" style="padding:8px 12px;font-size:13px;color:#475569;max-width:220px;">
        <strong style="display:block;color:#0e1a33;margin-bottom:4px;">MV Pacific Star</strong>
        IMO 9412345 · Bulk Carrier · Flag: Panama · DWT 82,000t
      </div>
    </gs-popover>
  `,
};

export const Placements: Story = {
  render: () => html`
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:64px;padding:48px;">
      ${(
        [
          'top',
          'top-center',
          'top-right',
          'left',
          'bottom',
          'right',
          'bottom',
          'bottom-center',
          'bottom-right',
        ] as const
      ).map(
        (placement) => html`
          <gs-popover placement=${placement} open>
            <gs-button variant="secondary" size="sm">${placement}</gs-button>
            <div slot="content" style="padding:8px 12px;font-size:12px;white-space:nowrap;">
              ${placement}
            </div>
          </gs-popover>
        `,
      )}
    </div>
  `,
};
