import { render, describe, it, expect } from '@stencil/vitest';

describe('gs-modal', () => {
  it('renders nothing while closed', async () => {
    const { root } = await render<HTMLGsModalElement>(
      <gs-modal heading="Hidden">
        <p>Body</p>
      </gs-modal>,
    );
    expect(root.shadowRoot?.querySelector('.gs-modal')).toBeNull();
  });

  it('renders a labelled dialog when open', async () => {
    const { root } = await render<HTMLGsModalElement>(
      <gs-modal open heading="Add User">
        <p>Body</p>
      </gs-modal>,
    );
    const dialog = root.shadowRoot?.querySelector('.gs-modal');
    expect(dialog?.getAttribute('role')).toBe('dialog');
    expect(dialog?.getAttribute('aria-modal')).toBe('true');
    expect(dialog?.getAttribute('aria-labelledby')).not.toBeNull();
    expect(root.shadowRoot?.querySelector('.gs-modal-title')?.textContent).toBe('Add User');
  });

  it('defaults size to md', async () => {
    const { root } = await render<HTMLGsModalElement>(<gs-modal open />);
    expect(root.getAttribute('size')).toBe('md');
  });

  it('close button emits gsClose', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsModalElement>(
      <gs-modal open heading="Confirm" />,
    );
    const closeSpy = spyOnEvent('gsClose');
    root.shadowRoot?.querySelector<HTMLButtonElement>('.gs-modal-close')?.click();
    await waitForChanges();
    expect(closeSpy.length).toBe(1);
  });

  it('hides the close button when closable=false', async () => {
    const { root } = await render<HTMLGsModalElement>(
      <gs-modal open heading="Mandatory" closable={false} />,
    );
    expect(root.shadowRoot?.querySelector('.gs-modal-close')).toBeNull();
  });

  it('backdrop click emits gsClose when maskClosable (default)', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsModalElement>(
      <gs-modal open heading="Confirm" />,
    );
    const closeSpy = spyOnEvent('gsClose');
    const overlay = root.shadowRoot?.querySelector<HTMLDivElement>('.gs-modal-overlay');
    overlay?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await waitForChanges();
    expect(closeSpy.length).toBe(1);
  });

  it('backdrop click is ignored when maskClosable=false', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsModalElement>(
      <gs-modal open heading="Confirm" maskClosable={false} />,
    );
    const closeSpy = spyOnEvent('gsClose');
    const overlay = root.shadowRoot?.querySelector<HTMLDivElement>('.gs-modal-overlay');
    overlay?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await waitForChanges();
    expect(closeSpy.length).toBe(0);
  });

  it('renders a header even without a heading, as long as closable', async () => {
    const { root } = await render<HTMLGsModalElement>(<gs-modal open />);
    expect(root.shadowRoot?.querySelector('.gs-modal-header')).not.toBeNull();
    expect(root.shadowRoot?.querySelector('.gs-modal-title')).toBeNull();
  });
});
