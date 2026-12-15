import { Component, Prop, State, Event, EventEmitter, Watch, Element, Host } from '@stencil/core';
import { Chart } from 'chart.js';
import {
  ensureChartJsRegistered,
  readCssVar,
  verticalOpacityGradient,
  createChartSafely,
  canUseChartJs,
  createCategoryHoverBandPlugin,
} from '../../utils/chart-setup';
import {
  renderDragHandle,
  renderAiInsightButton,
  renderDeleteButton,
  renderTrendPopover,
  renderDeleteConfirm,
  renderChartEmptyState,
  computeSimpleTrend,
  type GSChartTrendInsight,
} from '../../utils/chart-chrome';

export type GSWarrantyCondition = 'laden' | 'ballast';
export type GSWarrantyViewMode = 'month' | 'voyage';

export interface GSWarrantyBreachPoint {
  /** X-axis category — a month name under `viewMode="month"`, a voyage id/label under `"voyage"`. */
  label: string;
  condition: GSWarrantyCondition;
  speedBreach: number;
  consumptionBreach: number;
}

/**
 * Grouped bar chart of warranty-breach counts (speed vs consumption) per
 * month or voyage, split by load condition — ported from the vessel
 * analytics "Warranty Breach" card.
 */
@Component({
  tag: 'gs-chart-warranty-breach',
  styleUrl: 'gs-chart-warranty-breach.css',
  shadow: true,
})
export class GsChartWarrantyBreach {
  @Element() el!: HTMLElement;

  private canvasEl?: HTMLCanvasElement;
  private chart?: Chart;
  private chartFailed = false;

  /** Full dataset across both load conditions — the component filters by `condition` itself. */
  @Prop() data: GSWarrantyBreachPoint[] = [];

  /** Which load condition's series is plotted. Mutable — toggled by the Laden/Ballast pills. */
  @Prop({ mutable: true, reflect: true }) condition: GSWarrantyCondition = 'laden';

  /** Purely a display toggle — re-bucketing by voyage vs month is the data provider's job (pass different `data` for each mode). */
  @Prop({ mutable: true }) viewMode: GSWarrantyViewMode = 'month';

  @Prop() heading = 'Warranty Breach';
  @Prop() subheading = 'Warranty Breach — Monthly breach count';

  /** Canvas height in px — matches the reference dashboard's ~264px plot area. */
  @Prop() height = 264;

  /** Heading shown in the empty state when the active condition has no rows. */
  @Prop() emptyTitle = 'No breach data yet';
  /** Description shown in the empty state when the active condition has no rows. */
  @Prop() emptyDescription =
    'Once speed and consumption readings come in for this period, warranty breach counts will appear here.';

  @Event() gsConditionChange!: EventEmitter<{ condition: GSWarrantyCondition }>;
  @Event() gsViewModeChange!: EventEmitter<{ viewMode: GSWarrantyViewMode }>;
  /** Fired after the user confirms deletion in the "Delete Chart?" modal — the host is responsible for actually removing the card. */
  @Event() gsDelete!: EventEmitter<void>;
  /** Fired when a drag initiated from the drag handle begins/ends — pair with a parent grid to implement reordering. */
  @Event() gsDragStart!: EventEmitter<void>;
  @Event() gsDragEnd!: EventEmitter<void>;

  @State() private showTrend = false;
  @State() private showDeleteConfirm = false;
  @State() private dragEnabled = false;

  private get filteredRows() {
    return this.data.filter((d) => d.condition === this.condition);
  }

  private get hasData() {
    return this.filteredRows.length > 0;
  }

  private get trendInsight(): GSChartTrendInsight {
    const rows = this.filteredRows;
    const totals = rows.map((r) => r.speedBreach + r.consumptionBreach);
    const { direction, change } = computeSimpleTrend(totals);
    return {
      heading: `${rows.length || 6}-month trend data available`,
      direction,
      change,
      bullets: [
        { icon: 'bar', text: 'No significant anomalies detected in this period' },
        { icon: 'ring', text: 'Continue monitoring this metric on a monthly cadence' },
      ],
      tags: ['monitoring', 'trend'],
    };
  }

  private handleHandlePointerDown = () => {
    this.dragEnabled = true;
  };

  private handleHandlePointerUp = () => {
    this.dragEnabled = false;
  };

  private handleDragStart = () => {
    this.gsDragStart.emit();
  };

  private handleDragEnd = () => {
    this.dragEnabled = false;
    this.gsDragEnd.emit();
  };

  private setCondition = (next: GSWarrantyCondition) => {
    if (this.condition === next) return;
    this.condition = next;
    this.gsConditionChange.emit({ condition: next });
  };

  private setViewMode = (next: GSWarrantyViewMode) => {
    if (this.viewMode === next) return;
    this.viewMode = next;
    this.gsViewModeChange.emit({ viewMode: next });
  };

  @Watch('data')
  @Watch('condition')
  handleDataChange() {
    if (!this.hasData) {
      this.chart?.destroy();
      this.chart = undefined;
      return;
    }
    this.renderChart();
  }

  componentDidLoad() {
    ensureChartJsRegistered();
    this.renderChart();
  }

  componentDidRender() {
    // Canvas is only mounted once hasData is true — if data arrived after a
    // render where the empty state was shown, create the chart now that the
    // canvas ref exists.
    if (!this.chart && !this.chartFailed && this.hasData) {
      this.renderChart();
    }
  }

  disconnectedCallback() {
    this.chart?.destroy();
    this.chart = undefined;
  }

  private renderChart() {
    ensureChartJsRegistered();
    if (!this.canvasEl || typeof this.canvasEl.getContext !== 'function' || !canUseChartJs())
      return;
    const ctx = this.canvasEl.getContext('2d');
    if (!ctx) return;

    const rows = this.filteredRows;
    const labels = rows.map((r) => r.label);
    const speedData = rows.map((r) => r.speedBreach);
    const consumptionData = rows.map((r) => r.consumptionBreach);

    if (this.chart) {
      this.chart.data.labels = labels;
      this.chart.data.datasets[0].data = speedData;
      this.chart.data.datasets[1].data = consumptionData;
      this.chart.update();
      return;
    }

    const speedColor = readCssVar(this.el, '--chart-wb-speed', '#1752fe');
    const consumptionColor = readCssVar(this.el, '--chart-wb-consumption', '#9db8ff');
    const textColor = readCssVar(this.el, '--chart-axis-text', '#64748b');
    const gridColor = readCssVar(this.el, '--chart-grid-line', '#eef2f6');
    const tooltipBg = readCssVar(this.el, '--chart-tooltip-bg', '#0f1b35');

    this.chart = createChartSafely(ctx, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Speed Breach',
            data: speedData,
            backgroundColor: verticalOpacityGradient(speedColor),
            borderRadius: { topLeft: 6, topRight: 6, bottomLeft: 0, bottomRight: 0 },
            maxBarThickness: 40,
            // categoryPercentage/barPercentage ratios match the reference's
            // sampled pixels exactly: a 38px bar, 4px gap between the two
            // series, and a wider gap between each category's bar pair —
            // see createCategoryHoverBandPlugin's doc comment for how that
            // same category band is reused for the hover highlight.
            categoryPercentage: 0.78,
            barPercentage: 0.95,
          },
          {
            label: 'Consumption Breach',
            data: consumptionData,
            backgroundColor: verticalOpacityGradient(consumptionColor),
            borderRadius: { topLeft: 6, topRight: 6, bottomLeft: 0, bottomRight: 0 },
            maxBarThickness: 40,
            categoryPercentage: 0.78,
            barPercentage: 0.95,
          },
        ],
      },
      plugins: [createCategoryHoverBandPlugin()],
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: textColor, font: { size: 11 } },
          },
          y: {
            beginAtZero: true,
            grid: { color: gridColor },
            ticks: { color: textColor, font: { size: 11 } },
            title: { display: true, text: 'Breaches', color: textColor, font: { size: 11 } },
          },
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: tooltipBg,
            padding: 10,
            titleFont: { size: 12, weight: 'bold' },
            bodyFont: { size: 12 },
            cornerRadius: 6,
            displayColors: true,
          },
        },
      },
    });
    if (!this.chart) this.chartFailed = true;
  }

  render() {
    return (
      <Host>
        <div
          class="gs-chart-card"
          part="card"
          draggable={this.dragEnabled}
          onDragStart={this.handleDragStart}
          onDragEnd={this.handleDragEnd}
        >
          <div class="gs-chart-header" part="header">
            <span
              onPointerDown={this.handleHandlePointerDown}
              onPointerUp={this.handleHandlePointerUp}
            >
              {renderDragHandle()}
            </span>
            <div class="gs-chart-title-group">
              <h3 class="gs-chart-title">{this.heading}</h3>
              <p class="gs-chart-subtitle">{this.subheading}</p>
            </div>
            <div class="gs-chart-viewmode" role="group" aria-label="View mode">
              <button
                type="button"
                aria-pressed={this.viewMode === 'month'}
                class={{ 'is-active': this.viewMode === 'month' }}
                onClick={() => this.setViewMode('month')}
              >
                Month
              </button>
              <span class="gs-chart-viewmode-sep">|</span>
              <button
                type="button"
                aria-pressed={this.viewMode === 'voyage'}
                class={{ 'is-active': this.viewMode === 'voyage' }}
                onClick={() => this.setViewMode('voyage')}
              >
                Voyage
              </button>
            </div>
            <div class="gs-chart-header-icons" part="header-icons">
              {renderAiInsightButton(() => (this.showTrend = !this.showTrend))}
              {renderDeleteButton(() => (this.showDeleteConfirm = true))}
              <slot name="actions"></slot>
              {this.showTrend &&
                renderTrendPopover(this.heading, this.trendInsight, () => (this.showTrend = false))}
            </div>
          </div>

          <div class="gs-chart-controls" part="controls">
            <div class="gs-chart-toggle" role="group" aria-label="Load condition">
              <button
                type="button"
                aria-pressed={this.condition === 'laden'}
                class={{ 'is-active': this.condition === 'laden' }}
                onClick={() => this.setCondition('laden')}
              >
                Laden
              </button>
              <button
                type="button"
                aria-pressed={this.condition === 'ballast'}
                class={{ 'is-active': this.condition === 'ballast' }}
                onClick={() => this.setCondition('ballast')}
              >
                Ballast
              </button>
            </div>
            {this.hasData && (
              <div class="gs-chart-legend" part="legend">
                <span class="gs-chart-legend-item">
                  <span class="gs-chart-legend-dot gs-chart-legend-dot--speed"></span>
                  Speed Breach
                </span>
                <span class="gs-chart-legend-item">
                  <span class="gs-chart-legend-dot gs-chart-legend-dot--consumption"></span>
                  Consumption Breach
                </span>
              </div>
            )}
          </div>

          <div class="gs-chart-canvas-wrap" style={{ height: `${this.height}px` }}>
            {this.hasData ? (
              <canvas ref={(el) => (this.canvasEl = el)}></canvas>
            ) : (
              renderChartEmptyState('bar', this.emptyTitle, this.emptyDescription)
            )}
          </div>
        </div>
        {this.showDeleteConfirm &&
          renderDeleteConfirm(
            this.heading,
            () => (this.showDeleteConfirm = false),
            () => {
              this.showDeleteConfirm = false;
              this.gsDelete.emit();
            },
          )}
      </Host>
    );
  }
}
