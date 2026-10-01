import { render, describe, it, expect } from '@stencil/vitest';

describe('gs-confirm-modal', () => {
  it('renders nothing while closed', async () => {
    const { root } = await render<HTMLGsConfirmModalElement>(<gs-confirm-modal heading="Hidden" />);
    expect(root.shadowRoot?.querySelector('.gs-cm-dialog')).toBeNull();
  });

  it('defaults to the delete variant: shows Cancel + Delete', async () => {
    const { root } = await render<HTMLGsConfirmModalElement>(
      <gs-confirm-modal open heading="Delete Port Call" />,
    );
    const buttons = root.shadowRoot?.querySelectorAll('gs-button');
    expect(buttons?.length).toBe(2);
    expect(buttons?.[0].textContent?.trim()).toBe('Cancel');
    expect(buttons?.[1].textContent?.trim()).toBe('Delete');
    expect(buttons?.[1].getAttribute('variant')).toBe('danger');
  });

  it('success variant shows only OK, no cancel', async () => {
    const { root } = await render<HTMLGsConfirmModalElement>(
      <gs-confirm-modal open variant="success" heading="Route Approved" />,
    );
    const buttons = root.shadowRoot?.querySelectorAll('gs-button');
    expect(buttons?.length).toBe(1);
    expect(buttons?.[0].textContent?.trim()).toBe('OK');
    expect(buttons?.[0].getAttribute('variant')).toBe('primary');
  });

  it("cancellation variant shows the remarks textarea, others don't", async () => {
    const { root } = await render<HTMLGsConfirmModalElement>(
      <gs-confirm-modal open variant="cancellation" heading="Cancel?" />,
    );
    expect(root.shadowRoot?.querySelector('.gs-cm-remarks')).not.toBeNull();

    const { root: deleteRoot } = await render<HTMLGsConfirmModalElement>(
      <gs-confirm-modal open variant="delete" heading="Delete?" />,
    );
    expect(deleteRoot.shadowRoot?.querySelector('.gs-cm-remarks')).toBeNull();
  });

  it('confirmLabel/cancelLabel override the variant defaults', async () => {
    const { root } = await render<HTMLGsConfirmModalElement>(
      <gs-confirm-modal open variant="delete" confirmLabel="Remove file" cancelLabel="Keep file" />,
    );
    const buttons = root.shadowRoot?.querySelectorAll('gs-button');
    expect(buttons?.[0].textContent?.trim()).toBe('Keep file');
    expect(buttons?.[1].textContent?.trim()).toBe('Remove file');
  });

  it('close button emits gsClose', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsConfirmModalElement>(
      <gs-confirm-modal open heading="Delete?" />,
    );
    const closeSpy = spyOnEvent('gsClose');
    root.shadowRoot?.querySelector<HTMLButtonElement>('.gs-cm-close')?.click();
    await waitForChanges();
    expect(closeSpy.length).toBe(1);
  });

  it('confirm button emits gsConfirm with the remarks text (cancellation variant)', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsConfirmModalElement>(
      <gs-confirm-modal open variant="cancellation" heading="Cancel?" />,
    );
    const confirmSpy = spyOnEvent('gsConfirm');
    const textarea = root.shadowRoot?.querySelector<HTMLTextAreaElement>('.gs-cm-remarks-textarea');
    textarea!.value = 'Vessel delayed';
    textarea?.dispatchEvent(new Event('input', { bubbles: true }));
    await waitForChanges();

    root.shadowRoot
      ?.querySelectorAll('gs-button')[1]
      .dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await waitForChanges();

    expect(confirmSpy.length).toBe(1);
    expect(confirmSpy.lastEvent?.detail).toEqual({ remarks: 'Vessel delayed' });
  });

  it('maskClosable defaults to false', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsConfirmModalElement>(
      <gs-confirm-modal open heading="Delete?" />,
    );
    const closeSpy = spyOnEvent('gsClose');
    root.shadowRoot
      ?.querySelector<HTMLDivElement>('.gs-cm-overlay')
      ?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await waitForChanges();
    expect(closeSpy.length).toBe(0);
  });
});
