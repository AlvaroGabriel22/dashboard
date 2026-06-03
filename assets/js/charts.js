/**
 * Quality Intelligence Platform — Chart Configuration
 * Premium executive-style Chart.js setup
 */

const CHART_COLORS = {
  primary: '#2563EB',
  accent: '#3B82F6',
  primaryLight: 'rgba(37, 99, 235, 0.12)',
  accentLight: 'rgba(59, 130, 246, 0.08)',
  grid: 'rgba(148, 163, 184, 0.15)',
  text: '#475569',
  textMuted: '#94A3B8',
};

/** Shared tooltip styling */
const premiumTooltip = {
  enabled: true,
  backgroundColor: 'rgba(11, 18, 32, 0.92)',
  titleColor: '#FFFFFF',
  bodyColor: 'rgba(255, 255, 255, 0.85)',
  borderColor: 'rgba(255, 255, 255, 0.1)',
  borderWidth: 1,
  padding: 12,
  cornerRadius: 10,
  titleFont: { family: 'Inter', size: 12, weight: '600' },
  bodyFont: { family: 'Inter', size: 11 },
  displayColors: true,
  boxPadding: 4,
};

/** Shared scale defaults */
const scaleDefaults = {
  grid: { color: CHART_COLORS.grid, drawBorder: false },
  ticks: {
    color: CHART_COLORS.textMuted,
    font: { family: 'Inter', size: 11 },
    padding: 8,
  },
  border: { display: false },
};

/**
 * Create gradient fill for line/area charts
 */
function createGradient(ctx, chartArea, colorStart, colorEnd) {
  const gradient = ctx.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
  gradient.addColorStop(0, colorStart);
  gradient.addColorStop(1, colorEnd);
  return gradient;
}

/**
 * Line chart — Performance Operacional
 */
export function initLineChart(canvas) {
  const ctx = canvas.getContext('2d');

  return new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
      datasets: [
        {
          label: 'Eficiência',
          data: [82, 84, 83, 87, 86, 89, 91, 90, 92, 93, 94, 95],
          borderColor: CHART_COLORS.primary,
          backgroundColor: (context) => {
            const { chart } = context;
            const { ctx: c, chartArea } = chart;
            if (!chartArea) return CHART_COLORS.primaryLight;
            return createGradient(c, chartArea, 'rgba(37, 99, 235, 0.2)', 'rgba(37, 99, 235, 0)');
          },
          borderWidth: 2.5,
          fill: true,
          tension: 0.4,
          pointRadius: 0,
          pointHoverRadius: 6,
          pointHoverBackgroundColor: CHART_COLORS.primary,
          pointHoverBorderColor: '#FFFFFF',
          pointHoverBorderWidth: 2,
        },
        {
          label: 'Meta',
          data: [85, 85, 86, 86, 87, 87, 88, 88, 89, 89, 90, 90],
          borderColor: CHART_COLORS.textMuted,
          borderWidth: 1.5,
          borderDash: [6, 4],
          fill: false,
          tension: 0.4,
          pointRadius: 0,
          pointHoverRadius: 4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      animation: {
        duration: 1200,
        easing: 'easeOutQuart',
      },
      plugins: {
        legend: { display: false },
        tooltip: premiumTooltip,
      },
      scales: {
        x: { ...scaleDefaults, grid: { display: false } },
        y: {
          ...scaleDefaults,
          min: 75,
          max: 100,
          ticks: {
            ...scaleDefaults.ticks,
            callback: (v) => v + '%',
          },
        },
      },
    },
  });
}

/**
 * Bar chart — Performance por Departamento
 */
export function initBarChart(canvas) {
  const ctx = canvas.getContext('2d');

  return new Chart(ctx, {
    type: 'bar',
    data: {
      labels: ['QA', 'QM', 'IQC', 'OQC', 'Field'],
      datasets: [{
        label: 'Score',
        data: [94, 91, 96, 88, 92],
        backgroundColor: (context) => {
          const { chart } = context;
          const { ctx: c, chartArea } = chart;
          if (!chartArea) return CHART_COLORS.primary;
          return createGradient(c, chartArea, '#3B82F6', '#2563EB');
        },
        borderRadius: 8,
        borderSkipped: false,
        barThickness: 40,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: {
        duration: 1000,
        easing: 'easeOutQuart',
        delay: (ctx) => ctx.dataIndex * 80,
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          ...premiumTooltip,
          callbacks: {
            label: (ctx) => ` Score: ${ctx.raw}%`,
          },
        },
      },
      scales: {
        x: { ...scaleDefaults, grid: { display: false } },
        y: {
          ...scaleDefaults,
          min: 80,
          max: 100,
          ticks: {
            ...scaleDefaults.ticks,
            callback: (v) => v + '%',
          },
        },
      },
    },
  });
}

/**
 * Area chart — Tendência de Crescimento
 */
export function initAreaChart(canvas) {
  const ctx = canvas.getContext('2d');

  return new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
      datasets: [{
        label: 'Inspeções',
        data: [820, 940, 1010, 1150, 1080, 1240, 1320, 1280, 1410, 1520, 1480, 1640],
        borderColor: CHART_COLORS.accent,
        backgroundColor: (context) => {
          const { chart } = context;
          const { ctx: c, chartArea } = chart;
          if (!chartArea) return CHART_COLORS.accentLight;
          return createGradient(c, chartArea, 'rgba(59, 130, 246, 0.25)', 'rgba(59, 130, 246, 0.02)');
        },
        borderWidth: 2,
        fill: true,
        tension: 0.45,
        pointRadius: 0,
        pointHoverRadius: 5,
        pointHoverBackgroundColor: CHART_COLORS.accent,
        pointHoverBorderColor: '#FFFFFF',
        pointHoverBorderWidth: 2,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      animation: {
        duration: 1400,
        easing: 'easeOutQuart',
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          ...premiumTooltip,
          callbacks: {
            label: (ctx) => ` ${ctx.raw.toLocaleString('pt-BR')} inspeções`,
          },
        },
      },
      scales: {
        x: { ...scaleDefaults, grid: { display: false } },
        y: {
          ...scaleDefaults,
          ticks: {
            ...scaleDefaults.ticks,
            callback: (v) => (v >= 1000 ? (v / 1000) + 'k' : v),
          },
        },
      },
    },
  });
}

/** Sparkline data for KPI cards */
export const sparklineData = {
  inspections: [65, 72, 68, 80, 75, 88, 92, 85, 90, 95],
  approval: [88, 89, 90, 91, 90, 92, 93, 94, 93, 94],
  nonconformity: [45, 42, 40, 38, 35, 33, 30, 28, 26, 24],
  projects: [20, 21, 22, 23, 24, 25, 26, 27, 27, 28],
};

/**
 * Render mini sparkline on KPI card
 */
export function initSparkline(canvas, key) {
  const data = sparklineData[key];
  if (!data) return;

  const colors = {
    inspections: '#2563EB',
    approval: '#10B981',
    nonconformity: '#F59E0B',
    projects: '#8B5CF6',
  };

  new Chart(canvas.getContext('2d'), {
    type: 'line',
    data: {
      labels: data.map((_, i) => i),
      datasets: [{
        data,
        borderColor: colors[key],
        borderWidth: 1.5,
        fill: false,
        tension: 0.4,
        pointRadius: 0,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: { enabled: false } },
      scales: {
        x: { display: false },
        y: { display: false },
      },
      animation: { duration: 800 },
    },
  });
}
