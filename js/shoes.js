// Shoe quiz – data and scoring copied from app/vybaveni/_lib/data.ts.

const SHOES = [
  { id: 'nike_pegasus_40', brand: 'Nike', name: 'Pegasus 40', surface: 'hybrid', goal: 'daily', fit: 'standard', priceId: 'budget', priceRange: '2 800 - 3 400 Kč', pros: ['Univerzální dříč', 'Legendární odolnost', 'Skvělá cena'], description: 'Nejoblíbenější bota na světě. Zvládne asfalt i lehké polní cesty. Ideální pro ty, co chtějí jedny boty na všechno.' },
  { id: 'adidas_adizero_sl', brand: 'Adidas', name: 'Adizero SL', surface: 'road', goal: 'speed', fit: 'standard', priceId: 'budget', priceRange: '2 500 - 3 200 Kč', pros: ['Velmi lehká', 'Pevné usazení nohy', 'Rychlá odezva'], description: 'Vstupenka do světa rychlosti od Adidasu. Lehká bota, která tě v tréninku pošle dopředu.' },
  { id: 'asics_cumulus_25', brand: 'Asics', name: 'Gel-Cumulus 25', surface: 'road', goal: 'daily', fit: 'standard', priceId: 'budget', priceRange: '3 200 - 3 900 Kč', pros: ['PureGEL™ technologie', 'Měkký došlap', 'Pohodlný svršek'], description: 'Klasika pro každodenní polykání kilometrů. Skvěle tlumí a odpouští chyby v technice.' },
  { id: 'hoka_clifton_9', brand: 'Hoka', name: 'Clifton 9', surface: 'road', goal: 'daily', fit: 'wide', priceId: 'midrange', priceRange: '4 200 - 4 800 Kč', pros: ['Maximální tlumení', 'Kolébkový tvar podrážky', 'Pohodlí'], description: 'Měkkost, kterou si zamiluješ. Hoka Clifton je synonymem pro komfortní běh, který šetří tvoje klouby.' },
  { id: 'asics_kayano_30', brand: 'Asics', name: 'Gel-Kayano 30', surface: 'road', goal: 'long', fit: 'stability', priceId: 'midrange', priceRange: '4 800 - 5 500 Kč', pros: ['Nejlepší podpora na trhu', '4D Guidance System', 'Prémiové materiály'], description: 'Král stability. Pokud se ti bortí klenba nebo šlapeš dovnitř (pronace), tohle je nejlepší volba pro tvé zdraví.' },
  { id: 'on_cloudmonster', brand: 'On', name: 'Cloudmonster', surface: 'road', goal: 'long', fit: 'standard', priceId: 'midrange', priceRange: '4 500 - 5 200 Kč', pros: ['Unikátní design', 'Masivní tlumení', 'Švýcarská kvalita'], description: 'Výrazný vzhled a ještě výraznější tlumení. Cloudmonster tě doslova vystřelí do dalšího kroku.' },
  { id: 'nike_vaporfly_3', brand: 'Nike', name: 'Vaporfly 3', surface: 'road', goal: 'speed', fit: 'standard', priceId: 'premium', priceRange: '6 500 - 7 500 Kč', pros: ['Karbonový plát', 'Extrémní návratnost energie', 'Neuvěřitelná lehkost'], description: 'Zbraň pro tvoje osobní rekordy. Bota, která změnila svět maratonu. Jen pro ty, co chtějí být nejrychlejší.' },
  { id: 'hoka_speedgoat_5', brand: 'Hoka', name: 'Speedgoat 5', surface: 'trail', goal: 'long', fit: 'standard', priceId: 'midrange', priceRange: '4 000 - 4 600 Kč', pros: ['Vibram® podrážka', 'Extrémní grip', 'Ochrana v terénu'], description: 'Nejlepší trailová bota současnosti. Podrží tě na kamenech, v blátě i na kořenech.' },
];

const TAGS = { road: 'Silnice', trail: 'Trail', hybrid: 'Kombinace', daily: 'Denní trénink', speed: 'Rychlost a závod', long: 'Dlouhé běhy / Ultra', standard: 'Standardní střih', wide: 'Široký střih', stability: 'Stabilní došlap' };

const STEPS = [
  { key: 'surface', title: 'Kde budeš nejčastěji <span class="text-blue">běhat?</span>', desc: 'Povrch určuje typ podrážky a míru tlumení.', options: [
    { id: 'road', icon: 'bi-signpost-split', title: 'Silnice', benefits: ['Hladký asfalt a beton', 'Vysoká návratnost energie', 'Dlouhá životnost podrážky'] },
    { id: 'trail', icon: 'bi-triangle', title: 'Trail', benefits: ['Nezpevněné lesní cesty', 'Agresivní grip (špunty)', 'Ochrana prstů a stability'] },
    { id: 'hybrid', icon: 'bi-tree', title: 'Kombinace', benefits: ['Univerzální vzorek', 'Přechody asfalt ↔ les', 'Ideální pro parky a cyklostezky'] },
  ] },
  { key: 'goal', title: 'Jaký je tvůj hlavní <span class="text-blue">cíl?</span>', desc: 'Pomůžeme ti vybrat botu s ideální váhou a dynamikou.', options: [
    { id: 'daily', icon: 'bi-person-walking', title: 'Denní trénink', benefits: ['Maximální komfort', 'Ochrana kloubů', 'Pro každodenní kilometry'] },
    { id: 'speed', icon: 'bi-lightning-charge', title: 'Rychlost a závod', benefits: ['Extrémně lehká váha', 'Karbonový plát / tuhost', 'Pro osobní rekordy'] },
    { id: 'long', icon: 'bi-trophy', title: 'Dlouhé běhy / Ultra', benefits: ['Maximální tlumení', 'Šetří nohy při únavě', 'Pro běhy nad 90 minut'] },
  ] },
  { key: 'price', title: 'Jaký je tvůj <span class="text-blue">rozpočet?</span>', desc: 'Kvalitní boty jsou investicí do tvého zdraví a radosti z pohybu.', options: [
    { id: 'budget', icon: 'bi-wallet2', title: '2 000 – 4 000 Kč', benefits: ['Ideální volba pro začátečníky', 'Skvělý poměr ceny a výkonu'] },
    { id: 'midrange', icon: 'bi-cash-stack', title: '4 000 – 6 000 Kč', benefits: ['Pokročilé technologie a tlumení', 'Vhodné pro pravidelný trénink'] },
    { id: 'premium', icon: 'bi-lightning-charge', title: '6 000 Kč a více', benefits: ['Karbonové pláty a nízká váha', 'Maximální výkon pro rekordy'] },
  ] },
];

function getRecommendedShoes(sel) {
  return SHOES
    .filter(s => !sel.price || s.priceId === sel.price)
    .map(s => ({ ...s, matchScore: (s.surface === sel.surface ? 50 : 0) + (s.goal === sel.goal ? 30 : 0) + (s.fit === sel.fit ? 20 : 0) }))
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 3);
}

// Self-check: road + speed + premium → Vaporfly 3 with 80 %.
console.assert(getRecommendedShoes({ surface: 'road', goal: 'speed', price: 'premium' })[0].id === 'nike_vaporfly_3', 'shoe scoring');

const img = (s) => `img/shoes/${s.id}.webp`;

(function () {
  let step = 0, selections = {}, allDone = false, results = [], winnerIdx = 0;
  const $ = (id) => document.getElementById(id);

  function renderStep() {
    const s = STEPS[step];
    $('stepTitle').innerHTML = allDone ? '<span class="text-blue">Hotovo!</span>' : s.title; // titles are our own static strings
    $('stepDesc').textContent = allDone ? 'Tvůj výběr je kompletní.' : s.desc;
    $('stepCounter').textContent = `KROK ${step + 1} / 3`;
    $('quizBack').disabled = step === 0 && !allDone;
    document.querySelectorAll('#stepDots .step-dot').forEach((d, i) => d.classList.toggle('done', i <= step));
    $('quizDone').classList.toggle('d-none', !allDone);
    $('quizOptions').classList.toggle('d-none', allDone);
    if (allDone) return;
    $('quizOptions').innerHTML = s.options.map(o => {
      const on = selections[s.key] === o.id;
      return `
      <div class="col-md-4 fade-in">
        <div class="rq-card select-card${on ? ' selected' : ''}" role="radio" aria-checked="${on}" tabindex="0" data-id="${o.id}">
          <div class="d-flex justify-content-between align-items-start mb-4">
            <span class="sel-icon"><i class="bi ${o.icon}"></i></span>
            <span class="sel-radio">${on ? '<i class="bi bi-check-lg"></i>' : ''}</span>
          </div>
          <h2 class="fs-4 fw-bold mb-3">${o.title}</h2>
          <ul class="list-unstyled check-list mb-0">${o.benefits.map(b => `<li><i class="bi bi-check"></i>${b}</li>`).join('')}</ul>
        </div>
      </div>`;
    }).join('');
  }

  function choose(id) {
    selections[STEPS[step].key] = id;
    renderStep();
    setTimeout(() => {
      if (step < STEPS.length - 1) step++; else allDone = true;
      renderStep();
    }, 400);
  }

  $('quizOptions').addEventListener('click', (e) => { const c = e.target.closest('.select-card'); if (c) choose(c.dataset.id); });
  $('quizOptions').addEventListener('keydown', (e) => {
    const c = e.target.closest('.select-card');
    if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); choose(c.dataset.id); }
  });
  $('quizBack').addEventListener('click', () => { if (allDone) allDone = false; else if (step > 0) step--; renderStep(); });

  function renderResults() {
    const w = results[winnerIdx];
    $('winner').innerHTML = `
      <div class="winner-score">${w.matchScore}%</div>
      <div class="row g-5 align-items-center">
        <div class="col-lg-6"><img src="${img(w)}" class="winner-img" alt="${w.brand} ${w.name}"></div>
        <div class="col-lg-6">
          <span class="text-blue fw-bold text-uppercase tracking-wide small">${w.brand}</span>
          <h2 class="display-5 fw-black mb-3">${w.name}</h2>
          <div class="d-flex flex-wrap gap-2 mb-4">
            <span class="tag"><i class="bi bi-map"></i>${TAGS[w.surface]}</span>
            <span class="tag"><i class="bi bi-speedometer2"></i>${TAGS[w.goal]}</span>
            <span class="tag"><i class="bi bi-tag"></i>${TAGS[w.fit]}</span>
          </div>
          <p class="text-gray fs-5 mb-4">${w.description}</p>
          <div class="d-grid gap-2">
            ${w.pros.map(p => `<div class="pro-item"><i class="bi bi-check-circle"></i>${p}</div>`).join('')}
            <div class="pro-item"><i class="bi bi-check-circle"></i>${w.priceRange}</div>
          </div>
        </div>
      </div>`;
    $('alternatives').innerHTML = results.map((s, i) => i === winnerIdx ? '' : `
      <div class="col-md-6">
        <div class="rq-card rq-card-sm hover alt-card p-4 d-flex align-items-center gap-4 h-100" role="button" tabindex="0" data-idx="${i}">
          <img src="${img(s)}" class="shoe-thumb" alt="${s.brand} ${s.name}">
          <div class="flex-grow-1">
            <span class="text-blue fw-bold text-uppercase" style="font-size:.65rem;letter-spacing:.1em">${s.brand}</span>
            <h3 class="fs-5 fw-bold mb-2">${s.name}</h3>
            <span class="tag" style="font-size:.6rem">${TAGS[s.surface]}</span>
            <span class="tag" style="font-size:.6rem">${TAGS[s.goal]}</span>
          </div>
          <div class="text-blue fw-black small">${s.matchScore}%</div>
        </div>
      </div>`).join('');
  }

  $('alternatives').addEventListener('click', (e) => {
    const c = e.target.closest('.alt-card');
    if (c) { winnerIdx = Number(c.dataset.idx); renderResults(); $('results').scrollIntoView({ behavior: 'smooth' }); }
  });
  $('alternatives').addEventListener('keydown', (e) => {
    const c = e.target.closest('.alt-card');
    if (c && e.key === 'Enter') { winnerIdx = Number(c.dataset.idx); renderResults(); }
  });

  $('showResults').addEventListener('click', () => {
    results = getRecommendedShoes(selections); winnerIdx = 0;
    renderResults();
    $('quiz').classList.add('d-none');
    $('results').classList.remove('d-none');
    $('results').scrollIntoView({ behavior: 'smooth' });
  });

  $('quizReset').addEventListener('click', () => {
    step = 0; selections = {}; allDone = false;
    $('results').classList.add('d-none');
    $('quiz').classList.remove('d-none');
    renderStep();
    $('quiz').scrollIntoView({ behavior: 'smooth' });
  });

  // All shoes grid + detail modal
  $('allShoes').innerHTML = SHOES.map(s => `
    <div class="col">
      <div class="rq-card rq-card-sm hover h-100 d-flex flex-column">
        <img src="${img(s)}" class="shoe-card-img" alt="${s.brand} ${s.name}" loading="lazy">
        <div class="p-4 pt-0 d-flex flex-column flex-grow-1">
          <span class="text-blue fw-bold text-uppercase small tracking-wide">${s.brand}</span>
          <h3 class="fs-5 fw-bold mb-1">${s.name}</h3>
          <p class="text-gray small mb-3">${s.priceRange}</p>
          <div class="d-flex flex-wrap gap-1 mb-3"><span class="tag">${TAGS[s.surface]}</span><span class="tag">${TAGS[s.goal]}</span></div>
          <button type="button" class="btn btn-outline-primary btn-sm mt-auto" data-bs-toggle="modal" data-bs-target="#shoeModal" data-shoe="${s.id}"><i class="bi bi-eye me-1"></i>Detail</button>
        </div>
      </div>
    </div>`).join('');

  $('shoeModal').addEventListener('show.bs.modal', (e) => {
    const s = SHOES.find(x => x.id === e.relatedTarget.dataset.shoe);
    $('shoeModalTitle').textContent = `${s.brand} ${s.name}`;
    $('shoeModalBody').innerHTML = `
      <div class="row g-4 align-items-center">
        <div class="col-md-5"><img src="${img(s)}" class="img-fluid" alt="${s.brand} ${s.name}"></div>
        <div class="col-md-7">
          <div class="d-flex flex-wrap gap-2 mb-3">
            <span class="tag"><i class="bi bi-map"></i>${TAGS[s.surface]}</span>
            <span class="tag"><i class="bi bi-speedometer2"></i>${TAGS[s.goal]}</span>
            <span class="tag"><i class="bi bi-tag"></i>${TAGS[s.fit]}</span>
          </div>
          <p class="text-gray">${s.description}</p>
          <div class="d-grid gap-2 mb-3">${s.pros.map(p => `<div class="pro-item"><i class="bi bi-check-circle"></i>${p}</div>`).join('')}</div>
          <p class="fw-bold mb-0"><i class="bi bi-cash-coin text-blue me-2"></i>${s.priceRange}</p>
        </div>
      </div>`;
  });

  // data-bs-dismiss blocks the link's navigation, so scroll to a fresh quiz ourselves.
  $('modalToQuiz').addEventListener('click', () => $('quizReset').click());

  renderStep();
})();
