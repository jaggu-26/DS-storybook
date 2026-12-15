import { render, describe, it, expect } from '@stencil/vitest';
import type { GSWarrantyBreachPoint } from './gs-chart-warranty-breach';

const DATA: GSWarrantyBreachPoint[] = [
  { label: 'May', condition: 'laden', speedBreach: 9, consumptionBreach: 14 },
  { label: 'Jun', condition: 'laden', speedBreach: 23, consumptionBreach: 20 },
  { label: 'May', condition: 'ballast', speedBreach: 5, consumptionBreach: 8 },
  { label: 'Jun', condition: 'ballast', speedBreach: 12, consumptionBreach: 10 },
];

describe('gs-chart-warranty-breach (browser)', () => {
  it('draws a real Chart.js canvas with non-zero pixel dimensions', async () => {
    const { root, waitForChanges } = await render<HTMLGsChartWarrantyBreachElement>(
      <gs-chart-warranty-breach data={DATA} />,
    );
    await waitForChanges();
    const canvas = root.shadowRoot!.querySelector('canvas')!;
    expect(canvas).not.toBeNull();
    expect(canvas.getContext('2d')).not.toBeNull();
    expect(canvas.width).toBeGreaterThan(0);
    expect(canvas.height).toBeGreaterThan(0);
  });

  it('clicking Ballast re-renders the chart with the ballast series (no throw)', async () => {
    const { root, waitForChanges } = await render<HTMLGsChartWarrantyBreachElement>(
      <gs-chart-warranty-breach data={DATA} />,
    );
    await waitForChanges();
    const ballastBtn =
      root.shadowRoot!.querySelectorAll<HTMLButtonElement>('.gs-chart-toggle button')[1];
    ballastBtn.click();
    await waitForChanges();
    expect(root.condition).toBe('ballast');
    const canvas = root.shadowRoot!.querySelector('canvas')!;
    expect(canvas.getContext('2d')).not.toBeNull();
  });
});
