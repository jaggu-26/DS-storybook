import { Component, Prop, Event, EventEmitter, State, Watch, Host, Listen } from '@stencil/core';

export interface GSSideNavItem {
  /** Unique id — used for the active/open-group state and emitted on selection. */
  id: string;
  label: string;
  /** Trusted SVG markup, inserted as innerHTML (same convention as gs-table's column `render`). */
  icon?: string;
  /** Highlights this item as the current page (`aria-current="page"`). */
  active?: boolean;
  disabled?: boolean;
  /** One level of nested items, rendered as a collapsible accordion group. */
  children?: GSSideNavItem[];
}

export interface GSSideNavFooterAction {
  id: string;
  title: string;
  /** Trusted SVG markup, inserted as innerHTML. */
  icon: string;
  /** Small numeric/text badge shown in the corner (e.g. unread count). */
  badge?: string | number;
}

export interface GSSideNavSelectEventDetail {
  id: string;
  item: GSSideNavItem;
}

/**
 * Collapsible application shell navigation — a single element whose width
 * animates between a 56px icon rail and a 260px labeled panel, GPU-promoted
 * (`will-change: width; transform: translateZ(0)`) to keep the transition
 * smooth. Ported from the Pelagos "Side Navigation" spec.
 *
 * The component renders the sidebar itself plus its backdrop; callers are
 * responsible for the 56px layout spacer and page content next to it (see
 * the story source), since those live outside the component's own box.
 */
@Component({
  tag: 'gs-side-nav',
  styleUrl: 'gs-side-nav.css',
  shadow: true,
})
export class GsSideNav {
  /** Top-level nav items. Each may carry one level of `children` rendered as an accordion group. */
  @Prop() items: GSSideNavItem[] = [];

  /** Whether the sidebar is showing its 260px labeled state. Mutable — toggle it to drive expand/collapse programmatically. Reflected → `:host([expanded])`. */
  @Prop({ mutable: true, reflect: true }) expanded = false;

  /** Logo image shown in the header once expanded. */
  @Prop() logoSrc?: string;
  @Prop() logoAlt = 'Logo';

  /** Footer icon buttons (notifications, apps, …), stacked vertically when collapsed and in a row when expanded. */
  @Prop() footerActions: GSSideNavFooterAction[] = [];

  /** Initials/letter shown in the footer avatar circle. Omit the avatar entirely by leaving this unset. */
  @Prop() avatarLabel?: string;
  @Prop() avatarTitle = 'Profile';

  /** Fires when expand/collapse is triggered by the hamburger, close button, backdrop click, or Escape. */
  @Event() gsExpandedChange!: EventEmitter<{ expanded: boolean }>;

  /** Fires when a leaf item (one with no children) is clicked. */
  @Event() gsItemSelect!: EventEmitter<GSSideNavSelectEventDetail>;

  /** Fires when a footer action button is clicked. */
  @Event() gsFooterAction!: EventEmitter<{ id: string }>;

  /** Fires when the footer avatar is clicked. */
  @Event() gsAvatarClick!: EventEmitter<void>;

  @State() private openGroupIds = new Set<string>();

  componentWillLoad() {
    this.openGroupsContainingActiveItem();
  }

  @Watch('items')
  handleItemsChange() {
    this.openGroupsContainingActiveItem();
  }

  private openGroupsContainingActiveItem() {
    for (const item of this.items) {
      if (item.children?.some((child) => child.active)) {
        this.openGroupIds = new Set(this.openGroupIds).add(item.id);
      }
    }
  }

  @Listen('keydown')
  handleKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape' && this.expanded) {
      this.setExpanded(false);
    }
  }

  private setExpanded(value: boolean) {
    if (this.expanded === value) return;
    this.expanded = value;
    this.gsExpandedChange.emit({ expanded: value });
  }

  private toggleGroup(id: string) {
    const next = new Set(this.openGroupIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    this.openGroupIds = next;
  }

  private selectItem(item: GSSideNavItem) {
    if (item.disabled) return;
    this.gsItemSelect.emit({ id: item.id, item });
  }

  private renderIcon(icon?: string) {
    if (!icon) return null;
    return <span class="gs-snav-icon" innerHTML={icon}></span>;
  }

  private renderItem(item: GSSideNavItem, isChild = false) {
    const hasChildren = !!item.children?.length;
    const isOpen = this.openGroupIds.has(item.id);

    if (hasChildren) {
      return (
        <div class={{ 'gs-snav-group': true, 'is-open': isOpen }} key={item.id}>
          <button
            type="button"
            class="gs-snav-item"
            aria-expanded={isOpen ? 'true' : 'false'}
            aria-disabled={item.disabled ? 'true' : null}
            disabled={item.disabled}
            onClick={() => this.toggleGroup(item.id)}
          >
            {this.renderIcon(item.icon)}
            <span class="gs-snav-label">{item.label}</span>
            <span class="gs-snav-chevron-r">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </span>
          </button>
          <div class="gs-snav-children">
            {item.children!.map((child) => this.renderItem(child, true))}
          </div>
        </div>
      );
    }

    return (
      <button
        type="button"
        key={item.id}
        class={{
          'gs-snav-item': true,
          'gs-snav-item--child': isChild,
          'gs-snav-item--active': !!item.active,
        }}
        aria-current={item.active ? 'page' : null}
        aria-disabled={item.disabled ? 'true' : null}
        disabled={item.disabled}
        onClick={() => this.selectItem(item)}
      >
        {!isChild && this.renderIcon(item.icon)}
        <span class="gs-snav-label">{item.label}</span>
      </button>
    );
  }

  render() {
    return (
      <Host class={{ 'is-expanded': this.expanded }}>
        <div class="gs-snav">
          <div class="gs-snav-header">
            <button
              type="button"
              class="gs-snav-hamburger"
              aria-label="Expand navigation"
              onClick={() => this.setExpanded(true)}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
            <div class="gs-snav-logo">
              {this.logoSrc && <img src={this.logoSrc} alt={this.logoAlt} />}
            </div>
            <button
              type="button"
              class="gs-snav-close"
              aria-label="Close navigation"
              onClick={() => this.setExpanded(false)}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
              >
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div class="gs-snav-content">{this.items.map((item) => this.renderItem(item))}</div>

          {(this.footerActions.length > 0 || this.avatarLabel) && (
            <div class="gs-snav-footer">
              {this.footerActions.map((action) => (
                <button
                  type="button"
                  key={action.id}
                  class="gs-snav-ftr-btn"
                  title={action.title}
                  onClick={() => this.gsFooterAction.emit({ id: action.id })}
                >
                  <span class="gs-snav-icon" innerHTML={action.icon}></span>
                  {action.badge !== undefined && (
                    <span class="gs-snav-ftr-badge">{action.badge}</span>
                  )}
                </button>
              ))}
              {this.avatarLabel && (
                <div
                  class="gs-snav-avatar"
                  title={this.avatarTitle}
                  onClick={() => this.gsAvatarClick.emit()}
                >
                  {this.avatarLabel}
                </div>
              )}
            </div>
          )}
        </div>

        <div class="gs-snav-backdrop" onClick={() => this.setExpanded(false)}></div>
      </Host>
    );
  }
}
