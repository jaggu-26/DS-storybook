import { Component, Prop, State, Event, EventEmitter, Element, Watch, Host } from '@stencil/core';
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

export interface GSSpeedConsumptionPoint {
  speed: number;
  fuel: number;
}

/**
 * Fuel-vs-speed scatter plot with a fitted regression curve for each load
 * condition — ported from the vessel analytics "Speed and Consumption"
 * card. Regression points are supplied by the caller rather than computed
 * here: curve-fitting (quadratic/cubic speed-power law) is a data-pipeline
 * concern, not something a presentational chart component should own.
 */
@Component({
  tag: 'gs-chart-speed-consumption',
  styleUrl: 'gs-chart-speed-consumption.css',
  shadow: true,
})
export class GsChartSpeedConsumption {
  @Element() el!: HTMLElement;

  private canvasEl?: HTMLCanvasElement;
  private chart?: Chart;
  private chartFailed = false;

  @Prop() ladenPoints: GSSpeedConsumptionPoint[] = [];
  @Prop() ballastPoints: GSSpeedConsumptionPoint[] = [];
  /** Fitted curve for the laden condition — rendered as a dashed line, no points. */
  @Prop() ladenRegression: GSSpeedConsumptionPoint[] = [];
  /** Fitted curve for the ballast condition — rendered as a dashed line, no points. */
  @Prop() ballastRegression: GSSpeedConsumptionPoint[] = [];

  @Prop() heading = 'Speed and Consumption';
  @Prop() subheading = 'Ballast vs Laden — At Sea';

  /** Canvas height in px — matches the reference dashboard's ~265px plot area. */
  @Prop() height = 265;

  /** Heading shown in the empty state when there are no scatter points at all. */
  @Prop() emptyTitle = 'No consumption data yet';
  /** Description shown in the empty state when there are no scatter points at all. */
  @Prop() emptyDescription =
    'Speed and fuel consumption readings will appear here once recorded for this vessel.';

  /** Fired after the user confirms deletion in the "Delete Chart?" modal — the host is responsible for actually removing the card. */
  @Event() gsDelete!: EventEmitter<void>;
  /** Fired when a drag initiated from the drag handle begins/ends — pair with a parent grid to implement reordering. */
  @Event() gsDragStart!: EventEmitter<void>;
  @Event() gsDragEnd!: EventEmitter<void>;

  @State() private showTrend = false;
  @State() private showDeleteConfirm = false;
  @State() private dragEnabled = false;

  private get hasData() {
    return this.ladenPoints.length > 0 || this.ballastPoints.length > 0;
  }

  private get trendInsight(): GSChartTrendInsight {
    const { direction, change } = computeSimpleTrend(this.ladenPoints.map((p) => p.fuel));
    return {
      heading: `${this.ladenPoints.length || 0}-point trend data available`,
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

  @Watch('ladenPoints')
  @Watch('ballastPoints')
  @Watch('ladenRegression')
  @Watch('ballastRegression')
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

    const toXY = (rows: GSSpeedConsumptionPoint[]) => rows.map((r) => ({ x: r.speed, y: r.fuel }));

    if (this.chart) {
      const [laden, ballast, ladenReg, ballastReg] = this.chart.data.datasets;
      laden.data = toXY(this.ladenPoints);
      ballast.data = toXY(this.ballastPoints);
      ladenReg.data = toXY(this.ladenRegression);
      ballastReg.data = toXY(this.ballastRegression);
      this.chart.update();
      return;
    }

    const ladenColor = readCssVar(this.el, '--chart-sc-laden', '#008475');
    const ballastColor = readCssVar(this.el, '--chart-sc-ballast', '#2463eb');
    const textColor = readCssVar(this.el, '--chart-axis-text', '#64748b');
    const gridColor = readCssVar(this.el, '--chart-grid-line', '#eef2f6');
    const tooltipBg = readCssVar(this.el, '--chart-tooltip-bg', '#0f1b35');

    this.chart = createChartSafely(ctx, {
      type: 'scatter',
      data: {
        datasets: [
          {
            label: 'Laden',
            data: toXY(this.ladenPoints),
            backgroundColor: ladenColor,
            pointRadius: 3,
            showLine: false,
          },
          {
            label: 'Ballast',
            data: toXY(this.ballastPoints),
            backgroundColor: ballastColor,
            pointRadius: 3,
            showLine: false,
          },
          {
            label: 'Laden Regression',
            data: toXY(this.ladenRegression),
            borderColor: ladenColor,
            borderDash: [4, 3],
            borderWidth: 1.5,
            pointRadius: 0,
            showLine: true,
            fill: false,
          },
          {
            label: 'Ballast Regression',
            data: toXY(this.ballastRegression),
            borderColor: ballastColor,
            borderDash: [4, 3],
            borderWidth: 1.5,
            pointRadius: 0,
            showLine: true,
            fill: false,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            type: 'linear',
            title: {
              display: true,
              text: 'Ship speed (knots)',
              color: textColor,
              font: { size: 11 },
            },
            grid: { color: gridColor },
            ticks: { color: textColor, font: { size: 11 } },
          },
          y: {
            title: { display: true, text: 'Fuel (tons/hr)', color: textColor, font: { size: 11 } },
            grid: { color: gridColor },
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
            filter: (item) => !item.dataset.label?.includes('Regression'),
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
            <div class="gs-chart-header-icons" part="header-icons">
              {renderAiInsightButton(() => (this.showTrend = !this.showTrend))}
              {renderDeleteButton(() => (this.showDeleteConfirm = true))}
              <slot name="actions"></slot>
              {this.showTrend &&
                renderTrendPopover(this.heading, this.trendInsight, () => (this.showTrend = false))}
            </div>
          </div>

          <div class="gs-chart-controls" part="controls">
            {this.hasData && (
              <div class="gs-chart-legend" part="legend">
                <span class="gs-chart-legend-item">
                  <span class="gs-chart-legend-dot gs-chart-legend-dot--laden"></span>
                  Laden
                </span>
                <span class="gs-chart-legend-item">
                  <span class="gs-chart-legend-dot gs-chart-legend-dot--ballast"></span>
                  Ballast
                </span>
                <span class="gs-chart-legend-item">
                  <span class="gs-chart-legend-line gs-chart-legend-line--laden"></span>
                  Laden Regression
                </span>
                <span class="gs-chart-legend-item">
                  <span class="gs-chart-legend-line gs-chart-legend-line--ballast"></span>
                  Ballast Regression
                </span>
              </div>
            )}
          </div>

          <div class="gs-chart-canvas-wrap" style={{ height: `${this.height}px` }}>
            {this.hasData ? (
              <canvas ref={(el) => (this.canvasEl = el)}></canvas>
            ) : (
              renderChartEmptyState('scatter', this.emptyTitle, this.emptyDescription)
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
