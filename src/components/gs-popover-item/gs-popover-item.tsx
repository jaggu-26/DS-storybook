import { Component, Prop, Event, EventEmitter, Host } from '@stencil/core';

/**
 * A single action row inside a gs-popover panel. Renders as `<a>` when
 * `href` is supplied, otherwise a `<button>`. Pair with an icon via
 * `slot="icon"` (a fixed 24×24 box).
 */
@Component({
  tag: 'gs-popover-item',
  styleUrl: 'gs-popover-item.css',
  shadow: true,
})
export class GsPopoverItem {
  /** Renders as `<a href={href}>` instead of a `<button>` when set. */
  @Prop() href?: string;

  /** Red text — for a destructive action (e.g. "Delete"). Reflected → :host([danger]). */
  @Prop({ reflect: true }) danger = false;

  /** Disables the row (button variant only — a disabled link isn't a native concept). */
  @Prop({ reflect: true }) disabled = false;

  /** Fired on click (not fired while disabled). */
  @Event() gsItemClick!: EventEmitter<MouseEvent>;

  private handleClick = (e: MouseEvent) => {
    if (this.disabled) {
      e.preventDefault();
      return;
    }
    this.gsItemClick.emit(e);
  };

  private renderInner() {
    return [
      <span class="gs-pop-item-icon" part="icon">
        <slot name="icon" />
      </span>,
      <span class="gs-pop-item-label" part="label">
        <slot />
      </span>,
    ];
  }

  render() {
    if (this.href && !this.disabled) {
      return (
        <Host>
          <a class="gs-pop-item" part="item" href={this.href} onClick={this.handleClick}>
            {this.renderInner()}
          </a>
        </Host>
      );
    }

    return (
      <Host>
        <button
          type="button"
          class="gs-pop-item"
          part="item"
          disabled={this.disabled}
          onClick={this.handleClick}
        >
          {this.renderInner()}
        </button>
      </Host>
    );
  }
}
