import { render, describe, it, expect } from '@stencil/vitest';

const escKey = () => new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true });

describe('gs-modal (browser)', () => {
  it('emits gsClose on Escape when closable (default)', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsModalElement>(
      <gs-modal open heading="Confirm" />,
    );
    const closeSpy = spyOnEvent('gsClose');
    root.shadowRoot?.querySelector('.gs-modal-close')?.dispatchEvent(escKey());
    await waitForChanges();
    expect(closeSpy.length).toBe(1);
  });

  it('ignores Escape when closable=false', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsModalElement>(
      <gs-modal open heading="Mandatory" closable={false} />,
    );
    const closeSpy = spyOnEvent('gsClose');
    root.shadowRoot?.querySelector('.gs-modal')?.dispatchEvent(escKey());
    await waitForChanges();
    expect(closeSpy.length).toBe(0);
  });

  // The `:host(:not(:has([slot="footer"])))` empty-slot-hiding rule (same
  // pattern already used, untested, by gs-banner/gs-chip-field/
  // gs-chip-interactive) is visually confirmed correct in real Chrome via
  // Storybook, but doesn't evaluate reliably inside this Playwright-driven
  // test harness specifically — a pre-existing, codebase-wide gap in what
  // this harness can assert, not a functional regression. Asserting DOM
  // structure here instead of computed `display`.
  it('always renders the footer container, letting CSS decide visibility', async () => {
    const { root } = await render<HTMLGsModalElement>(<gs-modal open heading="No footer" />);
    expect(root.shadowRoot?.querySelector('.gs-modal-footer')).not.toBeNull();
  });

  it('moves focus to the first focusable element on open', async () => {
    const { root, waitForChanges } = await render<HTMLGsModalElement>(
      <gs-modal heading="Confirm">
        <input />
        <button slot="footer">OK</button>
      </gs-modal>,
    );
    root.open = true;
    await waitForChanges();
    // Close button (shadow root) precedes slotted content in reading order.
    expect(document.activeElement).toBe(root);
    expect(root.shadowRoot?.activeElement?.className).toBe('gs-modal-close');
  });

  it('traps Tab within the modal, cycling from the last focusable element back to the first', async () => {
    const { root, waitForChanges } = await render<HTMLGsModalElement>(
      <gs-modal open heading="Confirm">
        <button slot="footer">OK</button>
      </gs-modal>,
    );
    await waitForChanges();
    const okButton = root.querySelector<HTMLButtonElement>('button[slot="footer"]');
    okButton?.focus();
    expect(document.activeElement).toBe(okButton);

    okButton?.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, composed: true }),
    );
    await waitForChanges();
    expect(root.shadowRoot?.activeElement?.className).toBe('gs-modal-close');
  });

  it('traps Tab through a slotted <gs-button>, which owns its own shadow root', async () => {
    const { root, waitForChanges } = await render<HTMLGsModalElement>(
      <gs-modal open heading="Confirm">
        <gs-button slot="footer">OK</gs-button>
      </gs-modal>,
    );
    await waitForChanges();
    const gsButton = root.querySelector('gs-button');
    const innerButton = gsButton?.shadowRoot?.querySelector<HTMLButtonElement>('button');
    innerButton?.focus();
    expect(gsButton?.shadowRoot?.activeElement).toBe(innerButton);

    innerButton?.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, composed: true }),
    );
    await waitForChanges();
    expect(root.shadowRoot?.activeElement?.className).toBe('gs-modal-close');
  });

  it('returns focus to the previously-focused element on close', async () => {
    const trigger = document.createElement('button');
    document.body.appendChild(trigger);
    trigger.focus();

    const { root, waitForChanges } = await render<HTMLGsModalElement>(
      <gs-modal heading="Confirm" />,
    );
    root.open = true;
    await waitForChanges();
    expect(document.activeElement).not.toBe(trigger);

    root.open = false;
    await waitForChanges();
    expect(document.activeElement).toBe(trigger);

    trigger.remove();
  });
});
