import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import type { GSSideNavFooterAction, GSSideNavItem } from './gs-side-nav';

const ICON_DASHBOARD = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>`;
const ICON_PORT_CALLS = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`;
const ICON_ACCOUNTS = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`;
const ICON_REPORTS = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`;
const ICON_ESTIMATOR = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/></svg>`;
const ICON_COMPLIANCE = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;
const ICON_BELL = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`;
const ICON_APPS = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="5" cy="5" r="1.5"/><circle cx="12" cy="5" r="1.5"/><circle cx="19" cy="5" r="1.5"/><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/><circle cx="5" cy="19" r="1.5"/><circle cx="12" cy="19" r="1.5"/><circle cx="19" cy="19" r="1.5"/></svg>`;

const ITEMS: GSSideNavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: ICON_DASHBOARD, active: true },
  { id: 'port-calls', label: 'Port Calls', icon: ICON_PORT_CALLS },
  {
    id: 'accounts',
    label: 'Accounts',
    icon: ICON_ACCOUNTS,
    children: [
      { id: 'accounts-1', label: 'Option 01', active: true },
      { id: 'accounts-2', label: 'Option 02' },
      { id: 'accounts-3', label: 'Option 03' },
    ],
  },
  { id: 'reports', label: 'Reports', icon: ICON_REPORTS },
  {
    id: 'estimator',
    label: 'Portcall Estimator',
    icon: ICON_ESTIMATOR,
    children: [
      { id: 'fleet', label: 'My Fleet' },
      { id: 'schedules', label: 'Schedules' },
    ],
  },
  { id: 'compliance', label: 'Compliance', icon: ICON_COMPLIANCE, disabled: true },
];

const FOOTER_ACTIONS: GSSideNavFooterAction[] = [
  { id: 'notifications', title: 'Notifications', icon: ICON_BELL, badge: 2 },
  { id: 'apps', title: 'Apps', icon: ICON_APPS },
];

const meta: Meta = {
  title: 'Components/Side Navigation',
  component: 'gs-side-nav',
  tags: ['autodocs', 'version:v1'],
  parameters: {
    docs: {
      description: {
        component: `
A single sidebar element that expands its width from **56px → 260px** — ported
from the GeoServes design system's "Side Navigation" spec (Figma 8922-5625).

**Two states, one element** — the collapsed icon rail is always visible;
clicking the hamburger expands it in place (labels fade in, a backdrop
appears over the page). Clicking the close button or the backdrop collapses
it again; so does pressing Escape while expanded. The component is
GPU-promoted (\`will-change: width\`, \`transform: translateZ(0)\`) to keep the
width transition smooth.

**Layout** — the component itself is \`position: absolute\` and renders its own
backdrop, matching the source spec. Give its container \`position: relative\`
and reserve 56px of layout space next to it (a flex spacer, as in this
story's source) for page content to sit beside the collapsed rail.

**Data shape** — \`items: GSSideNavItem[]\`, each \`{ id, label, icon?, active?,
disabled?, children? }\`. \`icon\` is trusted SVG markup inserted as innerHTML
(same convention as gs-table's column \`render\`). One level of \`children\`
renders as a collapsible accordion group — a group auto-opens on load if one
of its children is \`active\`. Footer icon buttons come from
\`footerActions: GSSideNavFooterAction[]\` (\`{ id, title, icon, badge? }\`); the
avatar circle appears only when \`avatarLabel\` is set.

**Events** — \`gsExpandedChange\` (hamburger/close/backdrop/Escape),
\`gsItemSelect\` (clicking a leaf item — group headers only toggle their
accordion), \`gsFooterAction\`, \`gsAvatarClick\`.

**Accessibility** — leaf items reflect selection via \`aria-current="page"\`;
group headers use \`aria-expanded\`; disabled items get \`aria-disabled\` and are
excluded from interaction; Escape collapses the panel and the backdrop gives
a second, pointer-friendly dismiss path.

Reference: GeoServes design system → Navigations → Side Navigation.
        `,
      },
    },
  },
};
export default meta;

type Story = StoryObj;

const frame = (body: ReturnType<typeof html>) => html`
  <div
    style="position:relative;height:480px;border:1px solid var(--gs-color-border-default,#e2e8f0);border-radius:10px;overflow:hidden;display:flex;background:var(--gs-prim-grey-50,#f1f5f9);"
  >
    <!-- 56px spacer: holds layout, the sidebar overlays it (position:absolute) -->
    <div style="width:56px;flex-shrink:0;"></div>
    ${body}
    <div
      style="flex:1;padding:20px;display:flex;flex-direction:column;gap:14px;min-width:0;position:relative;z-index:1;"
    >
      <div
        style="height:9px;width:140px;background:var(--gs-prim-grey-200,#cbd5e1);border-radius:3px;"
      ></div>
      <div
        style="background:#fff;border:1px solid var(--gs-prim-grey-100,#e2e8f0);border-radius:8px;flex:1;"
      ></div>
      <p
        style="font-size:11px;color:var(--gs-color-text-secondary,#64748b);margin:0;text-align:center;"
      >
        Click ☰ to expand · backdrop, × or Escape to collapse
      </p>
    </div>
  </div>
`;

export const Playground: Story = {
  render: () =>
    frame(html`
      <gs-side-nav
        .items=${ITEMS}
        .footerActions=${FOOTER_ACTIONS}
        avatarLabel="J"
        logoSrc="https://storybook.js.org/images/placeholders/50x50.png"
        logoAlt="GeoServes"
      ></gs-side-nav>
    `),
};

export const Expanded: Story = {
  render: () =>
    frame(html`
      <gs-side-nav
        expanded
        .items=${ITEMS}
        .footerActions=${FOOTER_ACTIONS}
        avatarLabel="J"
        logoSrc="https://storybook.js.org/images/placeholders/50x50.png"
        logoAlt="GeoServes"
      ></gs-side-nav>
    `),
};

export const Minimal: Story = {
  render: () =>
    frame(html`
      <gs-side-nav
        .items=${[
          { id: 'dashboard', label: 'Dashboard', icon: ICON_DASHBOARD, active: true },
          { id: 'reports', label: 'Reports', icon: ICON_REPORTS },
        ]}
      ></gs-side-nav>
    `),
};
