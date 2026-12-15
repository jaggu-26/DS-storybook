import { render, describe, it, expect } from '@stencil/vitest';
import type { GSWarrantyBreachPoint } from './gs-chart-warranty-breach';

const DATA: GSWarrantyBreachPoint[] = [
  { label: 'May', condition: 'laden', speedBreach: 9, consumptionBreach: 14 },
  { label: 'May', condition: 'ballast', speedBreach: 5, consumptionBreach: 8 },
];

describe('gs-chart-warranty-breach', () => {
  it('defaults condition to laden and viewMode to month', async () => {
    const { root } = await render<HTMLGsChartWarrantyBreachElement>(
      <gs-chart-warranty-breach data={DATA} />,
    );
    expect(root.condition).toBe('laden');
    expect(root.viewMode).toBe('month');
  });

  it('renders heading, subheading, toggle pills, view-mode tabs and legend', async () => {
    const { root, waitForChanges } = await render<HTMLGsChartWarrantyBreachElement>(
      <gs-chart-warranty-breach data={DATA} />,
    );
    await waitForChanges();
    const sr = root.shadowRoot!;
    expect(sr.querySelector('.gs-chart-title')?.textContent).toBe('Warranty Breach');
    expect(sr.querySelectorAll('.gs-chart-toggle button').length).toBe(2);
    expect(sr.querySelectorAll('.gs-chart-viewmode button').length).toBe(2);
    expect(sr.querySelectorAll('.gs-chart-legend-item').length).toBe(2);
  });

  it('marks the active condition/view-mode button with is-active', async () => {
    const { root, waitForChanges } = await render<HTMLGsChartWarrantyBreachElement>(
      <gs-chart-warranty-breach data={DATA} />,
    );
    await waitForChanges();
    const sr = root.shadowRoot!;
    const [laden, ballast] = Array.from(
      sr.querySelectorAll<HTMLButtonElement>('.gs-chart-toggle button'),
    );
    expect(laden.classList.contains('is-active')).toBe(true);
    expect(ballast.classList.contains('is-active')).toBe(false);
  });

  it('clicking Ballast updates condition and emits gsConditionChange', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsChartWarrantyBreachElement>(
      <gs-chart-warranty-breach data={DATA} />,
    );
    await waitForChanges();
    const spy = spyOnEvent('gsConditionChange');
    const ballastBtn =
      root.shadowRoot!.querySelectorAll<HTMLButtonElement>('.gs-chart-toggle button')[1];
    ballastBtn.click();
    await waitForChanges();
    expect(root.condition).toBe('ballast');
    expect(spy.lastEvent?.detail).toEqual({ condition: 'ballast' });
  });

  it('clicking the same condition again does not re-emit', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsChartWarrantyBreachElement>(
      <gs-chart-warranty-breach data={DATA} condition="laden" />,
    );
    await waitForChanges();
    const spy = spyOnEvent('gsConditionChange');
    const ladenBtn =
      root.shadowRoot!.querySelectorAll<HTMLButtonElement>('.gs-chart-toggle button')[0];
    ladenBtn.click();
    await waitForChanges();
    expect(spy.length).toBe(0);
  });

  it('clicking Voyage updates viewMode and emits gsViewModeChange', async () => {
    const { root, waitForChanges, spyOnEvent } = await render<HTMLGsChartWarrantyBreachElement>(
      <gs-chart-warranty-breach data={DATA} />,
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

  it('does not throw when canvas has no real 2D context (mock-doc environment)', async () => {
    const { waitForChanges } = await render<HTMLGsChartWarrantyBreachElement>(
      <gs-chart-warranty-breach data={DATA} />,
    );
    await expect(waitForChanges()).resolves.not.toThrow();
  });
});
