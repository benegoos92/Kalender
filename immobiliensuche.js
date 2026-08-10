const STORAGE_KEY = 'stuttgart-immobilien-filter';

const defaultFilter = {
  zentrum: 'Stuttgart',
  umkreisKm: 20,
  typHaus: true,
  typWohnung: true,
  preisVon: null,
  preisBis: null,
  flaecheVon: null,
  flaecheBis: null,
  grundstueckVon: null,
  zimmerMin: null,
  baujahrAb: null,
  notizen: ''
};

let filter = loadFilter();

function loadFilter() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...defaultFilter, ...JSON.parse(raw) };
  } catch (e) {
    console.warn('Konnte gespeicherte Filter nicht laden', e);
  }
  return { ...defaultFilter };
}

function saveFilter() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filter));
  const status = document.getElementById('save-status');
  status.textContent = 'Gespeichert ✓';
  clearTimeout(saveFilter._t);
  saveFilter._t = setTimeout(() => { status.textContent = ''; }, 1500);
  renderSummary();
}

// field id -> [filter key, type]
const fieldMap = [
  ['zentrum', 'zentrum', 'text'],
  ['umkreis', 'umkreisKm', 'number'],
  ['typ-haus', 'typHaus', 'checkbox'],
  ['typ-wohnung', 'typWohnung', 'checkbox'],
  ['preis-von', 'preisVon', 'number'],
  ['preis-bis', 'preisBis', 'number'],
  ['flaeche-von', 'flaecheVon', 'number'],
  ['flaeche-bis', 'flaecheBis', 'number'],
  ['grundstueck-von', 'grundstueckVon', 'number'],
  ['zimmer-min', 'zimmerMin', 'number'],
  ['baujahr-ab', 'baujahrAb', 'number'],
  ['notizen', 'notizen', 'text']
];

function populateForm() {
  fieldMap.forEach(([id, key, type]) => {
    const el = document.getElementById(id);
    const value = filter[key];
    if (type === 'checkbox') {
      el.checked = !!value;
    } else {
      el.value = value === null || value === undefined ? '' : value;
    }
  });
}

function bindForm() {
  fieldMap.forEach(([id, key, type]) => {
    const el = document.getElementById(id);
    el.addEventListener('input', () => {
      if (type === 'checkbox') {
        filter[key] = el.checked;
      } else if (type === 'number') {
        filter[key] = el.value === '' ? null : Number(el.value);
      } else {
        filter[key] = el.value;
      }
      saveFilter();
    });
  });
}

function formatSummary(f) {
  const lines = [];
  lines.push(`Zentrum: ${f.zentrum || 'Stuttgart'} (Umkreis ca. ${f.umkreisKm || 20} km)`);

  const typen = [];
  if (f.typHaus) typen.push('Haus');
  if (f.typWohnung) typen.push('Wohnung');
  lines.push(`Objektart: ${typen.length ? typen.join(' + ') : '(keine ausgewählt)'}`);

  if (f.preisVon || f.preisBis) {
    const von = f.preisVon ? `${f.preisVon.toLocaleString('de-DE')} €` : 'offen';
    const bis = f.preisBis ? `${f.preisBis.toLocaleString('de-DE')} €` : 'offen';
    lines.push(`Kaufpreis: ${von} – ${bis}`);
  } else {
    lines.push('Kaufpreis: kein Limit');
  }

  if (f.flaecheVon || f.flaecheBis) {
    const von = f.flaecheVon ? `${f.flaecheVon} m²` : 'offen';
    const bis = f.flaecheBis ? `${f.flaecheBis} m²` : 'offen';
    lines.push(`Wohnfläche: ${von} – ${bis}`);
  } else {
    lines.push('Wohnfläche: kein Limit');
  }

  if (f.grundstueckVon) {
    lines.push(`Grundstück: mind. ${f.grundstueckVon} m² (nur Haus)`);
  }

  if (f.zimmerMin) {
    lines.push(`Zimmer: mind. ${f.zimmerMin}`);
  }

  if (f.baujahrAb) {
    lines.push(`Baujahr: ab ${f.baujahrAb}`);
  }

  if (f.notizen && f.notizen.trim()) {
    lines.push(`Weitere Kriterien: ${f.notizen.trim()}`);
  }

  return lines.join('\n');
}

function renderSummary() {
  document.getElementById('summary-text').textContent = formatSummary(filter);
}

document.getElementById('copy-btn').addEventListener('click', async () => {
  const text = 'Bitte aktualisiere die tägliche Immobiliensuche-Routine mit diesen Filtern:\n\n' + formatSummary(filter);
  try {
    await navigator.clipboard.writeText(text);
    const status = document.getElementById('save-status');
    status.textContent = 'In Zwischenablage kopiert ✓';
    clearTimeout(saveFilter._t);
    saveFilter._t = setTimeout(() => { status.textContent = ''; }, 2000);
  } catch (e) {
    alert('Kopieren fehlgeschlagen. Bitte den Text manuell aus der Zusammenfassung kopieren.');
  }
});

document.getElementById('export-btn').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(filter, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'immobilien-filter.json';
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById('import-input').addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const imported = JSON.parse(reader.result);
      if (typeof imported !== 'object' || Array.isArray(imported) || imported === null) {
        throw new Error('Ungültiges Format');
      }
      filter = { ...defaultFilter, ...imported };
      saveFilter();
      populateForm();
    } catch (err) {
      alert('Import fehlgeschlagen: ' + err.message);
    }
  };
  reader.readAsText(file);
  e.target.value = '';
});

document.getElementById('reset-btn').addEventListener('click', () => {
  if (confirm('Wirklich auf die Standard-Filter zurücksetzen?')) {
    filter = { ...defaultFilter };
    saveFilter();
    populateForm();
  }
});

populateForm();
bindForm();
renderSummary();
