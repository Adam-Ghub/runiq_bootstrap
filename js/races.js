// Races table (DataTables + Bootstrap 5). Dates are approximate (illustrative 2027 season).
// Data: data/races.json – objects { name, city, region, date (ISO), km, type }; needs an HTTP server (fetch).

const TYPE_STYLE = {
  Silnice: 'bg-road', Trail: 'text-bg-success', Ultra: 'text-bg-danger',
  Cross: 'text-bg-warning', 'Štafeta': 'text-bg-info', 'Překážkový': 'text-bg-dark',
};

const fmtDate = (iso) => new Date(iso + 'T00:00:00').toLocaleDateString('cs-CZ', { day: 'numeric', month: 'long', year: 'numeric' });
const fmtKm = (km) => (km === 42.195 ? '42,195' : String(km).replace('.', ',')) + ' km';

// Advice in the modal is derived from distance/type, so nothing is invented per race.
function prepWeeks(km, type) {
  if (type === 'Štafeta') return 'Záleží na úseku – obvykle 5–15 km na běžce, počítejte s 6–8 týdny přípravy.';
  if (km <= 5) return '4–6 týdnů pravidelného běhání 3× týdně.';
  if (km <= 12) return '6–8 týdnů, alespoň jeden delší běh týdně.';
  if (km <= 25) return '10–12 týdnů, dlouhý běh postupně až na 18 km.';
  if (km <= 45) return '16–18 týdnů, dlouhé běhy až 30–32 km.';
  return '20+ týdnů, zkušenost s maratonem a dlouhými běhy v terénu.';
}
function shoeTip(type) {
  if (type === 'Trail' || type === 'Ultra') return { id: 'hoka_speedgoat_5', name: 'Hoka Speedgoat 5' };
  if (type === 'Cross' || type === 'Překážkový') return { id: 'nike_pegasus_40', name: 'Nike Pegasus 40' };
  return { id: 'asics_cumulus_25', name: 'Asics Gel-Cumulus 25' };
}

$(function () {
  fetch('data/races.json')
    .then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(initTable)
    .catch(() => {
      document.getElementById('racesTable').closest('.rq-table-card').innerHTML =
        '<p class="text-gray text-center mb-0"><i class="bi bi-exclamation-circle me-1"></i>Závody se nepodařilo načíst. Zkuste stránku obnovit.</p>';
    });
});

function initTable(RACES) {
  console.assert(RACES.length >= 50, 'at least 50 races');
  const table = new DataTable('#racesTable', {
    data: RACES,
    responsive: true,
    pageLength: 10,
    lengthMenu: [10, 25, 50, 100],
    order: [[3, 'asc']],
    // 7 buttons fit all 6 pages of 10 without "…"; phones get 5 so the bar fits 375 px.
    pagingType: 'simple_numbers', // ‹ numbers ›, no První/Poslední
    paging: { buttons: window.matchMedia('(max-width: 575.98px)').matches ? 5 : 7 },
    language: {
      url: 'https://cdn.datatables.net/plug-ins/2.1.8/i18n/cs.json',
      searchPlaceholder: 'Název, město…',
      paginate: { previous: '<i class="bi bi-chevron-left" aria-hidden="true"></i>', next: '<i class="bi bi-chevron-right" aria-hidden="true"></i>' },
      aria: { paginate: { previous: 'Předchozí stránka', next: 'Další stránka' } },
    },
    columns: [
      { title: 'Název', data: 'name', render: (d) => `<span class="fw-bold">${d}</span>`, responsivePriority: 1 },
      { title: 'Místo', data: 'city' },
      { title: 'Kraj', data: 'region' },
      { title: 'Termín', data: 'date', render: (d, type) => (type === 'display' || type === 'filter') ? fmtDate(d) : d },
      { title: 'Distance', data: 'km', className: 'text-nowrap', render: (d, type) => type === 'display' ? fmtKm(d) : d },
      { title: 'Typ', data: 'type', render: (d, type) => type === 'display' ? `<span class="badge type-badge ${TYPE_STYLE[d]}">${d}</span>` : d },
      { title: '', data: null, orderable: false, searchable: false, responsivePriority: 2, className: 'text-end',
        render: (d, t, row, meta) => `<button type="button" class="btn btn-sm btn-outline-primary text-nowrap" data-bs-toggle="modal" data-bs-target="#raceModal" data-row="${meta.row}"><i class="bi bi-eye me-1"></i>Detail</button>` },
    ],
  });

  // After switching pages, bring the top of the table back into view (matters with 25/50 rows).
  table.on('page', () => {
    document.getElementById('racesTable').closest('.rq-table-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Quick filter buttons above the table filter the "Typ" column.
  document.querySelectorAll('[data-type-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-type-filter]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const v = btn.dataset.typeFilter;
      table.column(5).search(v ? '^' + v + '$' : '', { regex: true, smart: false }).draw();
    });
  });

  document.getElementById('raceModal').addEventListener('show.bs.modal', (e) => {
    const { name, city, region, date, km, type } = RACES[Number(e.relatedTarget.dataset.row)];
    const shoe = shoeTip(type);
    document.getElementById('raceModalTitle').textContent = name;
    document.getElementById('raceModalBody').innerHTML = `
      <div class="d-flex flex-wrap gap-2 mb-4">
        <span class="badge type-badge ${TYPE_STYLE[type]}">${type}</span>
        <span class="tag"><i class="bi bi-geo-alt"></i>${city}</span>
        <span class="tag"><i class="bi bi-map"></i>${region}</span>
      </div>
      <div class="row g-3 mb-4">
        <div class="col-6"><div class="p-3 rounded-4 bg-body-tertiary border h-100"><p class="calc-label mb-1">Termín</p><p class="fw-bold mb-0">${fmtDate(date)}</p></div></div>
        <div class="col-6"><div class="p-3 rounded-4 bg-body-tertiary border h-100"><p class="calc-label mb-1">Distance</p><p class="fw-bold mb-0">${fmtKm(km)}</p></div></div>
      </div>
      <h3 class="fs-6 fw-bold"><i class="bi bi-calendar-check text-blue me-2"></i>Doporučená příprava</h3>
      <p class="text-gray">${prepWeeks(km, type)}</p>
      <h3 class="fs-6 fw-bold"><i class="bi bi-bag text-blue me-2"></i>Vhodná bota</h3>
      <div class="d-flex align-items-center gap-3">
        <img src="img/shoes/${shoe.id}.webp" alt="${shoe.name}" class="shoe-thumb" style="width:4.5rem;height:4.5rem">
        <span class="text-gray">${shoe.name}</span>
      </div>
      <p class="small text-gray mt-4 mb-0"><i class="bi bi-exclamation-circle me-1"></i>Termín je orientační – ověřte ho na webu pořadatele.</p>`;
  });
}
