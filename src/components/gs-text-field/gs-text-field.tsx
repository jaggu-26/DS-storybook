import { Component, Prop, Event, EventEmitter, Host } from '@stencil/core';

export type GSTextFieldSize = 'sm' | 'lg';
export type GSTextFieldStatus = 'default' | 'error' | 'success';
export type GSTextFieldType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';

let uid = 0;

@Component({
  tag: 'gs-text-field',
  styleUrl: 'gs-text-field.css',
  shadow: true,
})
export class GsTextField {
  private inputId = `gs-tf-${uid++}`;

  /** Visible label rendered above the control. Omit only for a single, contextually obvious field (e.g. a global search bar). */
  @Prop() label?: string;

  /** Shows a required marker next to the label. Not reflected. */
  @Prop() required = false;

  /** Control height. lg=40px (default, for forms) / sm=32px (compact toolbars, filters, tables). Reflected → :host([size]). */
  @Prop({ reflect: true }) size: GSTextFieldSize = 'lg';

  /** Validation state — drives border colour, focus ring, and help text colour. Reflected → :host([status]). */
  @Prop({ reflect: true }) status: GSTextFieldStatus = 'default';

  /** Helper, error, or success message shown below the control. Colour follows `status`. */
  @Prop() helpText?: string;

  @Prop() placeholder?: string;

  /** Current value. Mutable — updated internally as the user types, but can also be driven externally. */
  @Prop({ mutable: true }) value = '';

  /** Disables interaction and dims the control. Reflected → :host([disabled]). */
  @Prop({ reflect: true }) disabled = false;

  @Prop({ attribute: 'readonly' }) readOnly = false;

  /** HTML input type. Ignored when `multiline` is set. */
  @Prop() type: GSTextFieldType = 'text';

  @Prop() name?: string;

  /** Accessible name for the control when there's no visible `label` — e.g. an icon-only search field. Not a substitute for a visible label when one is feasible. */
  @Prop({ attribute: 'aria-label' }) ariaLabel = '';

  /** Renders a `<textarea>` instead of an `<input>`. */
  @Prop() multiline = false;

  /** Textarea row count. Only applies when `multiline` is set. */
  @Prop() rows = 3;

  /** Plain-text addon rendered as an attached chip before the control (e.g. "https://"). */
  @Prop() addonBefore?: string;

  /** Plain-text addon rendered as an attached chip after the control (e.g. "USD"). */
  @Prop() addonAfter?: string;

  /** Fired on every keystroke. detail = { value }. */
  @Event() gsInput!: EventEmitter<{ value: string }>;

  /** Fired when the control commits a value (native `change`). detail = { value }. */
  @Event() gsChange!: EventEmitter<{ value: string }>;

  private handleInput = (e: Event) => {
    const target = e.target as HTMLInputElement | HTMLTextAreaElement;
    this.value = target.value;
    this.gsInput.emit({ value: this.value });
  };

  private handleChange = (e: Event) => {
    const target = e.target as HTMLInputElement | HTMLTextAreaElement;
    this.gsChange.emit({ value: target.value });
  };

  render() {
    const hasError = this.status === 'error';
    const hasSuccess = this.status === 'success';
    const hasAddon = Boolean(this.addonBefore || this.addonAfter);
    const helpId = this.helpText ? `${this.inputId}-help` : undefined;

    const boxClass = {
      'gs-tf-box': true,
      'is-filled': Boolean(this.value) && !this.disabled,
      'is-textarea': this.multiline,
    };

    const boxStyle = hasAddon
      ? {
          borderTopLeftRadius: this.addonBefore ? '0' : undefined,
          borderBottomLeftRadius: this.addonBefore ? '0' : undefined,
          borderTopRightRadius: this.addonAfter ? '0' : undefined,
          borderBottomRightRadius: this.addonAfter ? '0' : undefined,
        }
      : undefined;

    const control = this.multiline ? (
      <textarea
        id={this.inputId}
        class="gs-tf-textarea"
        part="control"
        rows={this.rows}
        placeholder={this.placeholder}
        disabled={this.disabled}
        readOnly={this.readOnly}
        required={this.required}
        name={this.name}
        value={this.value}
        aria-invalid={hasError ? 'true' : null}
        aria-describedby={helpId}
        aria-label={this.label || !this.ariaLabel ? undefined : this.ariaLabel}
        onInput={this.handleInput}
        onChange={this.handleChange}
      />
    ) : (
      <input
        id={this.inputId}
        type={this.type}
        class="gs-tf-input"
        part="control"
        placeholder={this.placeholder}
        disabled={this.disabled}
        readOnly={this.readOnly}
        required={this.required}
        name={this.name}
        value={this.value}
        aria-invalid={hasError ? 'true' : null}
        aria-describedby={helpId}
        aria-label={this.label || !this.ariaLabel ? undefined : this.ariaLabel}
        onInput={this.handleInput}
        onChange={this.handleChange}
      />
    );

    const box = (
      <div class={boxClass} part="box" style={boxStyle}>
        <slot name="prefix" />
        {control}
        <slot name="suffix" />
      </div>
    );

    return (
      <Host>
        <div class="gs-tf-wrapper" part="wrapper">
          {this.label && (
            <div class="gs-tf-label-row" part="label-row">
              <label class="gs-tf-label" part="label" htmlFor={this.inputId}>
                {this.label}
              </label>
              {this.required && (
                <span class="gs-tf-required" part="required" aria-hidden="true">
                  *
                </span>
              )}
            </div>
          )}

          {hasAddon ? (
            <div class="gs-tf-addon-wrap" part="addon-wrap">
              {this.addonBefore && (
                <div class="gs-tf-addon gs-tf-addon-before" part="addon-before">
                  {this.addonBefore}
                </div>
              )}
              {box}
              {this.addonAfter && (
                <div class="gs-tf-addon gs-tf-addon-after" part="addon-after">
                  {this.addonAfter}
                </div>
              )}
            </div>
          ) : (
            box
          )}

          {this.helpText && (
            <p
              id={helpId}
              class={{
                'gs-tf-help': true,
                'is-error': hasError,
                'is-success': hasSuccess,
              }}
              part="help"
              role={hasError ? 'alert' : undefined}
            >
              {this.helpText}
            </p>
          )}
        </div>
      </Host>
    );
  }
}
