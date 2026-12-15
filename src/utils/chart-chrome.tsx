/**
 * Shared header chrome for every gs-chart-* card — drag handle, AI-insight
 * sparkle button + its "Trend analysis" popover, and the delete button +
 * confirmation modal. Pixel-matched against the reference vessel analytics
 * dashboard (drag handle glyph, popover gradient/shadow, delete modal copy
 * and button styles all copied from its live computed styles).
 *
 * Stencil's jsxImportSource applies per-.tsx-file, so plain exported
 * functions here can return JSX the same as a @Component's render() can —
 * this just avoids tripling the markup across three chart components.
 */

export interface GSChartTrendBullet {
  icon: 'bar' | 'ring';
  text: string;
}

export interface GSChartTrendInsight {
  heading: string;
  direction: string;
  change: string;
  bullets: GSChartTrendBullet[];
  tags: string[];
}

export type GSChartEmptyKind = 'bar' | 'scatter' | 'line';

function renderEmptyIcon(kind: GSChartEmptyKind) {
  if (kind === 'bar') {
    return (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M3 21h18" />
        <rect x="5" y="13" width="3.5" height="8" rx="1" />
        <rect x="10.25" y="8" width="3.5" height="13" rx="1" />
        <rect x="15.5" y="4" width="3.5" height="17" rx="1" />
      </svg>
    );
  }
  if (kind === 'scatter') {
    return (
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.8"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <path d="M3 3v18h18" />
        <circle cx="8" cy="15" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="12" cy="10" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="16" cy="13" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="19" cy="7" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="10" cy="17" r="1.4" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      <path d="M3 3v18h18" />
      <path d="M4 16l4.5-5 4 3L19 6" />
    </svg>
  );
}

/**
 * UI-focused "no data yet" panel shown in place of the canvas — a neutral
 * icon badge (chart-type-specific, not the alarm-red used by the delete
 * modal) plus a short heading/description, rather than an empty axes grid
 * or a bare text string.
 */
export function renderChartEmptyState(kind: GSChartEmptyKind, title: string, description: string) {
  return (
    <div class="gs-chart-empty" part="empty">
      <div class="gs-chart-empty-icon">{renderEmptyIcon(kind)}</div>
      <div class="gs-chart-empty-title">{title}</div>
      <div class="gs-chart-empty-desc">{description}</div>
    </div>
  );
}

/** Naive first-half-vs-second-half trend heuristic — a placeholder for a real analytics pipeline, not a forecasting model. */
export function computeSimpleTrend(values: number[]): { direction: string; change: string } {
  if (values.length < 2) return { direction: 'Stable', change: 'N/A' };
  const mid = Math.floor(values.length / 2);
  const firstAvg = values.slice(0, mid).reduce((a, b) => a + b, 0) / mid;
  const secondAvg = values.slice(mid).reduce((a, b) => a + b, 0) / (values.length - mid);
  if (firstAvg === 0) return { direction: 'Stable', change: 'N/A' };
  const pct = ((secondAvg - firstAvg) / firstAvg) * 100;
  const sign = pct >= 0 ? '+' : '';
  if (Math.abs(pct) < 5) return { direction: 'Stable', change: `${sign}${pct.toFixed(1)}%` };
  return { direction: pct > 0 ? 'Increasing' : 'Decreasing', change: `${sign}${pct.toFixed(1)}%` };
}

export function renderDragHandle() {
  return (
    <span class="gs-chart-drag" part="drag-handle" aria-hidden="true" draggable={false}>
      ⠿
    </span>
  );
}

export function renderAiInsightButton(onClick: () => void) {
  return (
    <button
      type="button"
      class="gs-chart-icon-btn gs-chart-icon-btn--ai"
      part="ai-button"
      aria-label="Show AI insights"
      onClick={onClick}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <g transform="translate(7.05,8.868) scale(1.35) translate(-7.05,-8.868)">
          <path
            d="M3.4482 9.59642C3.4482 9.59642 4.77437 9.9663 5.36628 10.5598C5.95981 11.155 6.32532 12.4866 6.32532 12.4866C6.59964 13.0378 7.50036 13.0378 7.77468 12.4866C7.77468 12.4866 8.14019 11.155 8.73372 10.5598C9.32563 9.9663 10.6518 9.59642 10.6518 9.59642C10.9261 9.45864 11.1 9.17656 11.1 8.86844C11.1 8.56033 10.9261 8.27825 10.6518 8.14046C10.6518 8.14046 9.32563 7.77059 8.73372 7.17706C8.14019 6.58191 7.77468 5.25024 7.77468 5.25024C7.63752 4.97467 7.35672 4.8 7.05 4.8C6.74328 4.8 6.46248 4.97467 6.32532 5.25024C6.32532 5.25024 5.95981 6.58191 5.36628 7.17706C4.77437 7.77058 3.4482 8.14046 3.4482 8.14046C3.17388 8.27825 3 8.56033 3 8.86844C3 9.17656 3.17388 9.45864 3.4482 9.59642Z"
            fill="#1852FE"
          ></path>
        </g>
        <path
          d="M9.9474 16.2282C9.9474 16.2282 11.8551 16.724 12.718 17.6198C13.5392 18.4724 14.1032 20.4029 14.1032 20.4029C14.4995 21.199 15.8005 21.199 16.1968 20.4029C16.1968 20.4029 16.7608 18.4724 17.582 17.6198C18.4449 16.724 20.3526 16.2282 20.3526 16.2282C20.7488 16.0291 21 15.6217 21 15.1766C21 14.7316 20.7488 14.3241 20.3526 14.1251C20.3526 14.1251 18.4449 13.6293 17.582 12.7335C16.7608 11.8809 16.1968 9.95035 16.1968 9.95035C15.9986 9.5523 15.593 9.3 15.15 9.3C14.707 9.3 14.3014 9.5523 14.1032 9.95035C14.1032 9.95035 13.5392 11.8809 12.718 12.7335C11.8551 13.6293 9.9474 14.1251 9.9474 14.1251C9.55116 14.3241 9.3 14.7316 9.3 15.1766C9.3 15.6217 9.55116 16.0291 9.9474 16.2282Z"
          fill="#1852FE"
        ></path>
      </svg>
    </button>
  );
}

export function renderDeleteButton(onClick: () => void) {
  return (
    <button
      type="button"
      class="gs-chart-icon-btn"
      part="delete-button"
      aria-label="Delete chart"
      onClick={onClick}
    >
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#4a5568"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        aria-hidden="true"
      >
        <polyline points="3 6 5 6 21 6"></polyline>
        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
        <path d="M10 11v6"></path>
        <path d="M14 11v6"></path>
        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
      </svg>
    </button>
  );
}

function renderBulletIcon(icon: GSChartTrendBullet['icon']) {
  if (icon === 'bar') {
    return (
      <svg
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="#1852FE"
        stroke-width="2"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="2"></rect>
        <path d="M7 17V13M12 17V9M17 17V13"></path>
      </svg>
    );
  }
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#1852FE"
      stroke-width="2"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10"></circle>
      <circle cx="12" cy="12" r="3"></circle>
      <line x1="12" y1="2" x2="12" y2="5"></line>
      <line x1="12" y1="19" x2="12" y2="22"></line>
      <line x1="2" y1="12" x2="5" y2="12"></line>
      <line x1="19" y1="12" x2="22" y2="12"></line>
    </svg>
  );
}

export function renderTrendPopover(
  title: string,
  insight: GSChartTrendInsight,
  onClose: () => void,
) {
  return (
    <div
      class="gs-chart-trend-pop"
      part="trend-popover"
      role="dialog"
      aria-label={`${title} trend analysis`}
    >
      <div class="gs-chart-trend-pop-header">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          style={{ flexShrink: '0' }}
        >
          <g transform="translate(7.05,8.868) scale(1.35) translate(-7.05,-8.868)">
            <path
              d="M3.4482 9.59642C3.4482 9.59642 4.77437 9.9663 5.36628 10.5598C5.95981 11.155 6.32532 12.4866 6.32532 12.4866C6.59964 13.0378 7.50036 13.0378 7.77468 12.4866C7.77468 12.4866 8.14019 11.155 8.73372 10.5598C9.32563 9.9663 10.6518 9.59642 10.6518 9.59642C10.9261 9.45864 11.1 9.17656 11.1 8.86844C11.1 8.56033 10.9261 8.27825 10.6518 8.14046C10.6518 8.14046 9.32563 7.77059 8.73372 7.17706C8.14019 6.58191 7.77468 5.25024 7.77468 5.25024C7.63752 4.97467 7.35672 4.8 7.05 4.8C6.74328 4.8 6.46248 4.97467 6.32532 5.25024C6.32532 5.25024 5.95981 6.58191 5.36628 7.17706C4.77437 7.77058 3.4482 8.14046 3.4482 8.14046C3.17388 8.27825 3 8.56033 3 8.86844C3 9.17656 3.17388 9.45864 3.4482 9.59642Z"
              fill="white"
            ></path>
          </g>
          <path
            d="M9.9474 16.2282C9.9474 16.2282 11.8551 16.724 12.718 17.6198C13.5392 18.4724 14.1032 20.4029 14.1032 20.4029C14.4995 21.199 15.8005 21.199 16.1968 20.4029C16.1968 20.4029 16.7608 18.4724 17.582 17.6198C18.4449 16.724 20.3526 16.2282 20.3526 16.2282C20.7488 16.0291 21 15.6217 21 15.1766C21 14.7316 20.7488 14.3241 20.3526 14.1251C20.3526 14.1251 18.4449 13.6293 17.582 12.7335C16.7608 11.8809 16.1968 9.95035 16.1968 9.95035C15.9986 9.5523 15.593 9.3 15.15 9.3C14.707 9.3 14.3014 9.5523 14.1032 9.95035C14.1032 9.95035 13.5392 11.8809 12.718 12.7335C11.8551 13.6293 9.9474 14.1251 9.9474 14.1251C9.55116 14.3241 9.3 14.7316 9.3 15.1766C9.3 15.6217 9.55116 16.0291 9.9474 16.2282Z"
            fill="white"
          ></path>
        </svg>
        <span class="gs-chart-trend-pop-title">{title}</span>
        <span class="gs-chart-trend-pop-subtitle">Trend analysis</span>
        <span class="gs-chart-trend-pop-dots" aria-hidden="true">
          ⠿
        </span>
        <button
          type="button"
          class="gs-chart-trend-pop-close"
          aria-label="Close trend analysis"
          onClick={onClose}
        >
          <svg
            width="11"
            height="11"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>
      <div class="gs-chart-trend-pop-body">
        <div class="gs-chart-trend-pop-heading">{insight.heading}</div>
        <div class="gs-chart-trend-pop-stats">
          <div class="gs-chart-trend-pop-stat">
            <div class="gs-chart-trend-pop-stat-label">Direction</div>
            <div class="gs-chart-trend-pop-stat-value">{insight.direction}</div>
          </div>
          <div class="gs-chart-trend-pop-stat">
            <div class="gs-chart-trend-pop-stat-label">Change</div>
            <div class="gs-chart-trend-pop-stat-value">{insight.change}</div>
          </div>
        </div>
        {insight.bullets.map((b) => (
          <div class="gs-chart-trend-pop-bullet">
            {renderBulletIcon(b.icon)}
            <span>{b.text}</span>
          </div>
        ))}
        <div class="gs-chart-trend-pop-tags">
          {insight.tags.map((t) => (
            <span class="gs-chart-trend-pop-tag">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function renderDeleteConfirm(
  chartName: string,
  onCancel: () => void,
  onConfirm: () => void,
) {
  return (
    <div class="gs-chart-delete-overlay" part="delete-overlay" onClick={onCancel}>
      <div
        class="gs-chart-delete-modal"
        part="delete-modal"
        role="alertdialog"
        aria-modal="true"
        aria-label="Delete chart confirmation"
        onClick={(e: Event) => e.stopPropagation()}
      >
        <div class="gs-chart-delete-icon" aria-hidden="true">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#DC2626"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
            <path d="M10 11v6"></path>
            <path d="M14 11v6"></path>
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
          </svg>
        </div>
        <div class="gs-chart-delete-title">Delete Chart?</div>
        <div class="gs-chart-delete-text">You are about to permanently delete</div>
        <div class="gs-chart-delete-name">"{chartName}"</div>
        <div class="gs-chart-delete-caption">This action cannot be undone.</div>
        <div class="gs-chart-delete-actions">
          <button type="button" class="gs-chart-delete-cancel" onClick={onCancel}>
            Not Now
          </button>
          <button type="button" class="gs-chart-delete-confirm" onClick={onConfirm}>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.2"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
              <path d="M10 11v6"></path>
              <path d="M14 11v6"></path>
              <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
            </svg>
            Delete Now
          </button>
        </div>
      </div>
    </div>
  );
}
