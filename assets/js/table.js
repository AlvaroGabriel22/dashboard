/**
 * Quality Intelligence Platform — Table Module
 * Search, sort, pagination for executive data table
 */

export const activitiesData = [
  { date: '2025-05-28', project: 'Project Alpha', area: 'IQC', owner: 'Ana Silva', status: 'Aprovado', result: 98.5 },
  { date: '2025-05-27', project: 'Project Beta', area: 'OQC', owner: 'Pedro Costa', status: 'Pendente', result: 87.2 },
  { date: '2025-05-27', project: 'Project Gamma', area: 'QA', owner: 'Carlos Mendes', status: 'Aprovado', result: 96.8 },
  { date: '2025-05-26', project: 'Project Alpha', area: 'Field', owner: 'Maria Santos', status: 'Rejeitado', result: 72.1 },
  { date: '2025-05-26', project: 'Project Delta', area: 'QM', owner: 'João Pereira', status: 'Aprovado', result: 94.3 },
  { date: '2025-05-25', project: 'Project Beta', area: 'IQC', owner: 'Ana Silva', status: 'Aprovado', result: 99.1 },
  { date: '2025-05-25', project: 'Project Epsilon', area: 'OQC', owner: 'Pedro Costa', status: 'Pendente', result: 85.6 },
  { date: '2025-05-24', project: 'Project Gamma', area: 'Field', owner: 'Carlos Mendes', status: 'Aprovado', result: 91.7 },
  { date: '2025-05-24', project: 'Project Alpha', area: 'QA', owner: 'Maria Santos', status: 'Aprovado', result: 97.4 },
  { date: '2025-05-23', project: 'Project Zeta', area: 'IQC', owner: 'João Pereira', status: 'Rejeitado', result: 68.9 },
  { date: '2025-05-23', project: 'Project Beta', area: 'QM', owner: 'Ana Silva', status: 'Aprovado', result: 93.2 },
  { date: '2025-05-22', project: 'Project Delta', area: 'OQC', owner: 'Pedro Costa', status: 'Aprovado', result: 95.8 },
  { date: '2025-05-22', project: 'Project Gamma', area: 'IQC', owner: 'Carlos Mendes', status: 'Pendente', result: 88.3 },
  { date: '2025-05-21', project: 'Project Alpha', area: 'Field', owner: 'Maria Santos', status: 'Aprovado', result: 92.6 },
  { date: '2025-05-21', project: 'Project Epsilon', area: 'QA', owner: 'João Pereira', status: 'Aprovado', result: 96.1 },
  { date: '2025-05-20', project: 'Project Beta', area: 'OQC', owner: 'Ana Silva', status: 'Rejeitado', result: 71.4 },
  { date: '2025-05-20', project: 'Project Zeta', area: 'QM', owner: 'Pedro Costa', status: 'Aprovado', result: 94.7 },
  { date: '2025-05-19', project: 'Project Delta', area: 'IQC', owner: 'Carlos Mendes', status: 'Aprovado', result: 98.2 },
  { date: '2025-05-19', project: 'Project Gamma', area: 'Field', owner: 'Maria Santos', status: 'Pendente', result: 86.5 },
  { date: '2025-05-18', project: 'Project Alpha', area: 'QA', owner: 'João Pereira', status: 'Aprovado', result: 97.9 },
  { date: '2025-05-18', project: 'Project Epsilon', area: 'OQC', owner: 'Ana Silva', status: 'Aprovado', result: 93.8 },
  { date: '2025-05-17', project: 'Project Beta', area: 'IQC', owner: 'Pedro Costa', status: 'Aprovado', result: 95.4 },
  { date: '2025-05-17', project: 'Project Zeta', area: 'Field', owner: 'Carlos Mendes', status: 'Rejeitado', result: 69.7 },
  { date: '2025-05-16', project: 'Project Delta', area: 'QM', owner: 'Maria Santos', status: 'Aprovado', result: 96.3 },
];

const PAGE_SIZE = 8;

export class ActivitiesTable {
  constructor(options) {
    this.tableBody = options.tableBody;
    this.searchInput = options.searchInput;
    this.statusFilter = options.statusFilter;
    this.paginationInfo = options.paginationInfo;
    this.paginationPages = options.paginationPages;
    this.prevBtn = options.prevBtn;
    this.nextBtn = options.nextBtn;
    this.sortHeaders = options.sortHeaders;

    this.data = [...activitiesData];
    this.filtered = [...this.data];
    this.currentPage = 1;
    this.sortKey = 'date';
    this.sortDir = 'desc';

    this.bindEvents();
    this.render();
  }

  bindEvents() {
    this.searchInput?.addEventListener('input', () => {
      this.currentPage = 1;
      this.applyFilters();
    });

    this.statusFilter?.addEventListener('change', () => {
      this.currentPage = 1;
      this.applyFilters();
    });

    this.prevBtn?.addEventListener('click', () => {
      if (this.currentPage > 1) {
        this.currentPage--;
        this.render();
      }
    });

    this.nextBtn?.addEventListener('click', () => {
      const totalPages = this.getTotalPages();
      if (this.currentPage < totalPages) {
        this.currentPage++;
        this.render();
      }
    });

    this.sortHeaders?.forEach((th) => {
      th.addEventListener('click', () => {
        const key = th.dataset.sort;
        if (this.sortKey === key) {
          this.sortDir = this.sortDir === 'asc' ? 'desc' : 'asc';
        } else {
          this.sortKey = key;
          this.sortDir = 'asc';
        }
        this.updateSortUI();
        this.applyFilters();
      });
    });
  }

  applyFilters() {
    const query = this.searchInput?.value.toLowerCase().trim() || '';
    const status = this.statusFilter?.value || '';

    this.filtered = this.data.filter((row) => {
      const matchesSearch = !query || Object.values(row).some((v) =>
        String(v).toLowerCase().includes(query)
      );
      const matchesStatus = !status || row.status === status;
      return matchesSearch && matchesStatus;
    });

    this.sortData();
    this.render();
  }

  sortData() {
    this.filtered.sort((a, b) => {
      let valA = a[this.sortKey];
      let valB = b[this.sortKey];

      if (this.sortKey === 'date') {
        valA = new Date(valA);
        valB = new Date(valB);
      } else if (this.sortKey === 'result') {
        valA = Number(valA);
        valB = Number(valB);
      } else {
        valA = String(valA).toLowerCase();
        valB = String(valB).toLowerCase();
      }

      if (valA < valB) return this.sortDir === 'asc' ? -1 : 1;
      if (valA > valB) return this.sortDir === 'asc' ? 1 : -1;
      return 0;
    });
  }

  updateSortUI() {
    this.sortHeaders?.forEach((th) => {
      th.classList.remove('sort-asc', 'sort-desc');
      if (th.dataset.sort === this.sortKey) {
        th.classList.add(this.sortDir === 'asc' ? 'sort-asc' : 'sort-desc');
      }
    });
  }

  getTotalPages() {
    return Math.max(1, Math.ceil(this.filtered.length / PAGE_SIZE));
  }

  formatDate(dateStr) {
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }

  getStatusClass(status) {
    const map = {
      Aprovado: 'approved',
      Pendente: 'pending',
      Rejeitado: 'rejected',
    };
    return map[status] || 'pending';
  }

  getResultClass(result) {
    if (result >= 90) return 'high';
    if (result >= 80) return 'mid';
    return 'low';
  }

  renderRows() {
    const start = (this.currentPage - 1) * PAGE_SIZE;
    const pageData = this.filtered.slice(start, start + PAGE_SIZE);

    if (pageData.length === 0) {
      return `<tr><td colspan="6" style="text-align:center;padding:2rem;color:var(--color-text-muted)">Nenhuma atividade encontrada</td></tr>`;
    }

    return pageData.map((row) => `
      <tr>
        <td>${this.formatDate(row.date)}</td>
        <td>${row.project}</td>
        <td>${row.area}</td>
        <td>${row.owner}</td>
        <td><span class="status-badge status-badge--${this.getStatusClass(row.status)}">${row.status}</span></td>
        <td><span class="result-value result-value--${this.getResultClass(row.result)}">${row.result.toFixed(1)}%</span></td>
      </tr>
    `).join('');
  }

  renderPagination() {
    const totalPages = this.getTotalPages();
    const start = (this.currentPage - 1) * PAGE_SIZE + 1;
    const end = Math.min(this.currentPage * PAGE_SIZE, this.filtered.length);
    const total = this.filtered.length;

    if (this.paginationInfo) {
      this.paginationInfo.textContent = total === 0
        ? 'Nenhum resultado'
        : `Mostrando ${start}–${end} de ${total}`;
    }

    if (this.paginationPages) {
      this.paginationPages.innerHTML = '';
      for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement('button');
        btn.className = `pagination-page${i === this.currentPage ? ' pagination-page--active' : ''}`;
        btn.textContent = i;
        btn.addEventListener('click', () => {
          this.currentPage = i;
          this.render();
        });
        this.paginationPages.appendChild(btn);
      }
    }

    if (this.prevBtn) this.prevBtn.disabled = this.currentPage <= 1;
    if (this.nextBtn) this.nextBtn.disabled = this.currentPage >= totalPages;
  }

  render() {
    if (this.tableBody) {
      this.tableBody.innerHTML = this.renderRows();
    }
    this.renderPagination();
    this.updateSortUI();
  }
}
