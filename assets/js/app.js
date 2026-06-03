/**
 * Quality Intelligence Platform — Main Application
 */

import {
  initLineChart,
  initBarChart,
  initAreaChart,
  initSparkline,
} from './charts.js';

import { ActivitiesTable } from './table.js';

/** PDR Prediction dropdown navigation */
function initNavigation() {
  const dropdown = document.getElementById('pdrDropdown');
  const trigger = document.getElementById('pdrTrigger');
  const navItems = document.querySelectorAll('.module-nav__item');

  const closeDropdown = () => {
    dropdown?.classList.remove('open');
    trigger?.setAttribute('aria-expanded', 'false');
  };

  const openDropdown = () => {
    dropdown?.classList.add('open');
    trigger?.setAttribute('aria-expanded', 'true');
  };

  trigger?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (dropdown?.classList.contains('open')) {
      closeDropdown();
    } else {
      openDropdown();
    }
  });

  document.addEventListener('click', (e) => {
    if (!dropdown?.contains(e.target)) {
      closeDropdown();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeDropdown();
  });

  navItems.forEach((item) => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      navItems.forEach((n) => n.classList.remove('module-nav__item--active'));
      item.classList.add('module-nav__item--active');
      closeDropdown();
    });
  });
}

/** Mobile sidebar toggle for filters panel */
function initSidebar() {
  const sidebar = document.getElementById('sidebar');
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const overlay = document.getElementById('sidebarOverlay');

  const openMobileSidebar = () => {
    sidebar?.classList.add('open');
    overlay?.classList.add('active');
    document.body.style.overflow = 'hidden';
  };

  const closeMobileSidebar = () => {
    sidebar?.classList.remove('open');
    overlay?.classList.remove('active');
    document.body.style.overflow = '';
  };

  mobileMenuToggle?.addEventListener('click', openMobileSidebar);
  overlay?.addEventListener('click', closeMobileSidebar);

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) {
      closeMobileSidebar();
    }
  });
}

/** Scroll-triggered entrance animations */
function initAnimations() {
  const elements = document.querySelectorAll('[data-animate]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, index * 80);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/** Toast notification helper */
function showToast(message) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3000);
}

/** Filter button handler */
function initFilters() {
  document.getElementById('filterBtn')?.addEventListener('click', () => {
    showToast('Filtros aplicados com sucesso');
  });
}

/** Initialize all Chart.js instances */
function initCharts() {
  const lineCanvas = document.getElementById('lineChart');
  const barCanvas = document.getElementById('barChart');
  const areaCanvas = document.getElementById('areaChart');

  if (lineCanvas) initLineChart(lineCanvas);
  if (barCanvas) initBarChart(barCanvas);
  if (areaCanvas) initAreaChart(areaCanvas);

  document.querySelectorAll('[data-sparkline]').forEach((canvas) => {
    initSparkline(canvas, canvas.dataset.sparkline);
  });
}

/** Initialize data table */
function initTable() {
  new ActivitiesTable({
    tableBody: document.getElementById('tableBody'),
    searchInput: document.getElementById('tableSearch'),
    statusFilter: document.getElementById('tableStatusFilter'),
    paginationInfo: document.getElementById('paginationInfo'),
    paginationPages: document.getElementById('paginationPages'),
    prevBtn: document.getElementById('prevPage'),
    nextBtn: document.getElementById('nextPage'),
    sortHeaders: document.querySelectorAll('.data-table th.sortable'),
  });
}

/** Boot application */
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initSidebar();
  initAnimations();
  initFilters();
  initCharts();
  initTable();
});
