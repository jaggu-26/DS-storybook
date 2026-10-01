import { Component, Prop, Event, EventEmitter, State, Watch, Element, Host } from '@stencil/core';
import { trapTabKey, getFocusableElements } from '../../utils/utils';

export type GSConfirmModalVariant = 'success' | 'delete' | 'discard' | 'yes-no' | 'cancellation';

interface VariantConfig {
  cancelLabel?: string;
  confirmLabel: string;
  confirmVariant: 'primary' | 'danger';
  showCancel: boolean;
  showRemarks: boolean;
}

const VARIANT_CONFIG: Record<GSConfirmModalVariant, VariantConfig> = {
  success: {
    confirmLabel: 'OK',
    confirmVariant: 'primary',
    showCancel: false,
    showRemarks: false,
  },
  delete: {
    cancelLabel: 'Cancel',
    confirmLabel: 'Delete',
    confirmVariant: 'danger',
    showCancel: true,
    showRemarks: false,
  },
  discard: {
    cancelLabel: 'Cancel',
    confirmLabel: 'Discard',
    confirmVariant: 'primary',
    showCancel: true,
    showRemarks: false,
  },
  'yes-no': {
    cancelLabel: 'No, I will select myself',
    confirmLabel: 'Yes',
    confirmVariant: 'primary',
    showCancel: true,
    showRemarks: false,
  },
  cancellation: {
    cancelLabel: 'Close',
    confirmLabel: 'Yes, Cancel',
    confirmVariant: 'danger',
    showCancel: true,
    showRemarks: true,
  },
};

let uid = 0;

/**
 * Single-decision confirmation dialog — a centred illustration, title,
 * and description with horizontal, equal-width footer buttons. Use it
 * before any destructive action (delete/discard), to require an explicit
 * yes/no, or to acknowledge a completed async action (success). For
 * anything else — forms, settings, multi-step tasks — use gs-modal instead.
 */
@Component({
  tag: 'gs-confirm-modal',
  styleUrl: 'gs-confirm-modal.css',
  shadow: true,
})
export class GsConfirmModal {
  @Element() el!: HTMLElement;

  private uidBase = `gs-confirm-modal-${uid++}`;
  private dialog?: HTMLDivElement;
  private previouslyFocused: HTMLElement | null = null;
  private pendingFocus = false;

  /** Controls visibility. The component renders nothing while false. */
  @Prop() open = false;

  /** Which confirmation pattern this is — drives default button labels/colours and whether Cancel/Remarks show. */
  @Prop() variant: GSConfirmModalVariant = 'delete';

  /** Heading text. */
  @Prop() heading?: string;

  /** Body description below the heading. */
  @Prop() message?: string;

  /** Overrides the variant's default primary button label. */
  @Prop() confirmLabel?: string;

  /** Overrides the variant's default secondary button label. */
  @Prop() cancelLabel?: string;

  /** Clicking the backdrop closes the modal — same rationale as gs-modal's `maskClosable`, but defaults to false here since confirmation dialogs (especially destructive ones) should require an explicit choice. */
  @Prop() maskClosable = false;

  /** `cancellation` variant only — label above the required remarks textarea. */
  @Prop() remarksLabel = 'Remarks';

  /** `cancellation` variant only — max characters for the remarks textarea. */
  @Prop() remarksMax = 500;

  /** Fired on × / Cancel / backdrop click (when maskClosable). */
  @Event() gsClose!: EventEmitter<void>;

  /** Fired when the primary action is clicked, with the remarks text (empty unless `variant="cancellation"`). */
  @Event() gsConfirm!: EventEmitter<{ remarks: string }>;

  @State() private remarks = '';

  @Watch('open')
  handleOpenChange(isOpen: boolean) {
    if (isOpen) {
      this.remarks = '';
      this.previouslyFocused = document.activeElement as HTMLElement | null;
      document.body.style.overflow = 'hidden';
      this.pendingFocus = true;
    } else {
      document.body.style.overflow = '';
      this.previouslyFocused?.focus();
      this.previouslyFocused = null;
    }
  }

  componentDidRender() {
    if (this.pendingFocus) {
      this.pendingFocus = false;
      const [first] = getFocusableElements(this.el, this.el.shadowRoot);
      (first ?? this.dialog)?.focus();
    }
  }

  disconnectedCallback() {
    if (this.open) document.body.style.overflow = '';
  }

  private requestClose = () => {
    this.gsClose.emit();
  };

  private handleConfirm = () => {
    this.gsConfirm.emit({ remarks: this.remarks });
  };

  private handleOverlayClick = (e: MouseEvent) => {
    if (this.maskClosable && e.target === e.currentTarget) this.requestClose();
  };

  private handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      this.requestClose();
      return;
    }
    trapTabKey(e, this.el, this.el.shadowRoot);
  };

  private handleRemarksInput = (e: InputEvent) => {
    this.remarks = (e.target as HTMLTextAreaElement).value;
  };

  render() {
    if (!this.open) return null;

    const cfg = VARIANT_CONFIG[this.variant] ?? VARIANT_CONFIG.delete;
    const titleId = this.heading ? `${this.uidBase}-title` : undefined;
    const primaryLabel = this.confirmLabel ?? cfg.confirmLabel;
    const secondaryLabel = this.cancelLabel ?? cfg.cancelLabel;

    return (
      <Host>
        <div
          class="gs-cm-overlay"
          part="overlay"
          onClick={this.handleOverlayClick}
          onKeyDown={this.handleKeyDown}
        >
          <div
            class="gs-cm-dialog"
            part="dialog"
            ref={(el) => (this.dialog = el)}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabindex={-1}
          >
            <div class="gs-cm-header" part="header">
              <button
                type="button"
                class="gs-cm-close"
                part="close"
                aria-label="Close"
                onClick={this.requestClose}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  aria-hidden="true"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div class="gs-cm-body" part="body">
              <div class="gs-cm-illustration" part="illustration">
                <slot name="illustration" />
              </div>

              <div class="gs-cm-text" part="text">
                {this.heading && (
                  <h2 id={titleId} class="gs-cm-title">
                    {this.heading}
                  </h2>
                )}
                {this.message && <p class="gs-cm-desc">{this.message}</p>}
              </div>

              {cfg.showRemarks && (
                <div class="gs-cm-remarks" part="remarks">
                  <label class="gs-cm-remarks-label" htmlFor={`${this.uidBase}-remarks`}>
                    {this.remarksLabel}
                    <span class="gs-cm-remarks-required" aria-hidden="true">
                      {' '}
                      *
                    </span>
                  </label>
                  <textarea
                    id={`${this.uidBase}-remarks`}
                    class="gs-cm-remarks-textarea"
                    placeholder={`Add ${this.remarksLabel}`}
                    maxLength={this.remarksMax}
                    value={this.remarks}
                    onInput={this.handleRemarksInput}
                    rows={4}
                  />
                  <span class="gs-cm-remarks-count">
                    {this.remarks.length}/{this.remarksMax}
                  </span>
                </div>
              )}
            </div>

            <div class="gs-cm-footer" part="footer">
              {cfg.showCancel && (
                <gs-button variant="secondary" fullWidth onClick={this.requestClose}>
                  {secondaryLabel}
                </gs-button>
              )}
              <gs-button variant={cfg.confirmVariant} fullWidth onClick={this.handleConfirm}>
                {primaryLabel}
              </gs-button>
            </div>
          </div>
        </div>
      </Host>
    );
  }
}
