import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

interface GsDropdownArgs {
  label: string;
  placeholder: string;
  size: string;
  disabled: boolean;
  required: boolean;
  clearable: boolean;
  error: string;
  helpText: string;
}

const PORTS = [
  { value: 'sg', label: 'Singapore, SGP' },
  { value: 'rt', label: 'Rotterdam, NLD' },
  { value: 'fj', label: 'Fujairah, UAE' },
  { value: 'hk', label: 'Hong Kong, HKG' },
  { value: 'hh', label: 'Houston, USA' },
];

const ASSIGNEES = [
  { value: 'bw', label: 'Bruce Wayne', description: 'bruce@gotham.com' },
  { value: 'ma', label: 'Mubeen Ahmed', description: 'mubeen@geoserve.com' },
  { value: 'js', label: 'John Samuel', description: 'john@geoserve.com' },
];

const GROUPED = [
  { value: 'spot', label: 'Spot', group: 'Contract type' },
  { value: 'term', label: 'Term', group: 'Contract type' },
  { value: 'vlsfo', label: 'VLSFO 0.5%', group: 'Fuel grade' },
  { value: 'hsfo', label: 'HSFO 3.5%', group: 'Fuel grade' },
  { value: 'lsmgo', label: 'LSMGO 0.1%', group: 'Fuel grade' },
];

const meta: Meta<GsDropdownArgs> = {
  title: 'Components/Dropdown',
  component: 'gs-dropdown',
  tags: ['autodocs', 'version:v1'],
  parameters: {
    docs: {
      description: {
        component: `
The Dropdown is built on the same trigger as **TextField** — when opened,
the field transforms into an inline search bar: the trailing chevron swaps
to a magnifier and the input becomes live-filterable. Single- and
multi-select modes cover every use case.

**Trigger states** — default · filled (value selected) · open (search mode)
· error (red ring + message) · disabled · \`sm\` (32px, alongside the
default \`lg\` 40px).

**List items** — 40px tall, optional leading icon (\`slot="icon-{value}"\`,
keyed by the option's \`value\`) and optional description sub-line. Options
sharing consecutive \`group\` values get a section header automatically.
Selected = blue/10 background + checkmark; disabled = 60% opacity,
non-interactive.

**Multi-select** — selections render as removable chips inline in the
trigger (grows up to 136px, then scrolls) with a **Clear All** link next to
the label. Picking items only stages them — nothing commits until **Apply**
is clicked, matching a standard multi-select filter pattern.

**Open → Search behaviour** — opening moves focus to the (visually hidden
until then) search input; typing filters case-insensitively in real time,
with an empty state when nothing matches. Esc, an outside click, or blur
closes the panel.

**Accessibility** — the trigger is a \`role="combobox"\` with
\`aria-expanded\`/\`aria-haspopup\`/\`aria-controls\`; Arrow keys move a
roving highlight across visible, non-disabled items; Enter selects the
highlighted item; the clear button has
\`aria-label="Clear selection"\`.

Reference: Claude Design System → Primitives → Dropdown.
        `,
      },
    },
  },
  argTypes: {
    label: { control: 'text', description: 'Caption label above the trigger.' },
    placeholder: { control: 'text', description: 'Trigger placeholder text.' },
    size: {
      control: 'select',
      options: ['lg', 'sm'],
      description: '40px (lg, default) or 32px (sm) trigger height — matches TextField sizes.',
    },
    disabled: { control: 'boolean', description: 'Disables interaction.' },
    required: {
      control: 'boolean',
      description: 'Shows a required marker next to the label.',
    },
    clearable: {
      control: 'boolean',
      description: 'Shows the × clear button once a value is selected.',
    },
    error: {
      control: 'text',
      description: 'Error message shown below the trigger; also drives the error border/ring.',
    },
    helpText: {
      control: 'text',
      description: 'Helper caption below the trigger. Hidden while `error` is set.',
    },
  },
  args: {
    label: 'Port',
    placeholder: 'Select…',
    size: 'lg',
    disabled: false,
    required: false,
    clearable: true,
    error: '',
    helpText: '',
  },
  render: (args) => html`
    <gs-dropdown
      label=${args.label}
      placeholder=${args.placeholder}
      size=${args.size}
      ?disabled=${args.disabled}
      ?required=${args.required}
      ?clearable=${args.clearable}
      error=${args.error}
      help-text=${args.helpText}
      style="max-width: 280px; display: block;"
      .options=${PORTS}
    ></gs-dropdown>
  `,
};
export default meta;

type Story = StoryObj<GsDropdownArgs>;

export const Playground: Story = {};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; flex-direction: column; gap: 16px; max-width: 280px;">
      <gs-dropdown label="Large (40px, default)" .options=${PORTS}></gs-dropdown>
      <gs-dropdown label="Small (32px)" size="sm" .options=${PORTS}></gs-dropdown>
    </div>
  `,
};

export const WithSelection: Story = {
  render: () => html`
    <gs-dropdown
      label="Port"
      value="sg"
      .options=${PORTS}
      style="max-width: 280px; display: block;"
    ></gs-dropdown>
  `,
};

export const ErrorState: Story = {
  args: { error: 'This field is required' },
};

export const WithItemDescriptions: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Items support an optional description sub-line (`GSDropdownOption.description`) for label + secondary text pairs, e.g. a name and email.',
      },
    },
  },
  render: () => html`
    <gs-dropdown
      label="Assignee"
      .options=${ASSIGNEES}
      style="max-width: 280px; display: block;"
    ></gs-dropdown>
  `,
};

export const WithGroups: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Options with consecutive matching `group` values get a section header rendered automatically — no extra markup needed beyond the `group` field.',
      },
    },
  },
  render: () => html`
    <gs-dropdown
      label="Fuel type"
      .options=${GROUPED}
      style="max-width: 280px; display: block;"
    ></gs-dropdown>
  `,
};

export const MultiSelect: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Selections stage as checkboxes and only commit — closing the panel and firing `gsChange` — once **Apply** is clicked. Individual chips can be removed directly from the trigger without reopening the panel.',
      },
    },
  },
  render: () => html`
    <gs-dropdown
      label="Ports"
      multiple
      .options=${PORTS}
      .value=${['sg', 'rt']}
      style="max-width: 320px; display: block;"
    ></gs-dropdown>
  `,
};

export const Loading: Story = {
  parameters: {
    docs: {
      description: {
        story:
          'Shows shimmering skeleton rows instead of the option list — use while options are being fetched, e.g. from a backend search.',
      },
    },
  },
  render: () => html`
    <gs-dropdown
      label="Port"
      loading
      .options=${PORTS}
      style="max-width: 280px; display: block;"
    ></gs-dropdown>
  `,
};

export const Disabled: Story = {
  render: () => html`
    <gs-dropdown
      label="Port"
      disabled
      value="sg"
      .options=${PORTS}
      style="max-width: 280px; display: block;"
    ></gs-dropdown>
  `,
};

export const ChangeEvent: Story = {
  render: () => html`
    <gs-dropdown
      label="Port"
      .options=${PORTS}
      style="max-width: 280px; display: block;"
      @gsChange=${(e: CustomEvent) => console.log('gsChange', e.detail)}
      @gsSearch=${(e: CustomEvent) => console.log('gsSearch', e.detail)}
    ></gs-dropdown>
  `,
};
