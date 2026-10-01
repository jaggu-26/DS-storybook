import { render, describe, it, expect } from '@stencil/vitest';

const escKey = () => new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true });

describe('gs-slideout (browser)', () => {
  // See the equivalent note in gs-modal.test.tsx: the
  // `:host(:not(:has([slot="footer"])))` empty-slot-hiding rule is visually
  // confirmed correct in real Chrome via Storybook, but doesn't evaluate
  // reliably inside this Playwright-driven test harness.
  it('always renders the footer container, letting CSS decide visibility', async () => {
    const { root } = await render<HTMLGsSlideoutElement>(<gs-slideout open heading="No footer" />);
    expect(root.shadowRoot?.querySelector('.gs-so-footer')).not.toBeNull();
  });

  it('emits gsClose on Escape when closable (default)', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsSlideoutElement>(
      <gs-slideout open heading="Panel" />,
    );
    const closeSpy = spyOnEvent('gsClose');
    root.shadowRoot?.querySelector('.gs-so-close')?.dispatchEvent(escKey());
    await waitForChanges();
    expect(closeSpy.length).toBe(1);
  });

  it('ignores Escape when closable=false', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsSlideoutElement>(
      <gs-slideout open heading="Mandatory" closable={false} />,
    );
    const closeSpy = spyOnEvent('gsClose');
    root.shadowRoot?.querySelector('.gs-so-panel')?.dispatchEvent(escKey());
    await waitForChanges();
    expect(closeSpy.length).toBe(0);
  });

  it('moves focus to the first focusable element on open', async () => {
    const { root, waitForChanges } = await render<HTMLGsSlideoutElement>(
      <gs-slideout heading="Panel">
        <input />
      </gs-slideout>,
    );
    root.open = true;
    await waitForChanges();
    expect(root.shadowRoot?.activeElement?.className).toBe('gs-so-close');
  });

  it('traps Tab through a slotted <gs-button>, which owns its own shadow root', async () => {
    const { root, waitForChanges } = await render<HTMLGsSlideoutElement>(
      <gs-slideout open heading="Panel">
        <gs-button slot="footer">Save</gs-button>
      </gs-slideout>,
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
    expect(root.shadowRoot?.activeElement?.className).toBe('gs-so-close');
  });

  it('returns focus to the previously-focused element on close', async () => {
    const trigger = document.createElement('button');
    document.body.appendChild(trigger);
    trigger.focus();

    const { root, waitForChanges } = await render<HTMLGsSlideoutElement>(
      <gs-slideout heading="Panel" />,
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
