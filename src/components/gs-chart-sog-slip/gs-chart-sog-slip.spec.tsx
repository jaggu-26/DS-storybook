import { render, describe, it, expect } from '@stencil/vitest';
import type { GSSogSlipPoint } from './gs-chart-sog-slip';

const DATA: GSSogSlipPoint[] = [
  { label: 'Jan', condition: 'laden', slip: 2, slipAvg: 2.2, sog: 12.3 },
  { label: 'Jan', condition: 'ballast', slip: 3, slipAvg: 3.1, sog: 12.9 },
];

describe('gs-chart-sog-slip', () => {
  it('defaults condition to laden and viewMode to month', async () => {
    const { root } = await render<HTMLGsChartSogSlipElement>(<gs-chart-sog-slip data={DATA} />);
    expect(root.condition).toBe('laden');
    expect(root.viewMode).toBe('month');
  });

  it('renders heading, toggle pills, view-mode tabs and 3 legend items', async () => {
    const { root, waitForChanges } = await render<HTMLGsChartSogSlipElement>(
      <gs-chart-sog-slip data={DATA} />,
    );
    await waitForChanges();
    const sr = root.shadowRoot!;
    expect(sr.querySelector('.gs-chart-title')?.textContent).toBe('SOG and Slip');
    expect(sr.querySelectorAll('.gs-chart-toggle button').length).toBe(2);
    expect(sr.querySelectorAll('.gs-chart-viewmode button').length).toBe(2);
    expect(sr.querySelectorAll('.gs-chart-legend-item').length).toBe(3);
  });

  it('legend labels reflect the active condition, title-cased', async () => {
    const { root, waitForChanges } = await render<HTMLGsChartSogSlipElement>(
      <gs-chart-sog-slip data={DATA} />,
    );
    await waitForChanges();
    const items = root.shadowRoot!.querySelectorAll('.gs-chart-legend-item');
    expect(items[0].textContent?.trim()).toBe('Laden Slip %');
    expect(items[2].textContent?.trim()).toBe('Laden SOG');
  });

  it('toggling to Ballast updates legend labels and emits gsConditionChange', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsChartSogSlipElement>(
      <gs-chart-sog-slip data={DATA} />,
    );
    await waitForChanges();
    const spy = spyOnEvent('gsConditionChange');
    const ballastBtn =
      root.shadowRoot!.querySelectorAll<HTMLButtonElement>('.gs-chart-toggle button')[1];
    ballastBtn.click();
    await waitForChanges();
    expect(root.condition).toBe('ballast');
    expect(spy.lastEvent?.detail).toEqual({ condition: 'ballast' });
    const items = root.shadowRoot!.querySelectorAll('.gs-chart-legend-item');
    expect(items[0].textContent?.trim()).toBe('Ballast Slip %');
  });

  it('clicking Voyage updates viewMode and emits gsViewModeChange', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsChartSogSlipElement>(
      <gs-chart-sog-slip data={DATA} />,
    );
    await waitForChanges();
    const spy = spyOnEvent('gsViewModeChange');
    const voyageBtn = root.shadowRoot!.querySelectorAll<HTMLButtonElement>(
      '.gs-chart-viewmode button',
    )[1];
    voyageBtn.click();
    await waitForChanges();
    expect(root.viewMode).toBe('voyage');
    expect(spy.lastEvent?.detail).toEqual({ viewMode: 'voyage' });
  });
});
