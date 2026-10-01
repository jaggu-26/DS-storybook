import { render, describe, it, expect } from '@stencil/vitest';

describe('gs-text-field', () => {
  it('renders a label wired to the input via htmlFor/id', async () => {
    const { root } = await render<HTMLGsTextFieldElement>(<gs-text-field label="Email address" />);
    const label = root.shadowRoot?.querySelector('label');
    const input = root.shadowRoot?.querySelector('input');
    expect(label?.textContent).toBe('Email address');
    expect(label?.getAttribute('for')).toBe(input?.id);
  });

  it('renders a required marker only when required', async () => {
    const { root: withReq } = await render<HTMLGsTextFieldElement>(
      <gs-text-field label="Name" required />,
    );
    expect(withReq.shadowRoot?.querySelector('.gs-tf-required')).not.toBeNull();

    const { root: withoutReq } = await render<HTMLGsTextFieldElement>(
      <gs-text-field label="Name" />,
    );
    expect(withoutReq.shadowRoot?.querySelector('.gs-tf-required')).toBeNull();
  });

  it('passes placeholder, type, and name through to the input', async () => {
    const { root } = await render<HTMLGsTextFieldElement>(
      <gs-text-field placeholder="you@example.com" type="email" name="email" />,
    );
    const input = root.shadowRoot?.querySelector('input');
    expect(input?.placeholder).toBe('you@example.com');
    expect(input?.type).toBe('email');
    expect(input?.name).toBe('email');
  });

  it('updates value and emits gsInput on every keystroke', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsTextFieldElement>(
      <gs-text-field />,
    );
    const inputSpy = spyOnEvent('gsInput');
    const input = root.shadowRoot!.querySelector<HTMLInputElement>('input')!;

    input.value = 'hello';
    input.dispatchEvent(new Event('input'));
    await waitForChanges();

    expect(root.value).toBe('hello');
    expect(inputSpy.length).toBe(1);
    expect(inputSpy.lastEvent?.detail).toEqual({ value: 'hello' });
  });

  it('emits gsChange on native change', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsTextFieldElement>(
      <gs-text-field />,
    );
    const changeSpy = spyOnEvent('gsChange');
    const input = root.shadowRoot!.querySelector<HTMLInputElement>('input')!;

    input.value = 'committed';
    input.dispatchEvent(new Event('change'));
    await waitForChanges();

    expect(changeSpy.length).toBe(1);
    expect(changeSpy.lastEvent?.detail).toEqual({ value: 'committed' });
  });

  it('marks the box as filled once it has a value', async () => {
    const { root } = await render<HTMLGsTextFieldElement>(<gs-text-field value="Jane Doe" />);
    expect(root.shadowRoot?.querySelector('.gs-tf-box.is-filled')).not.toBeNull();
  });

  it('reflects size and status as host attributes', async () => {
    const { root } = await render<HTMLGsTextFieldElement>(
      <gs-text-field size="sm" status="error" />,
    );
    expect(root.getAttribute('size')).toBe('sm');
    expect(root.getAttribute('status')).toBe('error');
  });

  it('sets aria-invalid and an alert role on help text when status is error', async () => {
    const { root } = await render<HTMLGsTextFieldElement>(
      <gs-text-field status="error" helpText="Please enter a valid email" />,
    );
    const input = root.shadowRoot?.querySelector('input');
    const help = root.shadowRoot?.querySelector('.gs-tf-help');
    expect(input?.getAttribute('aria-invalid')).toBe('true');
    expect(input?.getAttribute('aria-describedby')).toBe(help?.id);
    expect(help?.getAttribute('role')).toBe('alert');
    expect(help?.classList.contains('is-error')).toBe(true);
  });

  it('renders success help text without an alert role', async () => {
    const { root } = await render<HTMLGsTextFieldElement>(
      <gs-text-field status="success" helpText="Username is available" />,
    );
    const help = root.shadowRoot?.querySelector('.gs-tf-help');
    expect(help?.classList.contains('is-success')).toBe(true);
    expect(help?.hasAttribute('role')).toBe(false);
  });

  it('does not set aria-invalid when status is default', async () => {
    const { root } = await render<HTMLGsTextFieldElement>(<gs-text-field />);
    const input = root.shadowRoot?.querySelector('input');
    expect(input?.hasAttribute('aria-invalid')).toBe(false);
  });

  it('reflects disabled and applies it to the native input', async () => {
    const { root } = await render<HTMLGsTextFieldElement>(<gs-text-field disabled />);
    expect(root.hasAttribute('disabled')).toBe(true);
    expect(root.shadowRoot?.querySelector('input')?.disabled).toBe(true);
  });

  it('passes readonly through to the native input', async () => {
    const { root } = await render<HTMLGsTextFieldElement>(<gs-text-field readOnly />);
    expect(root.shadowRoot?.querySelector('input')?.readOnly).toBe(true);
  });

  it('renders a textarea instead of an input when multiline', async () => {
    const { root } = await render<HTMLGsTextFieldElement>(<gs-text-field multiline rows={5} />);
    const textarea = root.shadowRoot?.querySelector('textarea');
    expect(textarea).not.toBeNull();
    expect(textarea?.getAttribute('rows')).toBe('5');
    expect(root.shadowRoot?.querySelector('input')).toBeNull();
  });

  it('renders addon-before and addon-after chips wrapping the box', async () => {
    const { root } = await render<HTMLGsTextFieldElement>(
      <gs-text-field addonBefore="https://" addonAfter=".com" />,
    );
    const wrap = root.shadowRoot?.querySelector('.gs-tf-addon-wrap');
    expect(wrap).not.toBeNull();
    expect(wrap?.querySelector('.gs-tf-addon-before')?.textContent).toBe('https://');
    expect(wrap?.querySelector('.gs-tf-addon-after')?.textContent).toBe('.com');
  });

  it('projects prefix and suffix icon slots', async () => {
    const { root } = await render<HTMLGsTextFieldElement>(
      <gs-text-field>
        <span slot="prefix">search</span>
        <span slot="suffix">eye</span>
      </gs-text-field>,
    );
    expect(root.querySelector('[slot="prefix"]')?.textContent).toBe('search');
    expect(root.querySelector('[slot="suffix"]')?.textContent).toBe('eye');
  });
});
