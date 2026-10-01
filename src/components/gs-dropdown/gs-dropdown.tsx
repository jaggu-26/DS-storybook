import { Component, Prop, Event, EventEmitter, State, Watch, Element, Host } from '@stencil/core';

export type GSDropdownSize = 'lg' | 'sm';

export interface GSDropdownOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
  group?: string;
}

let uid = 0;

/**
 * Searchable select — built on the same trigger as gs-text-field. Opening
 * swaps the trigger into a live-filterable search input; supports single or
 * multi-select (chips + Apply footer).
 */
@Component({
  tag: 'gs-dropdown',
  styleUrl: 'gs-dropdown.css',
  shadow: true,
})
export class GsDropdown {
  @Element() el!: HTMLElement;

  private uidBase = `gs-dd-${uid++}`;
  private searchInput?: HTMLInputElement;

  /** Selectable options. `group` values are rendered as section headers when they change between consecutive options. */
  @Prop() options: GSDropdownOption[] = [];

  /** Selected value (single mode) or values (multi mode). Mutable. */
  @Prop({ mutable: true }) value: string | string[] = '';

  /** Multi-select — selections render as chips in the trigger; the panel stays open until Apply is clicked. Reflected → :host([multiple]). */
  @Prop({ reflect: true }) multiple = false;

  /** Caption label above the trigger. */
  @Prop() label?: string;

  /** Shows a required marker next to the label. */
  @Prop() required = false;

  @Prop() placeholder = 'Select…';

  /** 40px (lg, default) or 32px (sm) trigger height — matches gs-text-field sizes. Reflected → :host([size]). */
  @Prop({ reflect: true }) size: GSDropdownSize = 'lg';

  /** Disables interaction. Reflected → :host([disabled]). */
  @Prop({ reflect: true }) disabled = false;

  /** Error message shown below the trigger; also drives the error border/ring. Reflected → :host([error]). */
  @Prop({ reflect: true }) error?: string;

  /** Shows the × clear button once a value is selected. */
  @Prop() clearable = true;

  /** Shows skeleton placeholder rows instead of the option list (e.g. while fetching). */
  @Prop() loading = false;

  /** Helper caption below the trigger. Hidden while `error` is set. */
  @Prop() helpText?: string;

  /** Fired when the selection is committed — on pick (single) or Apply/Clear All (multi). */
  @Event() gsChange!: EventEmitter<{ value: string | string[] }>;

  /** Fired on every keystroke in the search input. */
  @Event() gsSearch!: EventEmitter<{ term: string }>;

  @State() private open = false;
  @State() private searchTerm = '';
  @State() private pendingValues: string[] = [];
  @State() private activeIndex = -1;

  /**
   * Set when opening, consumed in `componentDidRender`. Focusing the search
   * input must wait until *after* Stencil commits the render that flips the
   * `is-open` class (the input is `display: none` until then) — doing it via
   * `requestAnimationFrame` from the Watch callback races Stencil's own
   * render scheduling and can fire before the input is focusable, which
   * drops focus entirely and triggers `handleBlur`'s auto-close on the very
   * click that opened the panel.
   */
  private pendingFocus = false;

  private get selectedValues(): string[] {
    return Array.isArray(this.value) ? this.value : this.value ? [this.value] : [];
  }

  private get draftValues(): string[] {
    return this.multiple ? this.pendingValues : this.selectedValues;
  }

  private get filteredOptions(): GSDropdownOption[] {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) return this.options;
    return this.options.filter((o) => o.label.toLowerCase().includes(term));
  }

  @Watch('open')
  handleOpenChange(isOpen: boolean) {
    if (isOpen) {
      this.pendingValues = [...this.selectedValues];
      this.searchTerm = '';
      this.activeIndex = -1;
      document.addEventListener('mousedown', this.handleOutsideClick, true);
      this.pendingFocus = true;
    } else {
      document.removeEventListener('mousedown', this.handleOutsideClick, true);
    }
  }

  componentDidRender() {
    if (this.pendingFocus) {
      this.pendingFocus = false;
      this.searchInput?.focus();
    }
  }

  disconnectedCallback() {
    document.removeEventListener('mousedown', this.handleOutsideClick, true);
  }

  private handleOutsideClick = (e: MouseEvent) => {
    if (!this.el.contains(e.target as Node)) {
      this.open = false;
    }
  };

  private toggleOpen = () => {
    if (this.disabled) return;
    this.open = !this.open;
  };

  /**
   * Suppresses the browser's default mousedown action — shifting focus to
   * the nearest focusable ancestor, i.e. this trigger `div` (tabindex=0) —
   * while closed. That default focus-shift is a bare "mousedown" action, so
   * it lands *after* the click handler above has already opened the panel
   * and (via componentDidRender) explicitly focused the search input; the
   * browser then yanks focus back to the trigger, finds nothing else claims
   * it, and blurs to nothing — which `handleBlur` reads as focus having
   * left the component and immediately re-closes the panel it just opened.
   * Once open, clicks land on the now-visible search input and should keep
   * their normal default behaviour (cursor placement, text selection).
   */
  private handleTriggerMouseDown = (e: MouseEvent) => {
    if (!this.disabled && !this.open) e.preventDefault();
  };

  private handleBlur = (e: FocusEvent) => {
    const next = e.relatedTarget as Node | null;
    if (!next || !this.el.contains(next)) {
      this.open = false;
    }
  };

  private commit(values: string[]) {
    const result = this.multiple ? values : (values[0] ?? '');
    this.value = result;
    this.gsChange.emit({ value: result });
  }

  private selectOption(option: GSDropdownOption) {
    if (option.disabled) return;

    if (this.multiple) {
      this.pendingValues = this.pendingValues.includes(option.value)
        ? this.pendingValues.filter((v) => v !== option.value)
        : [...this.pendingValues, option.value];
      return;
    }

    this.commit([option.value]);
    this.open = false;
  }

  private applySelection = () => {
    this.commit(this.pendingValues);
    this.open = false;
  };

  private clearAll = (e: MouseEvent) => {
    e.stopPropagation();
    this.commit([]);
  };

  private removeChip = (e: MouseEvent, val: string) => {
    e.stopPropagation();
    this.commit(this.selectedValues.filter((v) => v !== val));
  };

  private handleSearchInput = (e: InputEvent) => {
    this.searchTerm = (e.target as HTMLInputElement).value;
    this.activeIndex = -1;
    this.gsSearch.emit({ term: this.searchTerm });
  };

  private moveActive(delta: number) {
    const enabled = this.filteredOptions.map((o, i) => ({ o, i })).filter(({ o }) => !o.disabled);
    if (!enabled.length) return;

    const currentPos = enabled.findIndex(({ i }) => i === this.activeIndex);
    const nextPos =
      currentPos === -1
        ? delta > 0
          ? 0
          : enabled.length - 1
        : (currentPos + delta + enabled.length) % enabled.length;
    this.activeIndex = enabled[nextPos].i;
  }

  private handleTriggerKeyDown = (e: KeyboardEvent) => {
    if (this.disabled) return;

    if (!this.open) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault();
        this.open = true;
      }
      return;
    }

    switch (e.key) {
      case 'Escape':
        e.preventDefault();
        this.open = false;
        break;
      case 'ArrowDown':
        e.preventDefault();
        this.moveActive(1);
        break;
      case 'ArrowUp':
        e.preventDefault();
        this.moveActive(-1);
        break;
      case 'Home':
        e.preventDefault();
        this.activeIndex = this.filteredOptions.findIndex((o) => !o.disabled);
        break;
      case 'End':
        e.preventDefault();
        for (let i = this.filteredOptions.length - 1; i >= 0; i--) {
          if (!this.filteredOptions[i].disabled) {
            this.activeIndex = i;
            break;
          }
        }
        break;
      case 'Enter': {
        e.preventDefault();
        const active = this.filteredOptions[this.activeIndex];
        if (active) this.selectOption(active);
        break;
      }
    }
  };

  render() {
    const hasError = Boolean(this.error);
    const selected = this.selectedValues;
    const hasValue = selected.length > 0;
    const describedById = this.error || this.helpText ? `${this.uidBase}-help` : undefined;
    const panelId = `${this.uidBase}-panel`;
    const selectedOption = !this.multiple
      ? this.options.find((o) => o.value === selected[0])
      : undefined;

    let lastGroup: string | undefined;

    return (
      <Host class={{ 'is-open': this.open }}>
        <div class="gs-dd-wrapper" part="wrapper">
          {(this.label || (this.multiple && hasValue && this.clearable)) && (
            <div class="gs-dd-label-row" part="label-row">
              {this.label && (
                <span class="gs-dd-label" part="label">
                  {this.label}
                  {this.required && (
                    <span class="gs-dd-required" part="required">
                      *
                    </span>
                  )}
                </span>
              )}
              <span class="gs-dd-label-spacer" />
              {this.multiple && hasValue && this.clearable && (
                <button
                  type="button"
                  class="gs-dd-clear-all"
                  part="clear-all"
                  onClick={this.clearAll}
                >
                  Clear All
                </button>
              )}
            </div>
          )}

          <div
            class="gs-dd-trigger"
            part="trigger"
            role="combobox"
            aria-haspopup="listbox"
            aria-expanded={this.open ? 'true' : 'false'}
            // Only set while open — the panel it points at is conditionally
            // rendered below, so aria-controls would reference a
            // nonexistent id while closed (flagged by axe as
            // aria-valid-attr-value/incomplete).
            aria-controls={this.open ? panelId : undefined}
            aria-disabled={this.disabled ? 'true' : null}
            aria-describedby={describedById}
            tabindex={this.disabled ? -1 : 0}
            onMouseDown={this.handleTriggerMouseDown}
            onClick={this.toggleOpen}
            onKeyDown={this.handleTriggerKeyDown}
            onBlur={this.handleBlur}
          >
            {this.multiple ? (
              <div class="gs-dd-chips-wrap" part="chips">
                {hasValue ? (
                  selected.map((val) => {
                    const opt = this.options.find((o) => o.value === val);
                    return (
                      <span class="gs-dd-chip" part="chip" key={val}>
                        {opt?.label ?? val}
                        <button
                          type="button"
                          class="gs-dd-chip-del"
                          aria-label={`Remove ${opt?.label ?? val}`}
                          onClick={(e) => this.removeChip(e, val)}
                        >
                          <svg
                            width="8"
                            height="8"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="3"
                            stroke-linecap="round"
                          >
                            <path d="M18 6L6 18M6 6l12 12" />
                          </svg>
                        </button>
                      </span>
                    );
                  })
                ) : (
                  <span class="gs-dd-display is-placeholder">{this.placeholder}</span>
                )}
                <input
                  ref={(el) => (this.searchInput = el)}
                  class="gs-dd-search"
                  part="search"
                  type="text"
                  value={this.searchTerm}
                  placeholder="Type to filter…"
                  disabled={this.disabled}
                  onInput={this.handleSearchInput}
                />
              </div>
            ) : (
              <div class="gs-dd-value-area" part="value-area">
                <span
                  class={{
                    'gs-dd-display': true,
                    'is-placeholder': !selectedOption,
                  }}
                >
                  {selectedOption?.label ?? this.placeholder}
                </span>
                <input
                  ref={(el) => (this.searchInput = el)}
                  class="gs-dd-search"
                  part="search"
                  type="text"
                  value={this.searchTerm}
                  placeholder="Type to filter…"
                  disabled={this.disabled}
                  onInput={this.handleSearchInput}
                />
              </div>
            )}

            {!this.multiple && hasValue && this.clearable && !this.open && (
              <button
                type="button"
                class="gs-dd-clear"
                part="clear"
                aria-label="Clear selection"
                onClick={this.clearAll}
              >
                <svg
                  width="9"
                  height="9"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linecap="round"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            )}

            <span class="gs-dd-chevron" part="chevron" aria-hidden="true">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </span>
            <span class="gs-dd-mag" part="search-icon" aria-hidden="true">
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <circle cx="11" cy="11" r="7" />
                <line x1="21" y1="21" x2="15.65" y2="15.65" />
              </svg>
            </span>
          </div>

          {(this.error || this.helpText) && (
            <p id={describedById} class={{ 'gs-dd-help': true, 'is-error': hasError }} part="help">
              {this.error || this.helpText}
            </p>
          )}

          {this.open && (
            <div class="gs-dd-panel" part="panel">
              {this.loading ? (
                <div class="gs-dd-loading" part="loading">
                  {[0, 1, 2, 3].map((i) => (
                    <div class="gs-dd-skel-row" key={i}>
                      <span class="gs-dd-skel-icon" />
                      <span class="gs-dd-skel-line" />
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  class="gs-dd-list"
                  part="list"
                  id={panelId}
                  role="listbox"
                  aria-multiselectable={this.multiple ? 'true' : null}
                >
                  {this.filteredOptions.length === 0 && (
                    <div class="gs-dd-empty" part="empty" role="presentation">
                      No results found
                    </div>
                  )}
                  {this.filteredOptions.map((option, index) => {
                    const showGroup = option.group && option.group !== lastGroup;
                    lastGroup = option.group;
                    const isSelected = this.draftValues.includes(option.value);

                    return [
                      showGroup && (
                        <div
                          class="gs-dd-group-label"
                          part="group-label"
                          role="presentation"
                          key={`group-${option.group}`}
                        >
                          {option.group}
                        </div>
                      ),
                      <div
                        class={{
                          'gs-dd-item': true,
                          'is-selected': isSelected,
                          'is-disabled': Boolean(option.disabled),
                          'is-active': index === this.activeIndex,
                        }}
                        part="item"
                        role="option"
                        aria-selected={isSelected ? 'true' : 'false'}
                        aria-disabled={option.disabled ? 'true' : null}
                        key={option.value}
                        onClick={() => this.selectOption(option)}
                      >
                        <slot name={`icon-${option.value}`} />
                        <div class="gs-dd-item-content" part="item-content">
                          <span class="gs-dd-item-text">{option.label}</span>
                          {option.description && (
                            <span class="gs-dd-item-sub">{option.description}</span>
                          )}
                        </div>
                        {this.multiple ? (
                          <span class="gs-dd-item-cb" aria-hidden="true">
                            <svg
                              width="10"
                              height="10"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              stroke-width="3"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          </span>
                        ) : (
                          <span class="gs-dd-item-check" aria-hidden="true">
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              stroke-width="2.5"
                            >
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          </span>
                        )}
                      </div>,
                    ];
                  })}
                </div>
              )}

              {this.multiple && !this.loading && (
                <div class="gs-dd-footer" part="footer">
                  <button
                    type="button"
                    class="gs-dd-apply"
                    part="apply"
                    onClick={this.applySelection}
                  >
                    Apply
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </Host>
    );
  }
}
