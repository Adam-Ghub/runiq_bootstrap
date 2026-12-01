// Races table (DataTables + Bootstrap 5). Dates are approximate (illustrative 2027 season).
// Columns: name, city, region, ISO date, distance in km, type.

const RACES = [
  ['Pražský maraton', 'Praha', 'Praha', '2027-05-02', 42.195, 'Silnice'],
  ['Pražský půlmaraton', 'Praha', 'Praha', '2027-04-03', 21.1, 'Silnice'],
  ['Grand Prix Praha 10 km', 'Praha', 'Praha', '2027-09-04', 10, 'Silnice'],
  ['Běchovice–Praha', 'Praha', 'Praha', '2027-09-26', 10, 'Silnice'],
  ['Velká Kunratická', 'Praha', 'Praha', '2027-11-14', 3.5, 'Cross'],
  ['Night Run Praha', 'Praha', 'Praha', '2027-08-21', 5, 'Silnice'],
  ['Běh pro Paraple', 'Praha', 'Praha', '2027-06-12', 5, 'Silnice'],
  ['Olomoucký půlmaraton', 'Olomouc', 'Olomoucký', '2027-06-19', 21.1, 'Silnice'],
  ['Českobudějovický půlmaraton', 'České Budějovice', 'Jihočeský', '2027-05-29', 21.1, 'Silnice'],
  ['Karlovarský půlmaraton', 'Karlovy Vary', 'Karlovarský', '2027-05-15', 21.1, 'Silnice'],
  ['Ústecký půlmaraton', 'Ústí nad Labem', 'Ústecký', '2027-09-11', 21.1, 'Silnice'],
  ['Liberec Nature Run', 'Liberec', 'Liberecký', '2027-06-05', 18, 'Trail'],
  ['Pardubický vinařský půlmaraton', 'Pardubice', 'Pardubický', '2027-09-18', 21.1, 'Silnice'],
  ['Ostravský maraton', 'Ostrava', 'Moravskoslezský', '2027-09-25', 42.195, 'Silnice'],
  ['Night Run Ostrava', 'Ostrava', 'Moravskoslezský', '2027-07-17', 5, 'Silnice'],
  ['Brněnský půlmaraton', 'Brno', 'Jihomoravský', '2027-04-24', 21.1, 'Silnice'],
  ['Night Run Brno', 'Brno', 'Jihomoravský', '2027-08-28', 5, 'Silnice'],
  ['Běh kolem Brněnské přehrady', 'Brno', 'Jihomoravský', '2027-10-09', 12, 'Trail'],
  ['Plzeňský půlmaraton', 'Plzeň', 'Plzeňský', '2027-10-16', 21.1, 'Silnice'],
  ['Hradecký půlmaraton', 'Hradec Králové', 'Královéhradecký', '2027-05-08', 21.1, 'Silnice'],
  ['Jihlavský městský běh', 'Jihlava', 'Vysočina', '2027-06-26', 10, 'Silnice'],
  ['Zlínský půlmaraton', 'Zlín', 'Zlínský', '2027-05-22', 21.1, 'Silnice'],
  ['Mladoboleslavský maraton', 'Mladá Boleslav', 'Středočeský', '2027-10-02', 42.195, 'Silnice'],
  ['Kladenský běh deseti', 'Kladno', 'Středočeský', '2027-04-17', 10, 'Silnice'],
  ['Beskydská sedmička', 'Frýdlant nad Ostravicí', 'Moravskoslezský', '2027-09-03', 90, 'Ultra'],
  ['Lysá hora Sky Run', 'Ostravice', 'Moravskoslezský', '2027-07-10', 24, 'Trail'],
  ['Ještěd Sky Run', 'Liberec', 'Liberecký', '2027-08-14', 16, 'Trail'],
  ['Krkonošský horský maraton', 'Špindlerův Mlýn', 'Královéhradecký', '2027-08-07', 42.195, 'Trail'],
  ['Šumavský trail', 'Železná Ruda', 'Plzeňský', '2027-07-24', 35, 'Trail'],
  ['Jizerský ultratrail', 'Bedřichov', 'Liberecký', '2027-06-19', 70, 'Ultra'],
  ['Moravskoslezský ultratrail', 'Frenštát pod Radhoštěm', 'Moravskoslezský', '2027-10-23', 110, 'Ultra'],
  ['Pálavský vinařský trail', 'Mikulov', 'Jihomoravský', '2027-09-11', 28, 'Trail'],
  ['Rychlebský horský běh', 'Javorník', 'Olomoucký', '2027-08-21', 21, 'Trail'],
  ['Orlický trail', 'Deštné v Orlických horách', 'Královéhradecký', '2027-07-03', 30, 'Trail'],
  ['Brdský půlmaraton', 'Příbram', 'Středočeský', '2027-10-30', 21.1, 'Trail'],
  ['Český ráj trail', 'Turnov', 'Liberecký', '2027-05-01', 25, 'Trail'],
  ['Adršpašský běh skalami', 'Adršpach', 'Královéhradecký', '2027-09-04', 15, 'Trail'],
  ['Podyjí trail', 'Znojmo', 'Jihomoravský', '2027-04-10', 32, 'Trail'],
  ['Vltava Run', 'Vyšší Brod – Praha', 'Jihočeský', '2027-06-04', 360, 'Štafeta'],
  ['Labská štafeta', 'Hradec Králové – Ústí', 'Královéhradecký', '2027-09-17', 250, 'Štafeta'],
  ['Wings for Life World Run', 'Celá ČR', 'Celá ČR', '2027-05-09', 15, 'Silnice'],
  ['Spartan Race Litovel', 'Litovel', 'Olomoucký', '2027-06-12', 10, 'Překážkový'],
  ['Gladiator Race Praha', 'Praha', 'Praha', '2027-05-15', 8, 'Překážkový'],
  ['Army Run Vyškov', 'Vyškov', 'Jihomoravský', '2027-08-28', 12, 'Překážkový'],
  ['Silvestrovský běh Olomouc', 'Olomouc', 'Olomoucký', '2027-12-31', 5, 'Silnice'],
  ['Mikulášský cross Pardubice', 'Pardubice', 'Pardubický', '2027-12-05', 4, 'Cross'],
  ['Jarní cross Hradec', 'Hradec Králové', 'Královéhradecký', '2027-03-20', 6, 'Cross'],
  ['Velikonoční běh Tábor', 'Tábor', 'Jihočeský', '2027-03-28', 10, 'Silnice'],
  ['Třeboňský rybniční běh', 'Třeboň', 'Jihočeský', '2027-07-31', 15, 'Silnice'],
  ['Českokrumlovský běh', 'Český Krumlov', 'Jihočeský', '2027-08-14', 10, 'Silnice'],
  ['Teplický lázeňský běh', 'Teplice', 'Ústecký', '2027-06-05', 10, 'Silnice'],
  ['Chebský půlmaraton', 'Cheb', 'Karlovarský', '2027-09-04', 21.1, 'Silnice'],
  ['Vysočina trail', 'Nové Město na Moravě', 'Vysočina', '2027-08-21', 22, 'Trail'],
  ['Telčský noční běh', 'Telč', 'Vysočina', '2027-07-17', 7, 'Silnice'],
  ['Hostýnský horský běh', 'Bystřice pod Hostýnem', 'Zlínský', '2027-10-09', 13, 'Trail'],
  ['Opavský podzimní běh', 'Opava', 'Moravskoslezský', '2027-10-16', 10, 'Silnice'],
];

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

console.assert(RACES.length >= 50, 'at least 50 races');

$(function () {
  const pagerNav = document.createElement('nav');
  pagerNav.className = 'dt-paging';
  pagerNav.setAttribute('aria-label', 'Stránkování tabulky');
  pagerNav.innerHTML = '<ul class="pagination" id="racesPager"></ul>';
  const pager = pagerNav.querySelector('ul');

  const table = new DataTable('#racesTable', {
    data: RACES,
    responsive: true,
    pageLength: 10,
    lengthMenu: [10, 25, 50, 100],
    order: [[3, 'asc']],
    // Built-in paging buttons are replaced by our own 2-number pager (DataTables always adds "…").
    layout: { bottomEnd: pagerNav },
    language: {
      url: 'https://cdn.datatables.net/plug-ins/2.1.8/i18n/cs.json',
    },
    columns: [
      { title: 'Název', render: (d) => `<span class="fw-bold">${d}</span>`, responsivePriority: 1 },
      { title: 'Místo' },
      { title: 'Kraj' },
      { title: 'Termín', render: (d, type) => (type === 'display' || type === 'filter') ? fmtDate(d) : d },
      { title: 'Distance', className: 'text-nowrap', render: (d, type) => type === 'display' ? fmtKm(d) : d },
      { title: 'Typ', render: (d, type) => type === 'display' ? `<span class="badge type-badge ${TYPE_STYLE[d]}">${d}</span>` : d },
      { title: '', data: null, orderable: false, searchable: false, responsivePriority: 2, className: 'text-end',
        render: (d, t, row, meta) => `<button type="button" class="btn btn-sm btn-outline-primary text-nowrap" data-bs-toggle="modal" data-bs-target="#raceModal" data-row="${meta.row}"><i class="bi bi-eye me-1"></i>Detail</button>` },
    ],
  });

  // Pager: ‹ and › plus 2 page numbers – the current page and the next one (on page 3 → 3 4, on the last page → 5 6).
  function pageWindow(current, pages) {
    const start = Math.max(0, Math.min(current, pages - 2));
    return Array.from({ length: Math.min(2, pages) }, (_, i) => start + i);
  }
  console.assert(pageWindow(0, 6).join() === '0,1' && pageWindow(2, 6).join() === '2,3' && pageWindow(5, 6).join() === '4,5' && pageWindow(0, 1).join() === '0', 'pager window');

  function renderPager() {
    const { page, pages } = table.page.info();
    const btn = (label, target, { active = false, disabled = false, aria } = {}) =>
      `<li class="page-item${active ? ' active' : ''}${disabled ? ' disabled' : ''}"><button type="button" class="page-link" data-page="${target}"${disabled ? ' disabled' : ''}${active ? ' aria-current="page"' : ''} aria-label="${aria}">${label}</button></li>`;
    pager.innerHTML = pages <= 1 ? '' :
      btn('<i class="bi bi-chevron-left"></i>', page - 1, { disabled: page === 0, aria: 'Předchozí stránka' }) +
      pageWindow(page, pages).map(p => btn(p + 1, p, { active: p === page, aria: `Stránka ${p + 1}` })).join('') +
      btn('<i class="bi bi-chevron-right"></i>', page + 1, { disabled: page >= pages - 1, aria: 'Další stránka' });
  }
  pager.addEventListener('click', (e) => {
    const b = e.target.closest('button[data-page]');
    if (b && !b.disabled) table.page(Number(b.dataset.page)).draw('page');
  });
  table.on('draw', renderPager);
  renderPager();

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
    const [name, city, region, date, km, type] = RACES[Number(e.relatedTarget.dataset.row)];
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
});
