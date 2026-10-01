import { render, describe, it, expect } from '@stencil/vitest';

describe('gs-text-field (browser)', () => {
  it('shows a visible focus ring via keyboard focus', async () => {
    const { root } = await render<HTMLGsTextFieldElement>(<gs-text-field label="Email" />);
    const input = root.shadowRoot?.querySelector<HTMLInputElement>('input');
    input?.focus();
    expect(input?.matches(':focus-visible')).toBe(true);
  });

  it('clicking the label focuses the input', async () => {
    const { root } = await render<HTMLGsTextFieldElement>(<gs-text-field label="Email" />);
    const label = root.shadowRoot?.querySelector<HTMLLabelElement>('label');
    const input = root.shadowRoot?.querySelector<HTMLInputElement>('input');
    label?.click();
    expect(root.shadowRoot?.activeElement).toBe(input);
  });

  it('a disabled input cannot receive focus', async () => {
    const { root } = await render<HTMLGsTextFieldElement>(<gs-text-field disabled />);
    const input = root.shadowRoot?.querySelector<HTMLInputElement>('input');
    input?.focus();
    expect(root.shadowRoot?.activeElement).not.toBe(input);
  });

  it('real typing updates the value and fires gsInput per keystroke', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsTextFieldElement>(
      <gs-text-field />,
    );
    const inputSpy = spyOnEvent('gsInput');
    const input = root.shadowRoot!.querySelector<HTMLInputElement>('input')!;

    input.focus();
    for (const char of 'hi') {
      input.value += char;
      input.dispatchEvent(new InputEvent('input', { bubbles: true }));
    }
    await waitForChanges();

    expect(root.value).toBe('hi');
    expect(inputSpy.length).toBe(2);
  });
});
