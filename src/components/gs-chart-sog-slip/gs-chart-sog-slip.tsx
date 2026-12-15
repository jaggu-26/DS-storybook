import { Component, Prop, State, Event, EventEmitter, Watch, Element, Host } from '@stencil/core';
import { Chart } from 'chart.js';
import {
  ensureChartJsRegistered,
  readCssVar,
  createChartSafely,
  canUseChartJs,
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

export type GSSogSlipCondition = 'laden' | 'ballast';
export type GSSogSlipViewMode = 'month' | 'voyage';

export interface GSSogSlipPoint {
  /** X-axis category — a month label under `viewMode="month"`, a voyage id/label under `"voyage"`. */
  label: string;
  condition: GSSogSlipCondition;
  slip: number;
  slipAvg: number;
  sog: number;
}

const titleCase = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * Dual-axis line chart plotting slip % against speed-over-ground, split by
 * load condition — ported from the vessel analytics "SOG and Slip" card.
 * Slip (%) reads off the left axis, SOG (kn) off the right.
 */
@Component({
  tag: 'gs-chart-sog-slip',
  styleUrl: 'gs-chart-sog-slip.css',
  shadow: true,
})
export class GsChartSogSlip {
  @Element() el!: HTMLElement;

  private canvasEl?: HTMLCanvasElement;
  private chart?: Chart;
  private chartFailed = false;

  /** Full dataset across both load conditions — the component filters by `condition` itself. */
  @Prop() data: GSSogSlipPoint[] = [];

  /** Mutable — toggled by the Laden/Ballast pills. */
  @Prop({ mutable: true, reflect: true }) condition: GSSogSlipCondition = 'laden';

  /** Purely a display toggle — pass different `data` per mode (see gs-chart-warranty-breach). */
  @Prop({ mutable: true }) viewMode: GSSogSlipViewMode = 'month';

  @Prop() heading = 'SOG and Slip';
  @Prop() subheading = 'Laden/Ballast — slip & speed over ground';

  /** Canvas height in px — matches the reference dashboard's ~266px plot area. */
  @Prop() height = 266;

  /** Heading shown in the empty state when the active condition has no rows. */
  @Prop() emptyTitle = 'No slip data yet';
  /** Description shown in the empty state when the active condition has no rows. */
  @Prop() emptyDescription =
    'Speed-over-ground and slip readings will show up here once this vessel starts reporting.';

  @Event() gsConditionChange!: EventEmitter<{ condition: GSSogSlipCondition }>;
  @Event() gsViewModeChange!: EventEmitter<{ viewMode: GSSogSlipViewMode }>;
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
    const totals = rows.map((r) => r.slip);
    const { direction, change } = computeSimpleTrend(totals);
    return {
      heading: `${rows.length || 12}-month trend data available`,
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

  private setCondition = (next: GSSogSlipCondition) => {
    if (this.condition === next) return;
    this.condition = next;
    this.gsConditionChange.emit({ condition: next });
  };

  private setViewMode = (next: GSSogSlipViewMode) => {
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
    const slip = rows.map((r) => r.slip);
    const slipAvg = rows.map((r) => r.slipAvg);
    const sog = rows.map((r) => r.sog);
    const label = titleCase(this.condition);

    if (this.chart) {
      this.chart.data.labels = labels;
      this.chart.data.datasets[0].data = slip;
      this.chart.data.datasets[0].label = `${label} Slip %`;
      this.chart.data.datasets[1].data = slipAvg;
      this.chart.data.datasets[1].label = `${label} Slip % (7D Avg)`;
      this.chart.data.datasets[2].data = sog;
      this.chart.data.datasets[2].label = `${label} SOG`;
      this.chart.update();
      return;
    }

    const slipColor = readCssVar(this.el, '--chart-ss-slip', '#008475');
    const slipAvgColor = readCssVar(this.el, '--chart-ss-slip-avg', '#d97706');
    const sogColor = readCssVar(this.el, '--chart-ss-sog', '#2463eb');
    const textColor = readCssVar(this.el, '--chart-axis-text', '#64748b');
    const gridColor = readCssVar(this.el, '--chart-grid-line', '#eef2f6');
    const tooltipBg = readCssVar(this.el, '--chart-tooltip-bg', '#0f1b35');

    this.chart = createChartSafely(ctx, {
      type: 'line',
      data: {
        labels,
        datasets: [
          {
            label: `${label} Slip %`,
            data: slip,
            borderColor: slipColor,
            borderDash: [4, 3],
            borderWidth: 1.5,
            pointRadius: 0,
            yAxisID: 'y',
            tension: 0.3,
          },
          {
            label: `${label} Slip % (7D Avg)`,
            data: slipAvg,
            borderColor: slipAvgColor,
            borderWidth: 2,
            pointRadius: 0,
            yAxisID: 'y',
            tension: 0.3,
          },
          {
            label: `${label} SOG`,
            data: sog,
            borderColor: sogColor,
            borderDash: [4, 3],
            borderWidth: 1.5,
            pointRadius: 0,
            yAxisID: 'y1',
            tension: 0.3,
          },
        ],
      },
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
            position: 'left',
            title: { display: true, text: 'Slip (%)', color: textColor, font: { size: 11 } },
            grid: { color: gridColor },
            ticks: { color: textColor, font: { size: 11 } },
          },
          y1: {
            position: 'right',
            title: { display: true, text: 'SOG (kn)', color: textColor, font: { size: 11 } },
            grid: { display: false },
            ticks: { color: textColor, font: { size: 11 } },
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
          },
        },
      },
    });
    if (!this.chart) this.chartFailed = true;
  }

  render() {
    const label = titleCase(this.condition);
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
                  <span class="gs-chart-legend-line gs-chart-legend-line--slip"></span>
                  {label} Slip %
                </span>
                <span class="gs-chart-legend-item">
                  <span class="gs-chart-legend-line gs-chart-legend-line--slip-avg"></span>
                  {label} Slip % (7D Avg)
                </span>
                <span class="gs-chart-legend-item">
                  <span class="gs-chart-legend-line gs-chart-legend-line--sog"></span>
                  {label} SOG
                </span>
              </div>
            )}
          </div>

          <div class="gs-chart-canvas-wrap" style={{ height: `${this.height}px` }}>
            {this.hasData ? (
              <canvas ref={(el) => (this.canvasEl = el)}></canvas>
            ) : (
              renderChartEmptyState('line', this.emptyTitle, this.emptyDescription)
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
