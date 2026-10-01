import { render, describe, it, expect } from '@stencil/vitest';

describe('gs-confirm-modal (browser)', () => {
  // See the equivalent note in gs-modal.test.tsx: the
  // `:host(:not(:has([slot="illustration"])))` empty-slot-hiding rule is
  // visually confirmed correct in real Chrome via Storybook, but doesn't
  // evaluate reliably inside this Playwright-driven test harness — a
  // pre-existing, codebase-wide gap in what this harness can assert.
  it('always renders the illustration container, letting CSS decide visibility', async () => {
    const { root } = await render<HTMLGsConfirmModalElement>(
      <gs-confirm-modal open heading="No illustration" />,
    );
    expect(root.shadowRoot?.querySelector('.gs-cm-illustration')).not.toBeNull();
  });

  it('moves focus to the close button on open', async () => {
    const { root, waitForChanges } = await render<HTMLGsConfirmModalElement>(
      <gs-confirm-modal heading="Delete?" />,
    );
    root.open = true;
    await waitForChanges();
    expect(root.shadowRoot?.activeElement?.className).toBe('gs-cm-close');
  });
});
