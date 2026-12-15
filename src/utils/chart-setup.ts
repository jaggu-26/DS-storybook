import {
  BarController,
  BarElement,
  CategoryScale,
  Chart,
  type ChartConfiguration,
  type Plugin,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  ScatterController,
  Tooltip,
} from 'chart.js';

let registered = false;

/**
 * Registers the Chart.js building blocks shared by every gs-chart-*
 * component. Chart.js v4 is tree-shakeable and requires explicit
 * registration — this runs once per page regardless of how many chart
 * components are instantiated. Chart.js's own legend plugin is deliberately
 * never registered: every gs-chart-* component renders its own HTML legend
 * so it can be styled with design tokens instead of canvas-drawn text.
 */
export function ensureChartJsRegistered(): void {
  if (registered) return;
  Chart.register(
    BarController,
    BarElement,
    LineController,
    LineElement,
    PointElement,
    ScatterController,
    CategoryScale,
    LinearScale,
    Tooltip,
  );
  // Canvas text doesn't inherit CSS font-family — Chart.js needs the font
  // set explicitly, once, as a global default so every gs-chart-* instance
  // (axis ticks, titles, tooltips) renders in Gilroy instead of its own
  // built-in sans-serif default.
  Chart.defaults.font.family = readCssVar(
    document.documentElement,
    '--gs-prim-font-primary',
    "'Gilroy', -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif",
  );
  registered = true;
}

/**
 * Chart.js's responsive-resize binding needs real layout APIs
 * (ResizeObserver, real `getBoundingClientRect`/`ownerDocument` chains)
 * that mock-doc's fake canvas doesn't provide — calling `getContext('2d')`
 * on it can return a non-null-but-non-functional stub, so checking for
 * `ResizeObserver` is the reliable way to detect "this is mock-doc, not a
 * real browser" rather than guessing at its DOM internals. Real browsers
 * (including the Playwright Chromium used for `.test.tsx` specs) all have
 * ResizeObserver, so this never affects genuine usage.
 */
export function canUseChartJs(): boolean {
  return typeof ResizeObserver !== 'undefined';
}

/**
 * Constructs a Chart.js instance, swallowing any error instead of letting it
 * crash the component — Chart.js's responsive-resize binding reaches into
 * real browser layout/ResizeObserver APIs that mock-doc's fake canvas can't
 * satisfy, so in that test environment this returns `undefined` rather than
 * throwing out of a Stencil render.
 */
export function createChartSafely(
  ctx: CanvasRenderingContext2D,
  config: ChartConfiguration,
): Chart | undefined {
  try {
    return new Chart(ctx, config);
  } catch {
    return undefined;
  }
}

/** Reads a CSS custom property off an element as a literal value Chart.js's canvas API can use (canvas fillStyle/strokeStyle do not resolve var() themselves). */
export function readCssVar(el: Element, name: string, fallback: string): string {
  const value = getComputedStyle(el).getPropertyValue(name).trim();
  return value || fallback;
}

function hexToRgba(hex: string, alpha: number): string {
  const n = hex.replace('#', '');
  const r = parseInt(n.substring(0, 2), 16);
  const g = parseInt(n.substring(2, 4), 16);
  const b = parseInt(n.substring(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/**
 * Full-height grey band drawn behind the hovered category, matching the
 * reference dashboard's grouped-bar hover affordance exactly (sampled from
 * its live DOM: `rgba(148, 163, 184, 0.18)`, spanning the whole category's
 * band width — not just the bar under the cursor). Chart.js's `index`
 * interaction mode already activates every element at the hovered category,
 * so this just needs to read that index back off `chart.getActiveElements()`
 * and paint behind the bars before they're drawn.
 */
export function createCategoryHoverBandPlugin(color = 'rgba(148, 163, 184, 0.18)'): Plugin<'bar'> {
  return {
    id: 'categoryHoverBand',
    beforeDatasetsDraw(chart) {
      const active = chart.getActiveElements();
      if (!active.length) return;
      const index = active[0].index;
      const xScale = chart.scales.x;
      const count = xScale.ticks.length;
      const center = xScale.getPixelForTick(index);
      const neighbor =
        count <= 1 ? undefined : xScale.getPixelForTick(index < count - 1 ? index + 1 : index - 1);
      const half = neighbor === undefined ? xScale.width / 2 : Math.abs(neighbor - center) / 2;
      const { top, bottom } = chart.chartArea;
      const { ctx } = chart;
      ctx.save();
      ctx.fillStyle = color;
      ctx.fillRect(center - half, top, half * 2, bottom - top);
      ctx.restore();
    },
  };
}

/**
 * Top-to-bottom opacity fade (full → 55%) for a bar dataset's
 * `backgroundColor` scriptable option — matches the reference dashboard's
 * bar fill exactly (it uses the identical gradient, just defined as an SVG
 * `<linearGradient>` rather than a canvas one). Falls back to the flat
 * colour during Chart.js's first layout pass, before `chartArea` exists.
 */
export function verticalOpacityGradient(hex: string) {
  return (context: { chart: Chart }): CanvasGradient | string => {
    const { chart } = context;
    const { ctx, chartArea } = chart;
    if (!chartArea) return hex;
    const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
    gradient.addColorStop(0, hexToRgba(hex, 1));
    gradient.addColorStop(1, hexToRgba(hex, 0.55));
    return gradient;
  };
}
