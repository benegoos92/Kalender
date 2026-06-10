const STORAGE_KEY = 'mittelamerika-reiseplan';

const defaultData = [
  {
    name: 'Mexiko',
    dates: '4-5 Tage',
    transport: 'Start der Reise – Ankunft zur Hochzeit (z.B. Cancún oder Mérida).',
    collapsed: false,
    places: [
      {
        name: 'Tulum',
        dates: '2-3 Nächte',
        transport: 'Bus/Shuttle ab Cancún (ca. 2h)',
        stay: '',
        activities: 'Strand, Cenoten, Maya-Ruinen am Meer',
        notes: ''
      },
      {
        name: 'Bacalar',
        dates: '1-2 Nächte',
        transport: 'Bus von Tulum (ca. 2,5h)',
        stay: '',
        activities: 'Lagune der sieben Farben, Kajak/SUP',
        notes: ''
      }
    ]
  },
  {
    name: 'Belize',
    dates: '4-5 Tage',
    transport: 'Bus von Bacalar/Chetumal nach Belize City (ca. 3-4h)',
    collapsed: false,
    places: [
      {
        name: 'Caye Caulker',
        dates: '3-4 Nächte',
        transport: 'Wassertaxi ab Belize City (ca. 45 min)',
        stay: '',
        activities: 'Schnorcheln/Tauchen am Blue Hole, Karibik-Inselfeeling, Manatee-Tour',
        notes: ''
      }
    ]
  },
  {
    name: 'El Salvador',
    dates: '5-6 Tage',
    transport: 'Flug oder Bus über Guatemala (ggf. Zwischenstopp Flores/Tikal einplanen)',
    collapsed: false,
    places: [
      {
        name: 'El Tunco / El Zonte',
        dates: '3-4 Nächte',
        transport: 'Shuttle ab San Salvador Flughafen',
        stay: '',
        activities: 'Surfen, Strandleben, Sonnenuntergänge',
        notes: ''
      },
      {
        name: 'Ruta de las Flores / Santa Ana',
        dates: '2 Nächte',
        transport: 'Lokaler Bus',
        stay: '',
        activities: 'Vulkanwanderung Santa Ana, Kolonialdörfer, Kaffee',
        notes: ''
      }
    ]
  },
  {
    name: 'Honduras',
    dates: '5-7 Tage',
    transport: 'Bus über die Grenze nach Copán Ruinas',
    collapsed: false,
    places: [
      {
        name: 'Copán Ruinas',
        dates: '1-2 Nächte',
        transport: '',
        stay: '',
        activities: 'Maya-Ruinen besichtigen',
        notes: ''
      },
      {
        name: 'Utila / Roatán (Bay Islands)',
        dates: '4-5 Nächte',
        transport: 'Bus nach La Ceiba + Fähre zur Insel',
        stay: '',
        activities: 'Tauchen (günstige PADI-Kurse), Schnorcheln, Strand',
        notes: ''
      }
    ]
  },
  {
    name: 'Nicaragua',
    dates: '7-8 Tage',
    transport: 'Bus von La Ceiba/Tegucigalpa Richtung Grenze',
    collapsed: false,
    places: [
      {
        name: 'León',
        dates: '2 Nächte',
        transport: '',
        stay: '',
        activities: 'Vulkan-Boarding (Cerro Negro), Altstadt',
        notes: ''
      },
      {
        name: 'Granada',
        dates: '2 Nächte',
        transport: 'Bus (ca. 2h)',
        stay: '',
        activities: 'Kolonialstadt, Vulkan Mombacho, Bootstour Las Isletas',
        notes: ''
      },
      {
        name: 'Ometepe-Insel',
        dates: '2 Nächte',
        transport: 'Fähre ab San Jorge',
        stay: '',
        activities: 'Vulkanwanderung, Natur, Wasserfälle',
        notes: ''
      },
      {
        name: 'San Juan del Sur',
        dates: '2 Nächte',
        transport: 'Bus/Shuttle',
        stay: '',
        activities: 'Strand, Surfen, Sonnenuntergangs-Bars',
        notes: ''
      }
    ]
  },
  {
    name: 'Costa Rica',
    dates: '8-10 Tage',
    transport: 'Bus über die Grenze Peñas Blancas',
    collapsed: false,
    places: [
      {
        name: 'Santa Teresa / Montezuma',
        dates: '2-3 Nächte',
        transport: '',
        stay: '',
        activities: 'Strand, Surfen, Yoga',
        notes: ''
      },
      {
        name: 'Monteverde',
        dates: '2 Nächte',
        transport: 'Bus/Shuttle',
        stay: '',
        activities: 'Nebelwald, Hängebrücken, Zip-Lining',
        notes: ''
      },
      {
        name: 'La Fortuna / Arenal',
        dates: '2 Nächte',
        transport: 'Shuttle (ca. 3h, oft mit Bootsfahrt)',
        stay: '',
        activities: 'Vulkan Arenal, heiße Quellen, Wasserfälle',
        notes: ''
      },
      {
        name: 'Puerto Viejo (Karibikküste)',
        dates: '2-3 Nächte',
        transport: 'Bus (ca. 4-5h)',
        stay: '',
        activities: 'Entspannter Reggae-Vibe, Strände, Wildlife',
        notes: ''
      }
    ]
  },
  {
    name: 'Panama',
    dates: '6-8 Tage',
    transport: 'Bus über die Grenze Sixaola/Paso Canoas',
    collapsed: false,
    places: [
      {
        name: 'Bocas del Toro',
        dates: '3-4 Nächte',
        transport: 'Bus + Wassertaxi',
        stay: '',
        activities: 'Karibik-Inseln, Strand, Schnorcheln, Faultiere',
        notes: ''
      },
      {
        name: 'Panama City',
        dates: '2-3 Nächte',
        transport: 'Inlandsflug oder Bus (ca. 9-10h)',
        stay: '',
        activities: 'Panamakanal, Casco Viejo, Rückflug-Vorbereitung',
        notes: 'Endpunkt der Reise – Rückflug ab hier'
      }
    ]
  }
];

let data = loadData();

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn('Konnte gespeicherte Daten nicht laden', e);
  }
  return JSON.parse(JSON.stringify(defaultData));
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  const status = document.getElementById('save-status');
  status.textContent = 'Gespeichert ✓';
  clearTimeout(saveData._t);
  saveData._t = setTimeout(() => { status.textContent = ''; }, 1500);
}

const countryListEl = document.getElementById('country-list');
const countryTpl = document.getElementById('country-template');
const placeTpl = document.getElementById('place-template');

function render() {
  countryListEl.innerHTML = '';
  data.forEach((country, ci) => {
    countryListEl.appendChild(renderCountry(country, ci));
  });
}

function renderCountry(country, ci) {
  const node = countryTpl.content.firstElementChild.cloneNode(true);
  node.dataset.index = ci;

  const nameInput = node.querySelector('.country-name');
  nameInput.value = country.name;
  nameInput.addEventListener('input', () => { country.name = nameInput.value; saveData(); });

  const datesInput = node.querySelector('.country-dates');
  datesInput.value = country.dates || '';
  datesInput.addEventListener('input', () => { country.dates = datesInput.value; saveData(); });

  const transportInput = node.querySelector('.country-transport');
  transportInput.value = country.transport || '';
  transportInput.addEventListener('input', () => { country.transport = transportInput.value; saveData(); });

  const body = node.querySelector('.country-body');
  if (country.collapsed) body.classList.add('collapsed');

  const toggleBtn = node.querySelector('.btn-toggle');
  toggleBtn.textContent = country.collapsed ? '▸' : '▾';
  toggleBtn.addEventListener('click', () => {
    country.collapsed = !country.collapsed;
    body.classList.toggle('collapsed');
    toggleBtn.textContent = country.collapsed ? '▸' : '▾';
    saveData();
  });

  node.querySelector('.country-remove').addEventListener('click', () => {
    if (confirm(`"${country.name || 'Land'}" wirklich entfernen?`)) {
      data.splice(ci, 1);
      saveData();
      render();
    }
  });

  const placeListEl = node.querySelector('.place-list');
  country.places.forEach((place, pi) => {
    placeListEl.appendChild(renderPlace(country, place, pi));
  });

  node.querySelector('.btn-add-place').addEventListener('click', () => {
    country.places.push({ name: '', dates: '', transport: '', stay: '', activities: '', notes: '' });
    saveData();
    render();
  });

  enableDrag(node, countryListEl, data);

  return node;
}

function renderPlace(country, place, pi) {
  const node = placeTpl.content.firstElementChild.cloneNode(true);
  node.dataset.index = pi;

  const fields = [
    ['.place-name', 'name'],
    ['.place-dates', 'dates'],
    ['.place-transport', 'transport'],
    ['.place-stay', 'stay'],
    ['.place-activities', 'activities'],
    ['.place-notes', 'notes']
  ];

  fields.forEach(([selector, key]) => {
    const el = node.querySelector(selector);
    el.value = place[key] || '';
    el.addEventListener('input', () => { place[key] = el.value; saveData(); });
  });

  node.querySelector('.place-remove').addEventListener('click', () => {
    if (confirm(`"${place.name || 'Ort'}" wirklich entfernen?`)) {
      country.places.splice(pi, 1);
      saveData();
      render();
    }
  });

  const placeListEl = node.parentElement; // will be set after append, handled via event delegation below
  enableDrag(node, null, country.places);

  return node;
}

// Generic drag & drop reordering for siblings within the same parent
function enableDrag(node, _unused, arrayRef) {
  node.addEventListener('dragstart', (e) => {
    node.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
  });
  node.addEventListener('dragend', () => {
    node.classList.remove('dragging');
    reorderFromDOM();
  });
}

document.addEventListener('dragover', (e) => {
  const dragging = document.querySelector('.dragging');
  if (!dragging) return;
  e.preventDefault();

  const container = dragging.parentElement;
  const afterElement = getDragAfterElement(container, e.clientY);
  if (afterElement == null) {
    container.appendChild(dragging);
  } else {
    container.insertBefore(dragging, afterElement);
  }
});

function getDragAfterElement(container, y) {
  const els = [...container.querySelectorAll(':scope > [draggable="true"]:not(.dragging)')];
  return els.reduce((closest, child) => {
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height / 2;
    if (offset < 0 && offset > closest.offset) {
      return { offset, element: child };
    } else {
      return closest;
    }
  }, { offset: Number.NEGATIVE_INFINITY, element: null }).element;
}

// After any drag, rebuild `data` based on current DOM order
function reorderFromDOM() {
  const newData = [];
  countryListEl.querySelectorAll(':scope > .country-card').forEach((countryNode) => {
    const oldIndex = parseInt(countryNode.dataset.index, 10);
    const country = data[oldIndex];

    const placeListEl = countryNode.querySelector('.place-list');
    const newPlaces = [];
    placeListEl.querySelectorAll(':scope > .place-card').forEach((placeNode) => {
      const oldPi = parseInt(placeNode.dataset.index, 10);
      newPlaces.push(country.places[oldPi]);
    });
    country.places = newPlaces;
    newData.push(country);
  });
  data = newData;
  saveData();
  render();
}

document.getElementById('add-country').addEventListener('click', () => {
  data.push({ name: '', dates: '', transport: '', collapsed: false, places: [] });
  saveData();
  render();
});

document.getElementById('export-btn').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'mittelamerika-reiseplan.json';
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
      if (!Array.isArray(imported)) throw new Error('Ungültiges Format');
      data = imported;
      saveData();
      render();
    } catch (err) {
      alert('Import fehlgeschlagen: ' + err.message);
    }
  };
  reader.readAsText(file);
  e.target.value = '';
});

document.getElementById('reset-btn').addEventListener('click', () => {
  if (confirm('Wirklich auf den Standard-Reiseplan zurücksetzen? Eigene Änderungen gehen verloren.')) {
    data = JSON.parse(JSON.stringify(defaultData));
    saveData();
    render();
  }
});

render();
