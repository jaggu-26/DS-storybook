import { Component, Prop, Event, EventEmitter, State, Watch, Element, Host } from '@stencil/core';

export type GSPopoverPlacement =
  | 'bottom'
  | 'bottom-center'
  | 'bottom-right'
  | 'top'
  | 'top-center'
  | 'top-right'
  | 'left'
  | 'right';

export type GSPopoverTrigger = 'click' | 'hover';
export type GSPopoverPanelRole = 'dialog' | 'menu';

/**
 * Floating content panel anchored to a trigger — wraps any trigger element
 * (default slot) and shows a composable panel (`slot="content"`) on click or
 * hover. Pair panel content with gs-popover-item / gs-popover-divider /
 * gs-popover-toggle-row.
 *
 * Unlike gs-modal/gs-slideout, this manages its own open state internally
 * (triggered by interacting with its own slotted trigger) rather than being
 * externally controlled — matching the source spec. `open` is still exposed,
 * mutable, for programmatic control (e.g. closing from a menu item's own
 * click handler).
 */
@Component({
  tag: 'gs-popover',
  styleUrl: 'gs-popover.css',
  shadow: true,
})
export class GsPopover {
  @Element() el!: HTMLElement;

  private hideTimer?: ReturnType<typeof setTimeout>;
  private triggerSlot?: HTMLSlotElement;
  /** Guards against @Watch("open") re-invoking show/hide when they themselves just set `open` as a side effect. */
  private syncingOpen = false;

  /** Where the panel appears relative to the trigger. */
  @Prop() placement: GSPopoverPlacement = 'bottom';

  /** How the popover opens. `hover` adds an 80ms close debounce so the panel stays reachable when moving from trigger to panel. */
  @Prop() trigger: GSPopoverTrigger = 'click';

  /** Panel minimum width — numbers are converted to px. Spec: never go below 200 (the default) — shorter panels look cramped and break at higher zoom levels. */
  @Prop() minWidth: number | string = 200;

  /** `dialog` for rich/mixed content, `menu` for an action list (pairs with gs-popover-item as menuitem-like rows). */
  @Prop() panelRole: GSPopoverPanelRole = 'dialog';

  /** Mutable — reflects current visibility; can also be set externally to open/close programmatically (e.g. from a menu item's click handler). */
  @Prop({ mutable: true }) open = false;

  /** Fired whenever `open` changes, from either interaction or external assignment. */
  @Event() gsOpenChange!: EventEmitter<{ open: boolean }>;

  @State() private mounted = false;
  @State() private isOpen = false;

  @Watch('open')
  handleOpenChange(isOpen: boolean) {
    if (this.syncingOpen) return;
    if (isOpen) this.show();
    else this.hide();
  }

  componentWillLoad() {
    // @Watch only fires on subsequent changes, not the initial prop value —
    // without this, `<gs-popover open>` set from the start never actually
    // renders open. No transition-in needed for the initial state.
    if (this.open) {
      this.mounted = true;
      this.isOpen = true;
    }
  }

  private get minWidthStyle() {
    return typeof this.minWidth === 'number' ? `${this.minWidth}px` : this.minWidth;
  }

  private get triggerEl(): HTMLElement | undefined {
    return this.triggerSlot
      ?.assignedElements({ flatten: true })
      .find((n): n is HTMLElement => n instanceof HTMLElement);
  }

  connectedCallback() {
    document.addEventListener('pointerdown', this.handleOutsidePointerDown, true);
  }

  disconnectedCallback() {
    document.removeEventListener('pointerdown', this.handleOutsidePointerDown, true);
    clearTimeout(this.hideTimer);
  }

  componentDidRender() {
    this.syncTriggerAria();
  }

  private syncTriggerAria() {
    const trigger = this.triggerEl;
    if (!trigger) return;
    trigger.setAttribute('aria-haspopup', this.panelRole === 'menu' ? 'menu' : 'dialog');
    trigger.setAttribute('aria-expanded', this.isOpen ? 'true' : 'false');
  }

  private setOpenState(next: boolean) {
    this.syncingOpen = true;
    this.open = next;
    this.syncingOpen = false;
    this.gsOpenChange.emit({ open: next });
  }

  private show = () => {
    clearTimeout(this.hideTimer);
    this.mounted = true;
    this.setOpenState(true);
    // One rAF so the panel is in the DOM before .is-open is added, giving
    // the CSS transition something to animate from.
    requestAnimationFrame(() => {
      this.isOpen = true;
    });
  };

  private hide = (delay = 0) => {
    clearTimeout(this.hideTimer);
    this.isOpen = false;
    this.setOpenState(false);
    // Keep the panel mounted for the 220ms exit transition + optional delay.
    this.hideTimer = setTimeout(() => {
      this.mounted = false;
    }, delay + 230);
  };

  private handleOutsidePointerDown = (e: PointerEvent) => {
    if (this.trigger !== 'click' || !this.isOpen) return;
    if (!this.el.contains(e.target as Node)) this.hide(0);
  };

  private handleTriggerClick = () => {
    if (this.trigger !== 'click') return;
    if (this.isOpen) this.hide(0);
    else this.show();
  };

  private handleTriggerEnter = () => {
    if (this.trigger !== 'hover') return;
    this.show();
  };

  private handleTriggerLeave = () => {
    if (this.trigger !== 'hover') return;
    this.hide(80);
  };

  private handleKeyDown = (e: KeyboardEvent) => {
    if (!this.isOpen || e.key !== 'Escape') return;
    e.preventDefault();
    const trigger = this.triggerEl;
    this.hide(0);
    trigger?.focus();
  };

  /**
   * Unlike gs-modal/gs-slideout (`aria-modal="true"`, hard focus trap), a
   * popover is non-modal (`aria-modal="false"`) — the spec's own keyboard
   * table says Tab "moves focus through interactive items; exits panel on
   * last item" rather than cycling back. So instead of trapping Tab, just
   * close once focus actually leaves the trigger+panel subtree entirely.
   */
  private handleFocusOut = (e: FocusEvent) => {
    if (!this.isOpen) return;
    const next = e.relatedTarget as Node | null;
    if (!next || !this.el.contains(next)) this.hide(0);
  };

  render() {
    return (
      <Host onKeyDown={this.handleKeyDown} onFocusout={this.handleFocusOut}>
        <span
          class="gs-pop-wrap"
          part="wrap"
          onClick={this.handleTriggerClick}
          onMouseEnter={this.handleTriggerEnter}
          onMouseLeave={this.handleTriggerLeave}
        >
          <slot ref={(el) => (this.triggerSlot = el as HTMLSlotElement)} />

          {this.mounted && (
            <div
              class={{
                'gs-popover': true,
                [`gs-popover--${this.placement}`]: true,
                'is-open': this.isOpen,
              }}
              part="panel"
              role={this.panelRole}
              aria-modal="false"
              style={{ minWidth: this.minWidthStyle }}
              onMouseEnter={this.handleTriggerEnter}
              onMouseLeave={this.handleTriggerLeave}
            >
              <div class="gs-popover-content" part="content">
                <slot name="content" />
              </div>
            </div>
          )}
        </span>
      </Host>
    );
  }
}
