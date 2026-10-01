import { Component, Prop, Event, EventEmitter, State, Watch, Element, Host } from '@stencil/core';

export type GSTabsVariant = 'line' | 'pill';
export type GSTabsActivation = 'automatic' | 'manual';

export interface GSTabItem {
  id: string;
  label: string;
  count?: number;
  disabled?: boolean;
}

let uid = 0;

/**
 * Parallel content sections, one visible at a time — implements the ARIA
 * Tabs pattern (roving tabindex, arrow-key navigation) exactly. Panel
 * content is provided via a named slot per tab (`slot="panel-{id}"`) since
 * Stencil props can't carry renderable JSX the way the source spec's React
 * `tabs[].content` field does.
 */
@Component({
  tag: 'gs-tabs',
  styleUrl: 'gs-tabs.css',
  shadow: true,
})
export class GsTabs {
  @Element() el!: HTMLElement;

  private uidBase = `gs-tabs-${uid++}`;
  private tabRefs = new Map<string, HTMLButtonElement>();

  /** Tab metadata — `{ id, label, count?, disabled? }`. Panel content goes in a `slot="panel-{id}"` child instead of a `content` field. */
  @Prop() tabs: GSTabItem[] = [];

  /** Currently active tab id. Defaults to the first non-disabled tab. Mutable — update it to change tabs programmatically. */
  @Prop({ mutable: true }) activeTab?: string;

  /** `line` (default, underlined strip) or `pill` (segmented, filled active pill). Reflected → :host([variant]). */
  @Prop({ reflect: true }) variant: GSTabsVariant = 'line';

  /** `automatic` (default) — arrow-key focus also activates the tab immediately. `manual` — arrow keys only move focus; Enter/Space activates. */
  @Prop() activation: GSTabsActivation = 'automatic';

  /** Fired when the active tab changes, from click or keyboard activation. */
  @Event() gsTabChange!: EventEmitter<{ id: string }>;

  @State() private focusedId?: string;

  componentWillLoad() {
    if (!this.activeTab) {
      this.activeTab = this.tabs.find((t) => !t.disabled)?.id;
    }
  }

  @Watch('tabs')
  handleTabsChange() {
    if (!this.activeTab || !this.tabs.some((t) => t.id === this.activeTab)) {
      this.activeTab = this.tabs.find((t) => !t.disabled)?.id;
    }
  }

  private select(id: string, focus = false) {
    const tab = this.tabs.find((t) => t.id === id);
    if (!tab || tab.disabled) return;
    this.activeTab = id;
    this.focusedId = id;
    this.gsTabChange.emit({ id });
    if (focus) this.tabRefs.get(id)?.focus();
  }

  private moveFocus(delta: number) {
    const enabled = this.tabs.filter((t) => !t.disabled);
    if (!enabled.length) return;
    const currentIndex = enabled.findIndex((t) => t.id === this.focusedId);
    const nextIndex =
      currentIndex === -1 ? 0 : (currentIndex + delta + enabled.length) % enabled.length;
    const next = enabled[nextIndex];
    this.focusedId = next.id;
    this.tabRefs.get(next.id)?.focus();
    if (this.activation === 'automatic') this.select(next.id);
  }

  private handleKeyDown = (e: KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowRight':
        e.preventDefault();
        this.moveFocus(1);
        break;
      case 'ArrowLeft':
        e.preventDefault();
        this.moveFocus(-1);
        break;
      case 'Home': {
        e.preventDefault();
        const first = this.tabs.find((t) => !t.disabled);
        if (first) {
          this.focusedId = first.id;
          this.tabRefs.get(first.id)?.focus();
          if (this.activation === 'automatic') this.select(first.id);
        }
        break;
      }
      case 'End': {
        e.preventDefault();
        for (let i = this.tabs.length - 1; i >= 0; i--) {
          if (!this.tabs[i].disabled) {
            const last = this.tabs[i];
            this.focusedId = last.id;
            this.tabRefs.get(last.id)?.focus();
            if (this.activation === 'automatic') this.select(last.id);
            break;
          }
        }
        break;
      }
      case 'Enter':
      case ' ':
        if (this.activation === 'manual' && this.focusedId) {
          e.preventDefault();
          this.select(this.focusedId, true);
        }
        break;
    }
  };

  render() {
    const rovingId = this.focusedId ?? this.activeTab;

    return (
      <Host>
        <div class="gs-tabs-list" part="list" role="tablist" onKeyDown={this.handleKeyDown}>
          {this.tabs.map((tab) => {
            const isActive = tab.id === this.activeTab;
            const tabId = `${this.uidBase}-tab-${tab.id}`;
            const panelId = `${this.uidBase}-panel-${tab.id}`;
            return (
              <button
                type="button"
                id={tabId}
                class={{ 'gs-tabs-tab': true, 'is-active': isActive }}
                part="tab"
                role="tab"
                aria-selected={isActive ? 'true' : 'false'}
                aria-controls={panelId}
                aria-disabled={tab.disabled ? 'true' : null}
                disabled={tab.disabled}
                tabindex={tab.id === rovingId ? 0 : -1}
                ref={(el) => el && this.tabRefs.set(tab.id, el)}
                onClick={() => this.select(tab.id)}
                onFocus={() => (this.focusedId = tab.id)}
              >
                {tab.label}
                {tab.count !== undefined && (
                  <span class="gs-tabs-count" part="count">
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {this.tabs.map((tab) => {
          const tabId = `${this.uidBase}-tab-${tab.id}`;
          const panelId = `${this.uidBase}-panel-${tab.id}`;
          const isActive = tab.id === this.activeTab;
          return (
            <div
              class="gs-tabs-panel"
              part="panel"
              role="tabpanel"
              id={panelId}
              aria-labelledby={tabId}
              hidden={!isActive}
            >
              <slot name={`panel-${tab.id}`} />
            </div>
          );
        })}
      </Host>
    );
  }
}
