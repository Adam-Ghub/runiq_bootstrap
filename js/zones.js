// Heart-rate zone calculator – same math as app/tepove-zony/_components/Zones.tsx (Karvonen).

const ZONES = [
  { id: 'Z1', cls: 'z1', name: 'Velmi lehké', lo: 0.40, hi: 0.50, desc: 'Velmi lehký pohyb, chůze nebo protažení.', benefits: ['Aktivní regenerace', 'Snížení stresu', 'Zlepšení prokrvení'] },
  { id: 'Z2', cls: 'z2', name: 'Vytrvalost', lo: 0.51, hi: 0.65, desc: 'Základní vytrvalost. Pálení tuku a budování srdce.', benefits: ['Maximální spalování tuků', 'Budování aerobního základu', 'Posílení srdce'] },
  { id: 'Z3', cls: 'z3', name: 'Aerobní', lo: 0.66, hi: 0.80, desc: 'Tempo maratonu. Zlepšení kondice a kapacity plic.', benefits: ['Zlepšení aerobní kapacity', 'Efektivnější dýchání', 'Zvýšení výdrže'] },
  { id: 'Z4', cls: 'z4', name: 'Anaerobní', lo: 0.81, hi: 0.90, desc: 'Tvrdý trénink pro zvýšení rychlosti a prahu únavy.', benefits: ['Zvýšení rychlosti', 'Tolerance laktátu', 'Síla nohou'] },
  { id: 'Z5', cls: 'z5', name: 'Maximální', lo: 0.90, hi: 1.00, desc: 'Krátké sprinty. Špičkový výkon organismu.', benefits: ['Zvýšení VO2 max', 'Nervosvalová koordinace', 'Explozivní síla'] },
];

function computeZones(age, restingHR, maxOverride) {
  const maxHR = maxOverride || Math.round(208 - 0.7 * age);
  const hrr = maxHR - restingHR;
  const bpm = (p) => Math.round(hrr * p + restingHR);
  return { maxHR, zones: ZONES.map((z, i) => ({ ...z, min: bpm(z.lo), max: i === 4 ? maxHR : bpm(z.hi) })) };
}

// Self-check: age 25, rest 60 → max 191, Z2 = 127–145 (verified against the Next.js version's formula).
console.assert(computeZones(25, 60).maxHR === 191 && computeZones(25, 60).zones[1].min === 127 && computeZones(25, 60).zones[1].max === 145, 'zones math');

function renderZones(result) {
  document.getElementById('zonesGrid').innerHTML = result.zones.map((z, i) => `
    <div class="col">
      <div class="rq-card hover p-4 h-100 d-flex flex-column fade-in" style="animation-delay:${i * 60}ms">
        <div class="zone-circle ${z.cls}">${z.id}</div>
        <div class="text-center mb-3">
          <h3 class="fs-4 fw-bold mb-1">${z.name}</h3>
          <span class="fw-black fs-5 ${z.cls}">${z.min}-${z.max} BPM</span>
        </div>
        <p class="text-gray small text-center mb-4">${z.desc}</p>
        <ul class="list-unstyled zone-benefits flex-grow-1 mb-4">
          ${z.benefits.map(b => `<li><i class="bi bi-check-circle-fill fs-5 ${z.cls}"></i>${b}</li>`).join('')}
        </ul>
        <div class="zone-bar ${z.cls}"><div style="width:${(i + 1) * 20}%"></div></div>
      </div>
    </div>`).join('');
}

(function () {
  const form = document.getElementById('calcForm');
  const toggle = document.getElementById('maxToggle');
  const ageInput = document.getElementById('ageInput');
  const restInput = document.getElementById('restInput');
  const ageLabel = document.getElementById('ageLabel');
  const error = document.getElementById('calcError');
  let ageValue = '25', maxValue = '185';

  // The first field switches between "Věk" and "Max. tep", like the original.
  toggle.addEventListener('change', function () {
    if (toggle.checked) {
      ageValue = ageInput.value;
      ageLabel.textContent = 'Max. tep';
      ageInput.value = maxValue; ageInput.min = 100; ageInput.max = 230;
    } else {
      maxValue = ageInput.value;
      ageLabel.textContent = 'Věk';
      ageInput.value = ageValue; ageInput.min = 10; ageInput.max = 100;
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    const first = Number(ageInput.value);
    const rest = Number(restInput.value);
    if (!ageInput.checkValidity() || !restInput.checkValidity()) {
      error.textContent = toggle.checked
        ? 'Zadejte maximální tep 100–230 a klidový tep 30–120.'
        : 'Zadejte věk 10–100 let a klidový tep 30–120.';
      error.classList.remove('d-none');
      return;
    }
    const result = toggle.checked ? computeZones(0, rest, first) : computeZones(first, rest);
    if (result.maxHR <= rest) {
      error.textContent = 'Maximální tep musí být vyšší než klidový tep.';
      error.classList.remove('d-none');
      return;
    }
    error.classList.add('d-none');
    renderZones(result);
    document.getElementById('zonesResult').classList.remove('d-none'); // hidden until the first calculation
    document.getElementById('zonesSummary').textContent = `Maximální tep ${result.maxHR} BPM, klidový tep ${rest} BPM.`;
    document.getElementById('zonesResult').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.getElementById('backToCalc').addEventListener('click', function (e) {
    e.preventDefault();
    bootstrap.Tab.getOrCreateInstance(document.getElementById('tab-calc')).show();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

})();
