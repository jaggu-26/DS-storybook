import { Component, Prop, Event, EventEmitter, State, Host } from '@stencil/core';

export type GSBreadcrumbSize = 'sm' | 'md' | 'lg';

export interface GSBreadcrumbItem {
  label: string;
  href?: string;
  disabled?: boolean;
}

type GSBreadcrumbEntry =
  { kind: 'item'; item: GSBreadcrumbItem; index: number } | { kind: 'ellipsis' };

@Component({
  tag: 'gs-breadcrumb',
  styleUrl: 'gs-breadcrumb.css',
  shadow: true,
})
export class GsBreadcrumb {
  /** Ordered path segments. Last item without `href` (or any item with `disabled`) renders as non-interactive. */
  @Prop() items: GSBreadcrumbItem[] = [];

  /** Text + icon size. sm=12px / md=14px / lg=16px. Reflected → :host([size]). */
  @Prop({ reflect: true }) size: GSBreadcrumbSize = 'md';

  /** Collapse to an ellipsis when item count exceeds this. Always shows the root and the tail. Ignored when < 2. */
  @Prop() maxItems?: number;

  /** Separator rendered between items. */
  @Prop() separator = '/';

  /** Label for the `<nav>` landmark. */
  @Prop({ attribute: 'aria-label' }) ariaLabel = 'Breadcrumb';

  /** Fired when an interactive ancestor item is clicked. detail = { item, index }. */
  @Event() gsItemClick!: EventEmitter<{
    item: GSBreadcrumbItem;
    index: number;
  }>;

  /** Whether a collapsed breadcrumb has been expanded via the ellipsis button. */
  @State() expanded = false;

  private toggleExpanded = () => {
    this.expanded = !this.expanded;
  };

  private handleItemClick = (item: GSBreadcrumbItem, index: number) => {
    this.gsItemClick.emit({ item, index });
  };

  private renderItem(item: GSBreadcrumbItem, index: number) {
    const isCurrent = !item.href;

    if (isCurrent) {
      return (
        <span class="gs-bc-current" part="current" aria-current="page">
          <span aria-hidden="true">
            <slot name={`icon-${index}`} />
          </span>
          {item.label}
        </span>
      );
    }

    if (item.disabled) {
      return (
        <span class="gs-bc-link is-disabled" part="link" aria-disabled="true">
          <span aria-hidden="true">
            <slot name={`icon-${index}`} />
          </span>
          {item.label}
        </span>
      );
    }

    return (
      <a
        class="gs-bc-link"
        part="link"
        href={item.href}
        onClick={() => this.handleItemClick(item, index)}
      >
        <span aria-hidden="true">
          <slot name={`icon-${index}`} />
        </span>
        {item.label}
      </a>
    );
  }

  private buildEntries(): GSBreadcrumbEntry[] {
    const items = this.items ?? [];
    const collapse =
      typeof this.maxItems === 'number' &&
      this.maxItems >= 2 &&
      items.length > this.maxItems &&
      !this.expanded;

    if (!collapse) {
      return items.map((item, index) => ({ kind: 'item', item, index }));
    }

    const tailCount = this.maxItems! - 1;
    const tailStart = items.length - tailCount;

    return [
      { kind: 'item', item: items[0], index: 0 },
      { kind: 'ellipsis' },
      ...items.slice(tailStart).map((item, i) => ({
        kind: 'item' as const,
        item,
        index: tailStart + i,
      })),
    ];
  }

  render() {
    const entries = this.buildEntries();
    const children: unknown[] = [];

    entries.forEach((entry, i) => {
      children.push(
        <li class="gs-bc-item" part="item" key={i}>
          {entry.kind === 'ellipsis' ? (
            <button
              type="button"
              class="gs-bc-ellipsis"
              part="ellipsis"
              aria-label="Show full path"
              aria-expanded={this.expanded ? 'true' : 'false'}
              onClick={this.toggleExpanded}
            >
              &middot;&middot;&middot;
            </button>
          ) : (
            this.renderItem(entry.item, entry.index)
          )}
        </li>,
      );

      if (i < entries.length - 1) {
        children.push(
          <li class="gs-bc-sep" part="separator" aria-hidden="true" key={`sep-${i}`}>
            {this.separator}
          </li>,
        );
      }
    });

    return (
      <Host>
        <nav aria-label={this.ariaLabel} part="nav">
          <ol class="gs-bc-list" part="list">
            {children}
          </ol>
        </nav>
      </Host>
    );
  }
}
