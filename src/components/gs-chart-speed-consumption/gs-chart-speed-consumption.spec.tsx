import { render, describe, it, expect } from '@stencil/vitest';
import type { GSSpeedConsumptionPoint } from './gs-chart-speed-consumption';

const LADEN: GSSpeedConsumptionPoint[] = [
  { speed: 10, fuel: 0.5 },
  { speed: 12, fuel: 0.9 },
];
const BALLAST: GSSpeedConsumptionPoint[] = [
  { speed: 10, fuel: 0.4 },
  { speed: 12, fuel: 0.7 },
];

describe('gs-chart-speed-consumption', () => {
  it('renders heading, subheading and 4 legend items (2 scatter + 2 regression)', async () => {
    const { root, waitForChanges } = await render<HTMLGsChartSpeedConsumptionElement>(
      <gs-chart-speed-consumption ladenPoints={LADEN} ballastPoints={BALLAST} />,
    );
    await waitForChanges();
    const sr = root.shadowRoot!;
    expect(sr.querySelector('.gs-chart-title')?.textContent).toBe('Speed and Consumption');
    expect(sr.querySelectorAll('.gs-chart-legend-item').length).toBe(4);
  });

  it('renders dot swatches for the scatter series and dashed-line swatches for regressions', async () => {
    const { root, waitForChanges } = await render<HTMLGsChartSpeedConsumptionElement>(
      <gs-chart-speed-consumption ladenPoints={LADEN} ballastPoints={BALLAST} />,
    );
    await waitForChanges();
    const sr = root.shadowRoot!;
    expect(sr.querySelectorAll('.gs-chart-legend-dot').length).toBe(2);
    expect(sr.querySelectorAll('.gs-chart-legend-line').length).toBe(2);
  });

  it('does not throw when canvas has no real 2D context (mock-doc environment)', async () => {
    const { waitForChanges } = await render<HTMLGsChartSpeedConsumptionElement>(
      <gs-chart-speed-consumption ladenPoints={LADEN} ballastPoints={BALLAST} />,
    );
    await expect(waitForChanges()).resolves.not.toThrow();
  });

  it('accepts empty datasets without throwing', async () => {
    const { waitForChanges } = await render<HTMLGsChartSpeedConsumptionElement>(
      <gs-chart-speed-consumption />,
    );
    await expect(waitForChanges()).resolves.not.toThrow();
  });
});
