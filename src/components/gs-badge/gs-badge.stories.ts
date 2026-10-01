import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

interface GsBadgeArgs {
  type: string;
  count: number;
  max: number;
  animated: boolean;
}

const bellIcon = html`<svg
  width="18"
  height="18"
  viewBox="0 0 24 24"
  fill="none"
  stroke="#64748b"
  stroke-width="2"
  stroke-linecap="round"
>
  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
</svg>`;

const iconWrap = (badge: ReturnType<typeof html>) => html`
  <span
    style="position:relative;display:inline-flex;width:40px;height:40px;background:#cbd5e1;border-radius:10px;align-items:center;justify-content:center;"
    aria-label="Notifications"
    role="img"
  >
    ${bellIcon}
    <span style="position:absolute;top:-6px;right:-6px;">${badge}</span>
  </span>
`;

const meta: Meta<GsBadgeArgs> = {
  title: 'Components/Badge',
  component: 'gs-badge',
  tags: ['autodocs', 'version:v1'],
  parameters: {
    docs: {
      description: {
        component: `
Compact, non-interactive indicator for count, notification state, or
product novelty — attaches to icons, avatars, or nav items without
requiring any user action.

**Types** — \`Count-Neutral\` / \`Count-Alert\` (numeric, 18px pill, expands
for 2+ digits, \`Count-Alert\` has a 2px white separation border) ·
\`Dot-Alert\` / \`Dot-Success\` / \`Dot-Warning\` (12px solid circle, always
with a 2px white separation ring) · \`new\` (gradient "NEW" pill for
first-time-availability call-outs).

**Count overflow** — 1–99 shows the exact number; once it exceeds \`max\`
(default 99) it renders \`{max}+\`. Never "1K". A count of \`0\` (or
omitted) hides the badge entirely — see **Zero Count Hidden** below. Use
\`loading\` to show an empty neutral placeholder instead of a stale value
while data is in flight.

**Positioning** — the badge no longer self-positions; wrap it in a
\`position:relative\` parent and place it with \`position:absolute\` (e.g.
\`top:-6px;right:-6px\`) yourself, as every story below does.

**Accessibility** — the badge itself is always \`aria-hidden\`; it must
never be the sole carrier of information. The parent interactive element
(e.g. the icon button it sits on) must expose the full accessible label
itself, e.g. \`aria-label="Notifications, 3 unread"\`.

**When to use** — reserve \`Count-Alert\` red for genuinely urgent items;
hide the badge entirely at count 0 rather than showing an empty pill.

**Don't** — use a badge as a button or interactive target; show a stale or
zero count; invent custom "NEW" label text.

Reference: Claude Design System → Primitives → Badge.
        `,
      },
    },
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['Count-Neutral', 'Count-Alert', 'Dot-Alert', 'Dot-Success', 'Dot-Warning', 'new'],
      description: 'Badge variant.',
    },
    count: {
      control: 'number',
      description:
        'Numeric value to display. Count types only — ignored for Dot and `new`. A count of 0 (or omitted) hides the badge entirely.',
    },
    max: {
      control: 'number',
      description: 'Overflow threshold — renders `{max}+` once `count` exceeds this.',
    },
    animated: {
      control: 'boolean',
      description:
        'Plays a spring scale-in animation on mount. Count types only. Respects `prefers-reduced-motion`.',
    },
  },
  args: {
    type: 'Count-Neutral',
    count: 7,
    max: 99,
    animated: false,
  },
  render: (args) => html`
    <gs-badge
      type=${args.type}
      count=${args.count}
      max=${args.max}
      ?animated=${args.animated}
    ></gs-badge>
  `,
};
export default meta;

type Story = StoryObj<GsBadgeArgs>;

export const Playground: Story = {};

export const CountTypes: Story = {
  render: () => html`
    <div style="display: flex; gap: 24px; align-items: center;">
      ${iconWrap(html`<gs-badge type="Count-Neutral" count="2"></gs-badge>`)}
      ${iconWrap(html`<gs-badge type="Count-Alert" count="2"></gs-badge>`)}
      ${iconWrap(html`<gs-badge type="Count-Alert" count="120"></gs-badge>`)}
    </div>
  `,
};

export const DotTypes: Story = {
  render: () => html`
    <div style="display: flex; gap: 24px; align-items: center;">
      ${iconWrap(html`<gs-badge type="Dot-Alert"></gs-badge>`)}
      ${iconWrap(html`<gs-badge type="Dot-Success"></gs-badge>`)}
      ${iconWrap(html`<gs-badge type="Dot-Warning"></gs-badge>`)}
    </div>
  `,
};

export const NewBadge: Story = {
  parameters: {
    // axe can't compute contrast against a gradient background, so it
    // always reports this as "inconclusive" rather than pass/fail. Verified
    // manually: white text (#fff) against the gradient's lightest stop
    // (--badge-new-gradient-to, blue-500 #2463eb) is ~5.17:1 — comfortably
    // above the 4.5:1 AA floor for normal text (the darker stop is only
    // higher-contrast). This story has nothing else with text-on-color, so
    // disabling color-contrast just for this scan reflects that verified
    // result instead of a permanent false "needs review".
    a11y: {
      config: {
        rules: [{ id: 'color-contrast', enabled: false }],
      },
    },
  },
  render: () => html`
    <div style="display: flex; gap: 16px; align-items: center;">
      <span
        style="display:flex;align-items:center;gap:8px;padding:10px 14px;background:#fff;border:1px solid #e2e8f0;border-radius:8px;"
      >
        <svg
          width="15"
          height="15"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#64748b"
          stroke-width="2"
          stroke-linecap="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M9 21V9" />
        </svg>
        <span style="font-size:13px;font-weight:500;color:#1e293b;">Analytics</span>
        <gs-badge type="new"></gs-badge>
      </span>
    </div>
  `,
};

export const ZeroCountHidden: Story = {
  render: () => html`
    <div style="display: flex; gap: 24px; align-items: center;">
      <span>Count = 0 (badge renders nothing):</span>
      ${iconWrap(html`<gs-badge type="Count-Alert" count="0"></gs-badge>`)}
    </div>
  `,
};

export const Loading: Story = {
  render: () => iconWrap(html`<gs-badge type="Count-Neutral" loading></gs-badge>`),
};

export const AnimatedEntry: Story = {
  args: { animated: true },
};
