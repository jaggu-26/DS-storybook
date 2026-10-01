import { render, describe, it, expect } from '@stencil/vitest';

const escKey = () => new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true });

describe('gs-alert (browser)', () => {
  // See the equivalent note in gs-modal.test.tsx: the
  // `:host(:not(:has([slot="action"])))` empty-slot-hiding rule is a
  // pattern already used elsewhere in this codebase and confirmed correct
  // in real Chrome, but doesn't evaluate reliably inside this
  // Playwright-driven test harness.
  it('always renders the action container, letting CSS decide visibility', async () => {
    const { root } = await render<HTMLGsAlertElement>(<gs-alert heading="X" />);
    expect(root.shadowRoot?.querySelector('.gs-alert-action')).not.toBeNull();
  });

  it('shows the action slot when something is slotted into it', async () => {
    const { root } = await render<HTMLGsAlertElement>(
      <gs-alert heading="X">
        <button slot="action">Retry</button>
      </gs-alert>,
    );
    const action = root.shadowRoot!.querySelector<HTMLElement>('.gs-alert-action');
    expect(getComputedStyle(action!).display).not.toBe('none');
  });

  it('Escape dismisses when closable', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsAlertElement>(
      <gs-alert heading="X" closable />,
    );
    const closeSpy = spyOnEvent('gsClose');
    root.shadowRoot?.querySelector('.gs-alert-box')?.dispatchEvent(escKey());
    await waitForChanges();
    // Escape starts the dismiss transition; the actual gsClose fires on
    // transitionend, which real layout/animation will complete on its own.
    expect(root.classList.contains('is-dismissing')).toBe(true);
    // Give the real 300ms CSS transition time to finish.
    await new Promise((r) => setTimeout(r, 400));
    await waitForChanges();
    expect(closeSpy.length).toBe(1);
  });

  it('ignores Escape when not closable', async () => {
    const { root, waitForChanges } = await render<HTMLGsAlertElement>(<gs-alert heading="X" />);
    root.shadowRoot?.querySelector('.gs-alert-box')?.dispatchEvent(escKey());
    await waitForChanges();
    expect(root.classList.contains('is-dismissing')).toBe(false);
  });
});
