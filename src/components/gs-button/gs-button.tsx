import { Component, Prop, Event, EventEmitter, Element } from '@stencil/core';

export type GSButtonVariant =
  'primary' | 'secondary' | 'tertiary' | 'danger' | 'danger-secondary' | 'neutral' | 'link';

export type GSButtonSize = 'sm' | 'md' | 'lg';

/**
 * gs-button — ported from Pelagos's Button (geoserves-pelagos-design-system),
 * which currently wraps Ant Design (React) / ng-zorro-antd (Angular). This is
 * the framework-agnostic replacement: same variants, sizes, and visual spec,
 * zero AntD/ng-zorro dependency.
 *
 * V1 deliberately excludes shape="circle"/"round" and ghost — add only if a
 * real consuming component needs them (see docs/creating-components.md).
 */
@Component({
  tag: 'gs-button',
  styleUrl: 'gs-button.css',
  shadow: true,
})
export class GsButton {
  @Element() el!: HTMLElement;

  /** Visual style. Maps 1:1 to Pelagos's Button variant. */
  @Prop({ reflect: true }) variant: GSButtonVariant = 'primary';

  /** Height / padding / font-size. */
  @Prop({ reflect: true }) size: GSButtonSize = 'md';

  /** Disables the button — no clicks, no focus, dimmed. */
  @Prop({ reflect: true }) disabled = false;

  /** Shows a spinner and blocks interaction, same as disabled functionally. */
  @Prop({ reflect: true }) loading = false;

  /** Stretches the button to the full width of its container. */
  @Prop({ reflect: true }) fullWidth = false;

  /** HTML button type — ignored when `href` is set (renders an <a> instead). */
  @Prop() type: 'button' | 'submit' | 'reset' = 'button';

  /** Renders an <a> instead of a <button> when set. */
  @Prop() href?: string;

  /** Only meaningful together with `href`. */
  @Prop() target?: string;

  /** Fires on a real, non-disabled, non-loading click. */
  @Event() gsClick!: EventEmitter<MouseEvent>;

  private get isInteractionDisabled(): boolean {
    return this.disabled || this.loading;
  }

  private handleClick = (ev: MouseEvent) => {
    if (this.isInteractionDisabled) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      return;
    }
    this.gsClick.emit(ev);
  };

  render() {
    const Tag = this.href ? 'a' : 'button';
    const isDisabled = this.isInteractionDisabled;

    return (
      <Tag
        class="gs-button"
        part="button"
        href={this.href}
        target={this.href ? this.target : undefined}
        type={this.href ? undefined : this.type}
        disabled={this.href ? undefined : isDisabled}
        aria-disabled={isDisabled ? 'true' : undefined}
        aria-busy={this.loading ? 'true' : undefined}
        tabIndex={this.href && isDisabled ? -1 : undefined}
        onClick={this.handleClick}
      >
        {this.loading && (
          <svg class="gs-button__spinner" viewBox="0 0 16 16" aria-hidden="true">
            <circle cx="8" cy="8" r="6.5" fill="none" stroke-width="2" />
          </svg>
        )}
        <slot name="icon-left" />
        <span class="gs-button__label">
          <slot />
        </span>
        <slot name="icon-right" />
      </Tag>
    );
  }
}
