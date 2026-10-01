import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import type { GSTabItem } from './gs-tabs';

interface GsTabsArgs {
  variant: string;
  activation: string;
}

const SETTINGS_TABS: GSTabItem[] = [
  { id: 'profile', label: 'Profile' },
  { id: 'security', label: 'Security' },
  { id: 'notifications', label: 'Notifications', count: 3 },
  { id: 'billing', label: 'Billing', disabled: true },
];

const meta: Meta<GsTabsArgs> = {
  title: 'Components/Tabs',
  component: 'gs-tabs',
  tags: ['autodocs', 'version:v1'],
  parameters: {
    docs: {
      description: {
        component: `
Parallel content sections, one visible at a time — implements the ARIA
Tabs pattern exactly (\`role="tablist"\`/\`"tab"\`/\`"tabpanel"\`, roving
tabindex, arrow-key navigation).

**Data shape** — pass \`tabs\` as a JS property (an array of
\`{ id, label, count?, disabled? }\`), not an HTML attribute — Stencil props
can't serialize arrays through markup. Panel content goes in a
\`slot="panel-{id}"\` child per tab, since (unlike the source spec's React
\`tabs[].content\` field) Stencil props can't carry renderable JSX.

**Variants** — \`line\` (default, underlined strip, active tab gets a 2px
brand-colour underline) · \`pill\` (segmented track, active tab gets a
filled white pill with a subtle shadow).

**Activation** — \`automatic\` (default) — arrow-key focus immediately
activates the tab, matching most desktop tab UIs. \`manual\` — arrow keys
only move focus; Enter/Space activates — better when activating is
expensive (e.g. triggers a network request).

**Keyboard** — ←/→ moves focus between tabs (wrapping, skipping disabled
tabs); Home/End jump to the first/last enabled tab; Enter/Space activates
under \`manual\` activation; Tab moves focus into the active panel (roving
tabindex keeps only the active/focused tab in the page's Tab sequence).

**Accessibility** — full ARIA Tabs pattern: \`aria-selected\`,
\`aria-controls\` (tab → panel), \`aria-labelledby\` (panel → tab),
\`tabindex\` 0/-1 roving. Disabled tabs are skipped by keyboard navigation
and excluded from the roving tab order automatically.

**When to use** — parallel, peer-level content sections (not sequential
steps) where only one needs to be visible at a time: settings pages,
detail-view sections (Overview/History/Files), content-heavy dashboards.

**When not to use** — sequential processes (use a Stepper); 2–3 view-mode
options (use Segmented Button — compact, instant-apply); 5+ tabs with long
labels (use Side Navigation or a Dropdown instead — the strip becomes
unwieldy).

**Do** — short, scannable 1–2 word labels; default-activate the primary
tab; keep panel count consistent (use \`disabled\`, not removal, for
temporarily unavailable sections); lazy-load heavy panel content.

**Don't** — cram 5+ tabs with long labels into one strip.

Reference: Claude Design System → Navigation → Tabs.
        `,
      },
    },
  },
  argTypes: {
    variant: { control: 'select', options: ['line', 'pill'] },
    activation: { control: 'select', options: ['automatic', 'manual'] },
  },
  args: {
    variant: 'line',
    activation: 'automatic',
  },
};
export default meta;

type Story = StoryObj<GsTabsArgs>;

export const Playground: Story = {
  render: (args) => html`
    <gs-tabs
      .tabs=${SETTINGS_TABS}
      variant=${args.variant}
      activation=${args.activation}
      @gsTabChange=${(e: CustomEvent) => console.log('gsTabChange', e.detail)}
    >
      <p slot="panel-profile">Profile settings — name, avatar, timezone.</p>
      <p slot="panel-security">Security settings — password, 2FA, sessions.</p>
      <p slot="panel-notifications">Notification preferences — email, in-app, digest frequency.</p>
      <p slot="panel-billing">Billing is unavailable on this plan.</p>
    </gs-tabs>
  `,
};

export const PillVariant: Story = {
  render: () => html`
    <gs-tabs
      .tabs=${
        [
          { id: 'map', label: 'Map' },
          { id: 'list', label: 'List' },
          { id: 'chart', label: 'Chart' },
        ] as GSTabItem[]
      }
      variant="pill"
    >
      <p slot="panel-map">Map view of the fleet.</p>
      <p slot="panel-list">List view of the fleet.</p>
      <p slot="panel-chart">Chart view of fleet utilisation.</p>
    </gs-tabs>
  `,
};

export const WithCounts: Story = {
  render: () => html`
    <gs-tabs
      .tabs=${
        [
          { id: 'open', label: 'Open', count: 12 },
          { id: 'in-progress', label: 'In Progress', count: 4 },
          { id: 'closed', label: 'Closed' },
        ] as GSTabItem[]
      }
    >
      <p slot="panel-open">12 open port calls.</p>
      <p slot="panel-in-progress">4 port calls in progress.</p>
      <p slot="panel-closed">Closed port calls — no count shown when 0/omitted.</p>
    </gs-tabs>
  `,
};

export const WithDisabled: Story = {
  render: () => html`
    <gs-tabs .tabs=${SETTINGS_TABS}>
      <p slot="panel-profile">Profile settings.</p>
      <p slot="panel-security">Security settings.</p>
      <p slot="panel-notifications">Notification preferences.</p>
      <p slot="panel-billing">Billing is unavailable on this plan.</p>
    </gs-tabs>
  `,
};

export const ManualActivation: Story = {
  render: () => html`
    <gs-tabs
      .tabs=${
        [
          { id: 'overview', label: 'Overview' },
          { id: 'history', label: 'History' },
          { id: 'files', label: 'Files' },
        ] as GSTabItem[]
      }
      activation="manual"
    >
      <p slot="panel-overview">Arrow keys move focus only — press Enter/Space to activate.</p>
      <p slot="panel-history">History panel.</p>
      <p slot="panel-files">Files panel.</p>
    </gs-tabs>
  `,
};
