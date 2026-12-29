/* =========================================================
   AGY Preferences Studio — Client Application (Zero-Build ESM)
   Privacy-safe public defaults; private sync via user's own
   private GitHub repo (token stored ONLY in localStorage).
   ========================================================= */

const STORAGE_KEY = 'agy_prefs_studio_v1';
const SYNC_KEY = 'agy_prefs_sync_v1';
const THEME_KEY = 'agy_prefs_theme_v1';

const TIER_META = {
  1: { label: 'Tier 1 · Favorites', short: 'T1 ★', cls: 't1', color: 'var(--t1-bg)' },
  2: { label: 'Tier 2 · Strong Nearby', short: 'T2', cls: 't2', color: 'var(--t2-bg)' },
  3: { label: 'Tier 3 · Central Fallback', short: 'T3', cls: 't3', color: 'var(--t3-bg)' },
  0: { label: 'Avoid / Low Priority', short: 'Avoid', cls: 't0', color: 'var(--t0-bg)' },
};

const QUICK_ADD_SCALES = {
  'dublin-apartment': [
    { id: 'naturalLight', label: 'Natural Light / South-Facing', score: 7.5, description: 'Bright rooms, large windows, sunny orientation' },
    { id: 'berRating', label: 'BER Energy Rating', score: 6.5, description: 'Warmth, insulation, lower heating bills (A–C3)' },
    { id: 'modernCondition', label: 'Modern / Renovated', score: 7.0, description: 'Updated kitchen, bathroom, clean modern finish' },
    { id: 'balcony', label: 'Balcony / Outdoor Space', score: 6.0, description: 'Private balcony, terrace, or courtyard access' },
    { id: 'quietStreet', label: 'Quiet Street', score: 6.5, description: 'Peaceful residential street, low traffic noise' },
    { id: 'transit', label: 'Transit / DART / Luas', score: 7.0, description: 'Fast walk to DART, Luas, or key bus corridors' },
  ],
  generic: [
    { id: 'quality', label: 'Overall Quality', score: 8.5, description: 'Core craftsmanship, reliability, or standard' },
    { id: 'value', label: 'Value / Price', score: 7.5, description: 'Good cost-to-benefit balance' },
    { id: 'convenience', label: 'Convenience / Location', score: 7.0, description: 'Ease of access and time saved' },
    { id: 'vibe', label: 'Atmosphere / Style', score: 6.5, description: 'Aesthetics, comfort, and overall feel' },
  ],
};

const SEG_COLORS = ['#0F6A52', '#2563EB', '#C86D3B', '#7C3AED', '#0E7490', '#D97706', '#DB2777', '#4B5563'];

const DUBLIN_ZONES = [
  {
    id: 'north-west',
    label: 'D7 / D8 / D9',
    sub: 'Smithfield · Drumcondra',
    path: 'M 42,68 L 154,68 L 154,142 L 42,142 Z',
    lx: 98, ly: 102,
  },
  {
    id: 'north-coast',
    label: 'Clontarf & D3',
    sub: 'Fairview · Marino',
    path: 'M 158,42 L 298,42 L 320,104 L 240,126 L 158,126 Z',
    lx: 234, ly: 82,
  },
  {
    id: 'ifsc-docklands',
    label: 'IFSC / Docklands',
    sub: 'Salesforce · D1',
    path: 'M 158,130 L 244,130 L 244,158 L 158,158 Z',
    lx: 201, ly: 147,
  },
  {
    id: 'd2-canal',
    label: 'D2 & Grand Canal',
    sub: 'Merrion Sq · Baggot',
    path: 'M 154,167 L 250,167 L 244,218 L 154,218 Z',
    lx: 200, ly: 192,
  },
  {
    id: 'canal-south',
    label: 'Portobello & D6',
    sub: 'Ranelagh · Rathmines',
    path: 'M 72,167 L 150,167 L 150,256 L 72,256 Z',
    lx: 111, ly: 211,
  },
  {
    id: 'd4-bay',
    label: 'Dublin 4 & Bay',
    sub: 'Ballsbridge · Sandymount',
    path: 'M 248,176 L 314,196 L 306,258 L 154,258 L 154,222 L 248,222 Z',
    lx: 244, ly: 236,
  },
  {
    id: 'outer',
    label: 'Outer Suburbs',
    sub: 'Raheny · Dún Laoghaire · etc.',
    path: 'M 14,198 L 68,198 L 68,266 L 14,266 Z',
    lx: 41, ly: 232,
  },
];

/* Privacy-safe public default (NO exact street address, NO email, NO token) */
function createDublinTemplate() {
  return {
    id: 'dublin-apartment',
    name: 'Dublin Apartment',
    icon: '🏠',
    kind: 'dublin-apartment',
    summary: 'Whole 1-bed apartment to rent in nice Dublin areas (Clontarf, Grand Canal, Portobello, Merrion Square, Sandymount, Salesforce/IFSC), around €1,800/mo, above-ground.',
    scales: [
      { id: 'area', label: 'Neighborhood / Area Quality', score: 9.5, description: 'Nice, safe, walkable neighborhoods in Tier 1 & Tier 2' },
      { id: 'price', label: 'Monthly Rent vs Budget', score: 9.0, description: 'Value and closeness to target rent / budget cap' },
      { id: 'unitType', label: '1-Bedroom Whole Apartment', score: 8.5, description: 'Self-contained 1-bed apartment suitable for a couple' },
      { id: 'floorLevel', label: 'Above-Ground Floor', score: 7.5, description: 'Avoid basement, underground, lower-ground, or sub-ground units' },
      { id: 'walkAnchor', label: 'Walk from Anchor', score: 5.5, description: 'Walking distance from your Dublin anchor area' },
    ],
    budget: { min: 1500, target: 1800, max: 1800, stretchMax: 1950, mode: 'target', rewardCheaperInTier1: true },
    anchor: { label: 'Clontarf, Dublin 3', lat: 53.3635, lon: -6.2150, maxWalkKm: 6.0, secondaryLabel: 'Grand Canal Dock / Barrow St' },
    areas: [
      { name: 'Clontarf', zone: 'north-coast', tier: 1 },
      { name: 'Portobello', zone: 'canal-south', tier: 1 },
      { name: 'Merrion Square', zone: 'd2-canal', tier: 1 },
      { name: 'Baggot Street', zone: 'd2-canal', tier: 1 },
      { name: 'Grand Canal Dock / Barrow St', zone: 'd2-canal', tier: 1 },
      { name: 'Sandymount', zone: 'd4-bay', tier: 1 },
      { name: 'Ballsbridge', zone: 'd4-bay', tier: 1 },
      { name: 'Salesforce / Spencer Dock / IFSC', zone: 'ifsc-docklands', tier: 1 },
      { name: 'North Wall Quay', zone: 'ifsc-docklands', tier: 1 },
      { name: 'Dublin 2 (Core)', zone: 'd2-canal', tier: 1 },
      { name: 'Dublin 4 (Core)', zone: 'd4-bay', tier: 1 },
      { name: 'Fairview', zone: 'north-coast', tier: 2 },
      { name: 'Marino', zone: 'north-coast', tier: 2 },
      { name: 'Ranelagh', zone: 'canal-south', tier: 2 },
      { name: 'Rathmines', zone: 'canal-south', tier: 2 },
      { name: 'Rathgar', zone: 'canal-south', tier: 2 },
      { name: 'Donnybrook', zone: 'd4-bay', tier: 2 },
      { name: 'Dartry', zone: 'canal-south', tier: 2 },
      { name: 'Drumcondra', zone: 'north-west', tier: 3 },
      { name: 'Phibsborough', zone: 'north-west', tier: 3 },
      { name: 'Smithfield', zone: 'north-west', tier: 3 },
      { name: 'Stoneybatter', zone: 'north-west', tier: 3 },
      { name: 'Dublin 1', zone: 'ifsc-docklands', tier: 3 },
      { name: 'Dublin 3 (Other)', zone: 'north-coast', tier: 3 },
      { name: 'Dublin 6 / 6W', zone: 'canal-south', tier: 3 },
      { name: 'Dublin 7', zone: 'north-west', tier: 3 },
      { name: 'Dublin 8 (Other)', zone: 'north-west', tier: 3 },
      { name: 'East Wall', zone: 'ifsc-docklands', tier: 3 },
      { name: 'Raheny (D5)', zone: 'outer', tier: 0 },
      { name: 'Dún Laoghaire', zone: 'outer', tier: 0 },
      { name: 'Glasnevin', zone: 'outer', tier: 0 },
      { name: 'Tallaght', zone: 'outer', tier: 0 },
      { name: 'Commuter Towns (Drogheda, Navan, Naas, Newbridge, Bray)', zone: 'outer', tier: 0 },
    ],
    unitTypes: { oneBedApt: 10, oneBedFlatHouse: 7, twoBedApt: 8, studio: 3, roomShare: 0 },
    floorRule: 'avoid-basement',
    hardFilters: { excludeLetAgreed: true, excludeStudentOnly: true, excludeRoomShares: true, excludeShortTerm: true },
    mustHaves: [
      'Whole self-contained unit (suitable for a couple)',
      'Above-ground floor (not basement/lower-ground)',
      '1 bedroom + 1 bathroom',
    ],
    dealBreakers: [
      'Basement / underground / sub-ground unit',
      'Room share / house share',
      'Student-only accommodation',
      'Let Agreed',
    ],
    customParams: [],
    notes: 'Prefer bright, clean 1-bed close to Clontarf or the Grand Canal / Portobello / IFSC tech corridor.',
    daftSearchBase: {
      locations: [
        'dublin',
        'dublin-city',
        'south-co-dublin-dublin',
        'north-co-dublin-dublin',
        'south-dublin-city-dublin',
        'north-dublin-city-dublin',
        'west-co-dublin-dublin',
        'dublin-city-centre-dublin',
        'dublin-commuter-towns-dublin',
      ],
      adState: 'published',
    },
  };
}

const PROFILE_TEMPLATES = [
  {
    key: 'dublin-apartment',
    label: 'Dublin Apartment',
    icon: '🏠',
    build: () => ({ ...createDublinTemplate(), id: 'dublin-' + Date.now().toString(36) }),
  },
  {
    key: 'travel',
    label: 'Travel / Trips',
    icon: '✈️',
    build: () => ({
      id: 'travel-' + Date.now().toString(36),
      name: 'Travel / Trips',
      icon: '✈️',
      kind: 'generic',
      summary: 'Direct flights, walkable neighborhoods, authentic local culture, and great value stays.',
      scales: [
        { id: 'walkability', label: 'Walkability & Location', score: 9.0, description: 'Stay central, explore on foot' },
        { id: 'value', label: 'Value for Money', score: 8.0, description: 'Smart balance of cost and comfort' },
        { id: 'food', label: 'Local Food & Cafés', score: 8.5, description: 'Great neighborhood dining spots' },
        { id: 'authenticity', label: 'Authentic / Non-Touristy', score: 7.5, description: 'Real local vibe over tourist traps' },
        { id: 'directTransit', label: 'Easy Transit / Direct Flights', score: 7.0, description: 'Minimize transfers and travel friction' },
      ],
      mustHaves: ['Clean, quiet accommodation', 'Fast airport access'],
      dealBreakers: ['Long layovers', 'Overly loud nightlife street'],
      customParams: [
        { key: 'Typical Duration', value: '3–5 days' },
        { key: 'Budget Style', value: 'Mid-range smart' },
      ],
      notes: '',
    }),
  },
  {
    key: 'food',
    label: 'Food & Dining',
    icon: '🍽️',
    build: () => ({
      id: 'food-' + Date.now().toString(36),
      name: 'Food & Dining',
      icon: '🍽️',
      kind: 'generic',
      summary: 'Authentic, high-flavor food in relaxed atmospheres with fair pricing.',
      scales: [
        { id: 'taste', label: 'Flavor & Quality', score: 9.5, description: 'Fresh ingredients and memorable taste' },
        { id: 'value', label: 'Price / Value', score: 8.0, description: 'Fair portion-to-price ratio' },
        { id: 'atmosphere', label: 'Atmosphere & Vibe', score: 7.5, description: 'Warm, relaxed, not overly formal' },
        { id: 'authenticity', label: 'Authenticity', score: 8.5, description: 'True to its culinary roots' },
      ],
      mustHaves: ['Good fresh ingredients', 'Easy to talk over table'],
      dealBreakers: ['Tourist-trap pricing', 'Rushed service'],
      customParams: [
        { key: 'Preferred Cuisines', value: 'French, Vietnamese, Korean, Irish pub' },
      ],
      notes: '',
    }),
  },
  {
    key: 'agy-style',
    label: 'AGY Assistant Style',
    icon: '🤖',
    build: () => ({
      id: 'agy-' + Date.now().toString(36),
      name: 'AGY Assistant Style',
      icon: '🤖',
      kind: 'generic',
      summary: 'Concise, proactive, visual-first outputs with clickable links and clear defaults.',
      scales: [
        { id: 'conciseness', label: 'Concise & Scannable', score: 9.0, description: 'Lead with the answer, skip fluff' },
        { id: 'visuals', label: 'Visual Verification', score: 8.5, description: 'Verify UI/renders visually before reporting done' },
        { id: 'autonomy', label: 'Proactive Execution', score: 8.0, description: 'Make sensible calls, ask only when ambiguous' },
        { id: 'mobile', label: 'Mobile-Friendly Outputs', score: 7.5, description: 'Clean phone layouts when building web apps' },
      ],
      mustHaves: ['Clickable file/URL links', 'Honest blocker reporting'],
      dealBreakers: ['Unverified claims', 'Giant walls of text'],
      customParams: [
        { key: 'Default Browser', value: 'Antigravity sidecar' },
      ],
      notes: '',
    }),
  },
  {
    key: 'blank',
    label: 'Custom Blank',
    icon: '✨',
    build: () => ({
      id: 'custom-' + Date.now().toString(36),
      name: 'My Profile',
      icon: '✨',
      kind: 'generic',
      summary: 'Custom preference profile with weighted priority scales.',
      scales: [
        { id: 'priority1', label: 'Top Priority', score: 8.0, description: 'Most important criterion' },
        { id: 'priority2', label: 'Second Priority', score: 6.0, description: 'Supporting criterion' },
        { id: 'priority3', label: 'Third Priority', score: 5.0, description: 'Nice-to-have criterion' },
      ],
      mustHaves: [],
      dealBreakers: [],
      customParams: [],
      notes: '',
    }),
  },
];

/* =========================================================
   State & Persistence
   ========================================================= */
let data = loadData();
let syncCfg = loadSyncCfg();
let activeTab = 'view';
let areaFilter = 'all';
let promptPreviewMode = 'context'; // 'context' | 'daft' | 'json'
let sharedProfilePreview = null;
let selectedTemplateKey = 'travel';
let syncState = syncCfg.token ? 'idle' : 'local';
let autoPushTimer = null;
let toastTimer = null;

/* Scorer sandbox state */
let scorerDublin = {
  rent: 1750,
  areaName: 'Portobello',
  unitType: 'oneBedApt',
  isBasement: false,
  walkKm: 4.8,
  letAgreed: false,
  extras: {},
};
let scorerGeneric = {};

function defaultData() {
  return {
    version: 1,
    updatedAt: new Date().toISOString(),
    emailPromptTo: '',
    activeProfileId: 'dublin-apartment',
    profiles: [createDublinTemplate()],
  };
}

function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultData();
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.profiles) || parsed.profiles.length === 0) return defaultData();
    return parsed;
  } catch {
    return defaultData();
  }
}

function saveData(markDirty = true) {
  if (markDirty) data.updatedAt = new Date().toISOString();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('localStorage save failed', e);
  }
  if (markDirty && syncCfg.token) {
    setSyncState('dirty', 'Unsaved');
    if (syncCfg.autoSync) {
      clearTimeout(autoPushTimer);
      autoPushTimer = setTimeout(() => { pushToGitHub({ silent: true }); }, 1500);
    }
  }
}

function loadSyncCfg() {
  try {
    const raw = localStorage.getItem(SYNC_KEY);
    if (!raw) return { repo: 'avalet/my-preferences-data', token: '', autoSync: true, lastSyncedAt: null, lastSha: null };
    return { repo: 'avalet/my-preferences-data', token: '', autoSync: true, lastSyncedAt: null, lastSha: null, ...JSON.parse(raw) };
  } catch {
    return { repo: 'avalet/my-preferences-data', token: '', autoSync: true, lastSyncedAt: null, lastSha: null };
  }
}

function saveSyncCfg() {
  try {
    localStorage.setItem(SYNC_KEY, JSON.stringify(syncCfg));
  } catch {}
}

function getActiveProfile() {
  if (sharedProfilePreview) return sharedProfilePreview;
  return data.profiles.find((p) => p.id === data.activeProfileId) || data.profiles[0];
}

function setSyncState(state, text) {
  syncState = state;
  const pill = document.getElementById('sync-status-btn');
  const txt = document.getElementById('sync-status-text');
  if (pill) pill.dataset.state = state;
  if (txt) txt.textContent = text;
}

/* =========================================================
   Helpers: UTF-8 Base64URL, Escaping, Weights, Daft URL
   ========================================================= */
function esc(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function utf8ToBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
  return btoa(bin);
}

function base64ToUtf8(b64) {
  const clean = b64.replace(/\s+/g, '');
  const bin = atob(clean);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new TextDecoder('utf-8').decode(bytes);
}

function encodeShareParam(profile) {
  // Strictly serialize ONLY the active profile (no token, no syncCfg, no email!)
  const safeClone = JSON.parse(JSON.stringify(profile));
  const b64 = utf8ToBase64(JSON.stringify(safeClone));
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeShareParam(param) {
  let b64 = param.replace(/-/g, '+').replace(/_/g, '/');
  while (b64.length % 4) b64 += '=';
  return JSON.parse(base64ToUtf8(b64));
}

function computeNormalizedWeights(scales) {
  const arr = scales || [];
  const sum = arr.reduce((acc, s) => acc + Math.max(0, Number(s.score) || 0), 0);
  if (sum <= 0) return arr.map((s) => ({ ...s, pts: 0, pct: 0 }));
  const raw = arr.map((s) => ((Math.max(0, Number(s.score) || 0)) / sum) * 100);
  const floored = raw.map((v) => Math.floor(v));
  let remainder = 100 - floored.reduce((a, b) => a + b, 0);
  const order = raw.map((v, i) => ({ i, frac: v - Math.floor(v) })).sort((a, b) => b.frac - a.frac);
  for (let k = 0; k < remainder && k < order.length; k++) floored[order[k].i] += 1;
  return arr.map((s, i) => ({ ...s, pts: floored[i], pct: raw[i] }));
}

function fmtEur(n) {
  return '€' + Math.round(Number(n) || 0).toLocaleString('en-IE');
}

function buildDaftUrl(profile, { stretch = false } = {}) {
  const base = profile.daftSearchBase || {
    locations: ['dublin', 'dublin-city'],
    adState: 'published',
  };
  const params = new URLSearchParams();
  for (const loc of base.locations || []) params.append('location', loc);
  params.set('adState', base.adState || 'published');
  const minR = Number(profile.budget?.min ?? 1500);
  const maxR = stretch
    ? Math.max(Number(profile.budget?.stretchMax ?? 1950), Number(profile.budget?.max ?? 1800))
    : Number(profile.budget?.max ?? 1800);
  params.set('rentalPrice_from', String(minR));
  params.set('rentalPrice_to', String(maxR));
  return `https://www.daft.ie/property-for-rent/ireland?${params.toString()}`;
}

function getFloorRuleLabel(rule) {
  if (rule === 'strict-no-basement') return 'Strictly No Basement';
  if (rule === 'any') return 'Any Floor OK';
  return 'Strongly Avoid Basement';
}

function generateAutoSummary(p) {
  if (p.kind !== 'dublin-apartment') return p.summary || '';
  const t1 = (p.areas || []).filter((a) => a.tier === 1).map((a) => a.name).slice(0, 6).join(', ');
  const floorTxt = p.floorRule === 'strict-no-basement'
    ? 'strictly above-ground (no basements)'
    : p.floorRule === 'any'
      ? 'any floor level'
      : 'above-ground preferred (avoid basements)';
  const b = p.budget || { min: 1500, target: 1800, max: 1800, mode: 'target' };
  const budgetTxt = b.mode === 'target'
    ? `${fmtEur(b.min)}–${fmtEur(b.max)}/mo (target ~${fmtEur(b.target)})`
    : `${fmtEur(b.min)}–${fmtEur(b.max)}/mo (lower rent rewarded)`;
  return `Whole 1-bed apartment in ${t1 || 'preferred Dublin areas'}${t1 ? ', etc.' : ''}; ${budgetTxt}; ${floorTxt}.`;
}

function buildAgyContextText(p) {
  const weighted = computeNormalizedWeights(p.scales);
  const lines = [];
  lines.push(`# My Preferences: ${p.icon || ''} ${p.name}`);
  lines.push(`_Updated: ${(data.updatedAt || '').slice(0, 10)}_`);
  lines.push('');
  lines.push(`**Summary:** ${p.kind === 'dublin-apartment' ? generateAutoSummary(p) : (p.summary || '')}`);
  lines.push('');
  lines.push('## Priority Scales (0–10 → normalized /100 pts)');
  for (const s of weighted) {
    lines.push(`- **${s.label}:** ${Number(s.score).toFixed(1)}/10 (${s.pts} pts/100)${s.description ? ` — ${s.description}` : ''}`);
  }
  if (p.kind === 'dublin-apartment') {
    const b = p.budget || {};
    lines.push('');
    lines.push('## Budget & Anchor');
    lines.push(`- **Rent Range:** ${fmtEur(b.min)}–${fmtEur(b.max)}/mo | **Target:** ~${fmtEur(b.target)}/mo | **Stretch Cap:** ${fmtEur(b.stretchMax)}/mo`);
    lines.push(`- **Pricing Mode:** ${b.mode === 'target' ? 'Target close to €' + b.target : 'Reward lower rent in good areas'}${b.rewardCheaperInTier1 ? ' (bonus for cheaper Tier-1 places)' : ''}`);
    lines.push(`- **Walking Anchor:** ${p.anchor?.label || 'Clontarf, Dublin 3'} (ideal ≤ ${p.anchor?.maxWalkKm ?? 6} km)`);
    if (p.anchor?.secondaryLabel) lines.push(`- **Secondary Area / Commute:** ${p.anchor.secondaryLabel}`);
    lines.push(`- **Floor Rule:** ${getFloorRuleLabel(p.floorRule)}`);
    lines.push('');
    lines.push('## Dublin Area Tiers');
    for (const t of [1, 2, 3, 0]) {
      const names = (p.areas || []).filter((a) => a.tier === t).map((a) => a.name);
      if (names.length) lines.push(`- **${TIER_META[t].label}:** ${names.join(', ')}`);
    }
    const ut = p.unitTypes || {};
    lines.push('');
    lines.push(`## Unit Type Preference (0–10)`);
    lines.push(`1-Bed Apt: ${ut.oneBedApt ?? 10} · 1-Bed Flat/House: ${ut.oneBedFlatHouse ?? 7} · 2-Bed Apt: ${ut.twoBedApt ?? 8} · Studio: ${ut.studio ?? 3} · Room Share: ${ut.roomShare ?? 0}`);
    const hf = p.hardFilters || {};
    const activeHf = [];
    if (hf.excludeLetAgreed) activeHf.push('Exclude Let Agreed');
    if (hf.excludeStudentOnly) activeHf.push('Exclude Student-Only');
    if (hf.excludeRoomShares) activeHf.push('Exclude Room Shares');
    if (hf.excludeShortTerm) activeHf.push('Exclude Short-Term Lets');
    if (activeHf.length) lines.push(`- **Hard Filters:** ${activeHf.join(' · ')}`);
  }
  if ((p.customParams || []).length) {
    lines.push('');
    lines.push('## Parameters');
    for (const kv of p.customParams) lines.push(`- **${kv.key}:** ${kv.value}`);
  }
  if ((p.mustHaves || []).length) {
    lines.push('');
    lines.push('## Must-Haves');
    for (const m of p.mustHaves) lines.push(`- ${m}`);
  }
  if ((p.dealBreakers || []).length) {
    lines.push('');
    lines.push('## Deal-Breakers');
    for (const d of p.dealBreakers) lines.push(`- ${d}`);
  }
  if (p.notes) {
    lines.push('');
    lines.push(`## Notes\n${p.notes}`);
  }
  return lines.join('\n');
}

function buildDaftScanPrompt(p) {
  const urlMain = buildDaftUrl(p, { stretch: false });
  const stretch = Number(p.budget?.stretchMax ?? 0) > Number(p.budget?.max ?? 0);
  const urlStretch = buildDaftUrl(p, { stretch: true });
  return [
    `Scan live daft.ie listings right now and rank the best current matches using my exact preferences below:`,
    '',
    buildAgyContextText(p),
    '',
    `## Search URLs to Check`,
    `- Primary (${fmtEur(p.budget?.min)}–${fmtEur(p.budget?.max)}): ${urlMain}`,
    stretch ? `- Stretch (up to ${fmtEur(p.budget?.stretchMax)}): ${urlStretch}` : '',
    '',
    `Please check each top Tier 1 / Tier 2 candidate's listing page to confirm:`,
    `1. Above-ground vs basement / lower-ground floor status`,
    `2. Available (not Let Agreed / student-only / short-term)`,
    `3. Score out of 100 using my normalized weights above, with walking estimate from ${p.anchor?.label || 'Clontarf, Dublin 3'}.`,
  ].filter(Boolean).join('\n');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2300);
}

async function copyText(text, label = 'Copied!') {
  try {
    await navigator.clipboard.writeText(text);
    showToast(label);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(label);
    } catch {
      showToast('Copy failed — select text manually');
    }
    ta.remove();
  }
}

/* =========================================================
   SVG Visualizations: Radar Chart & Dublin District Map
   ========================================================= */
function shortScaleLabel(s) {
  const map = {
    area: 'Area',
    price: 'Rent',
    unitType: '1-Bed Apt',
    floorLevel: 'Above Ground',
    walkAnchor: 'Walk Anchor',
    naturalLight: 'Light',
    berRating: 'BER',
    modernCondition: 'Modern',
    balcony: 'Balcony',
    quietStreet: 'Quiet',
    transit: 'Transit',
  };
  if (map[s.id]) return map[s.id];
  const raw = String(s.label || '').split(/[\/(]/)[0].trim();
  return raw.length > 12 ? raw.slice(0, 11).trim() + '…' : raw;
}

function buildRadarSvg(scales) {
  const items = (scales || []).slice(0, 8);
  const n = items.length;
  if (n < 3) {
    return `<div style="font-size:13px;color:var(--ink-muted);padding:18px;text-align:center;">Add at least 3 criteria to render the radar chart.</div>`;
  }
  const cx = 180, cy = 138, R = 76;
  const angleFor = (i) => (-Math.PI / 2) + (i * 2 * Math.PI) / n;
  const pt = (r, i) => {
    const a = angleFor(i);
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  };

  let grid = '';
  for (const level of [0.25, 0.5, 0.75, 1.0]) {
    const pts = items.map((_, i) => pt(R * level, i).map((v) => v.toFixed(1)).join(',')).join(' ');
    grid += `<polygon points="${pts}" fill="none" stroke="var(--border-strong)" stroke-width="${level === 1 ? 1.2 : 0.8}" stroke-dasharray="${level === 1 ? 'none' : '3 3'}" opacity="0.8"/>`;
  }

  let axes = '';
  let labels = '';
  for (let i = 0; i < n; i++) {
    const [x, y] = pt(R, i);
    axes += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--border-strong)" stroke-width="0.9" opacity="0.7"/>`;
    const a = angleFor(i);
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    const [lx, ly] = pt(R + 18, i);
    const shortName = shortScaleLabel(items[i]);
    const anchor = cos < -0.25 ? 'end' : cos > 0.25 ? 'start' : 'middle';
    const yBase = sin < -0.6 ? ly - 8 : sin > 0.6 ? ly + 10 : ly + 1;
    labels += `<text x="${lx.toFixed(1)}" y="${yBase.toFixed(1)}" text-anchor="${anchor}" fill="var(--ink-secondary)" font-size="11" font-weight="600">${esc(shortName)}</text>`;
    labels += `<text x="${lx.toFixed(1)}" y="${(yBase + 13).toFixed(1)}" text-anchor="${anchor}" fill="var(--primary)" font-family="var(--font-mono)" font-size="10" font-weight="700">${Number(items[i].score).toFixed(1)}</text>`;
  }

  const dataPts = items.map((it, i) => pt((Math.max(0, Math.min(10, Number(it.score) || 0)) / 10) * R, i));
  const polyStr = dataPts.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ');
  const dots = dataPts.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4.5" fill="var(--primary)" stroke="var(--bg-elevated)" stroke-width="2"/>`).join('');

  return `<svg class="radar-svg" viewBox="0 0 360 278" role="img" aria-label="Priority scales radar chart">
    ${grid}
    ${axes}
    <polygon points="${polyStr}" fill="var(--primary-soft)" stroke="var(--primary)" stroke-width="2.4" stroke-linejoin="round"/>
    ${dots}
    ${labels}
  </svg>`;
}

function getZoneBestTier(areas, zoneId) {
  const list = (areas || []).filter((a) => a.zone === zoneId);
  if (!list.length) return 0;
  if (list.some((a) => a.tier === 1)) return 1;
  if (list.some((a) => a.tier === 2)) return 2;
  if (list.some((a) => a.tier === 3)) return 3;
  return 0;
}

function buildDublinMapSvg(profile, interactive = false) {
  const tierFill = {
    1: '#0F6A52',
    2: '#2563EB',
    3: '#C86D3B',
    0: '#94A3B8',
  };
  const zonesHtml = DUBLIN_ZONES.map((z) => {
    const t = getZoneBestTier(profile.areas, z.id);
    const fill = tierFill[t];
    const count = (profile.areas || []).filter((a) => a.zone === z.id && a.tier > 0).length;
    return `<g class="${interactive ? 'map-zone' : ''}" data-zone="${z.id}">
      <path d="${z.path}" fill="${fill}" fill-opacity="0.86" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/>
      <text x="${z.lx}" y="${z.ly - 2}" text-anchor="middle" fill="#FFFFFF" font-size="10.5">${esc(z.label)}</text>
      <text x="${z.lx}" y="${z.ly + 11}" text-anchor="middle" fill="rgba(255,255,255,0.88)" font-size="8.2" font-weight="500">${esc(count ? `${count} area${count > 1 ? 's' : ''}` : 'Avoid')}</text>
    </g>`;
  }).join('');

  return `<svg class="dublin-map-svg" viewBox="0 0 340 278" role="img" aria-label="Dublin districts color-coded by preference tier">
    <!-- Dublin Bay label -->
    <text x="314" y="156" text-anchor="end" fill="rgba(30,64,88,0.52)" font-size="9" font-weight="700" letter-spacing="0.08em">DUBLIN BAY</text>
    <!-- River Liffey -->
    <path d="M 10,156 Q 90,150 156,160 T 268,162 T 340,148" fill="none" stroke="#9CC7D9" stroke-width="11" stroke-linecap="round"/>
    <text x="72" y="159" fill="rgba(20,58,82,0.68)" font-size="8" font-weight="700" font-style="italic">River Liffey</text>
    <!-- Zones -->
    ${zonesHtml}
    <!-- Grand Canal subtle line -->
    <path d="M 72,175 Q 150,214 252,190" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.8" stroke-dasharray="4 3"/>
    <!-- Anchor pin (Clontarf) -->
    <g transform="translate(248, 60)">
      <circle cx="0" cy="0" r="7" fill="#F2B880" stroke="#0F6A52" stroke-width="2"/>
      <text x="0" y="3" text-anchor="middle" fill="#0A3A2E" font-size="7.5" font-weight="800">H</text>
    </g>
    <!-- North arrow -->
    <text x="20" y="26" fill="rgba(30,64,88,0.6)" font-size="10" font-weight="800">↑ N</text>
  </svg>`;
}

/* =========================================================
   Listing Scorer Engine
   ========================================================= */
function scoreDublinListing(profile, input) {
  const weighted = computeNormalizedWeights(profile.scales);
  const wMap = {};
  for (const s of weighted) wMap[s.id] = s.pts;

  const b = profile.budget || { min: 1500, target: 1800, max: 1800, stretchMax: 1950, mode: 'target', rewardCheaperInTier1: true };
  const areaObj = (profile.areas || []).find((a) => a.name === input.areaName) || { name: input.areaName, tier: 3 };
  const items = [];
  let total = 0;

  for (const s of weighted) {
    let ratio = 0.7;
    let note = '';
    if (s.id === 'area') {
      if (areaObj.tier === 1) { ratio = 1.0; note = `${areaObj.name} — Tier 1 Favorite`; }
      else if (areaObj.tier === 2) { ratio = 0.85; note = `${areaObj.name} — Tier 2 Strong Nearby`; }
      else if (areaObj.tier === 3) { ratio = 0.57; note = `${areaObj.name} — Tier 3 Central Fallback`; }
      else { ratio = 0.08; note = `${areaObj.name} — Avoid / Low Priority`; }
    } else if (s.id === 'price') {
      const r = Number(input.rent) || 0;
      const diff = Math.abs(r - Number(b.target || 1800));
      if (b.mode === 'cheaper') {
        if (r <= b.min) { ratio = 1.0; note = `${fmtEur(r)} — great price below/at min`; }
        else if (r <= b.max) { ratio = 1.0 - ((r - b.min) / Math.max(1, b.max - b.min)) * 0.25; note = `${fmtEur(r)} — within budget`; }
        else if (r <= b.stretchMax) { ratio = 0.55; note = `${fmtEur(r)} — stretch range`; }
        else { ratio = 0.15; note = `${fmtEur(r)} — over stretch cap`; }
      } else {
        if (b.rewardCheaperInTier1 && areaObj.tier === 1 && r <= b.target && r >= b.min - 150) {
          ratio = 1.0; note = `${fmtEur(r)} — Tier-1 value bonus!`;
        } else if (diff <= 100) { ratio = 1.0; note = `${fmtEur(r)} — right on target (~${fmtEur(b.target)})`; }
        else if (diff <= 200) { ratio = 0.87; note = `${fmtEur(r)} — within ±€200 of target`; }
        else if (diff <= 300) { ratio = 0.70; note = `${fmtEur(r)} — within ±€300 of target`; }
        else if (diff <= 450) { ratio = 0.50; note = `${fmtEur(r)} — €${diff} from target`; }
        else { ratio = 0.20; note = `${fmtEur(r)} — far from target`; }
        if (r > Number(b.stretchMax || 2100)) { ratio = Math.max(0.05, ratio - 0.25); note += ' (above stretch max)'; }
      }
    } else if (s.id === 'unitType') {
      const ut = profile.unitTypes || {};
      const val = Number(ut[input.unitType] ?? 5);
      ratio = Math.max(0, Math.min(1, val / 10));
      const labels = { oneBedApt: '1-Bed Apartment', oneBedFlatHouse: '1-Bed Flat/House', twoBedApt: '2-Bed Apartment', studio: 'Studio', roomShare: 'Room Share' };
      note = `${labels[input.unitType] || input.unitType} (${val}/10 pref)`;
    } else if (s.id === 'floorLevel') {
      if (!input.isBasement) { ratio = 1.0; note = 'Above-ground floor'; }
      else if (profile.floorRule === 'any') { ratio = 1.0; note = 'Basement (floor rule set to Any)'; }
      else if (profile.floorRule === 'strict-no-basement') { ratio = 0.0; note = 'Basement — hard disqualified!'; }
      else { ratio = 0.0; note = 'Basement / lower-ground penalty'; }
    } else if (s.id === 'walkAnchor') {
      const km = Number(input.walkKm) || 0;
      const maxGood = Number(profile.anchor?.maxWalkKm || 6.0);
      if (km <= maxGood * 0.35) { ratio = 1.0; note = `${km.toFixed(1)} km — very close`; }
      else if (km <= maxGood * 0.65) { ratio = 0.8; note = `${km.toFixed(1)} km — easy walk`; }
      else if (km <= maxGood) { ratio = 0.6; note = `${km.toFixed(1)} km — within preferred walk`; }
      else if (km <= maxGood * 1.4) { ratio = 0.4; note = `${km.toFixed(1)} km — moderate distance`; }
      else { ratio = 0.15; note = `${km.toFixed(1)} km — far from anchor`; }
    } else {
      const customVal = Number(input.extras[s.id] ?? 7);
      ratio = Math.max(0, Math.min(1, customVal / 10));
      note = `Rated ${customVal.toFixed(1)}/10`;
    }

    const earned = Math.round(s.pts * ratio);
    total += earned;
    items.push({ label: s.label, max: s.pts, earned, note });
  }

  let penaltyNote = '';
  if (input.letAgreed && profile.hardFilters?.excludeLetAgreed) {
    total = Math.max(0, total - 50);
    penaltyNote = '−50 pts: Let Agreed';
  }
  if (input.isBasement && profile.floorRule === 'strict-no-basement') {
    total = Math.min(total, 29);
    penaltyNote = (penaltyNote ? penaltyNote + ' · ' : '') + 'Capped: strict no-basement rule';
  }

  let verdict = { label: 'Skip', cls: 'skip' };
  if (total >= 85) verdict = { label: 'Strong Match ★', cls: 'great' };
  else if (total >= 70) verdict = { label: 'Worth Viewing', cls: 'good' };
  else if (total >= 50) verdict = { label: 'Borderline', cls: 'mid' };

  return { total, items, verdict, penaltyNote };
}

/* =========================================================
   Rendering
   ========================================================= */
function renderAll() {
  renderProfileStrip();
  renderSharedBanner();
  renderViewTab();
  renderTweakTab();
  renderScoreTab();
  renderAgyTab();
}

function renderSharedBanner() {
  const b = document.getElementById('shared-banner');
  if (b) b.classList.toggle('hidden', !sharedProfilePreview);
}

function renderProfileStrip() {
  const strip = document.getElementById('profile-strip');
  if (!strip) return;
  const active = getActiveProfile();
  const pills = data.profiles.map((p) => {
    const isAct = !sharedProfilePreview && p.id === active.id;
    return `<button type="button" class="profile-pill ${isAct ? 'active' : ''}" role="tab" aria-selected="${isAct}" data-profile-id="${esc(p.id)}">
      <span>${esc(p.icon || '✨')}</span>
      <span>${esc(p.name)}</span>
    </button>`;
  }).join('');

  strip.innerHTML = `${pills}<button type="button" class="profile-pill profile-pill-add" id="open-new-profile-btn">+ New</button>`;
  strip.querySelectorAll('[data-profile-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sharedProfilePreview = null;
      data.activeProfileId = btn.dataset.profileId;
      saveData(false);
      renderAll();
    });
  });
  document.getElementById('open-new-profile-btn')?.addEventListener('click', openNewProfileModal);
}

/* ---------- TAB 1: VIEW ---------- */
function renderViewTab() {
  const grid = document.getElementById('view-grid');
  if (!grid) return;
  const p = getActiveProfile();
  const weighted = computeNormalizedWeights(p.scales);
  const isDublin = p.kind === 'dublin-apartment';
  const summaryText = isDublin ? generateAutoSummary(p) : (p.summary || 'Custom preference profile.');

  const heroChips = isDublin
    ? `
      <span class="hero-chip">💶 ${fmtEur(p.budget?.min)}–${fmtEur(p.budget?.max)}/mo</span>
      <span class="hero-chip">🎯 Target ~${fmtEur(p.budget?.target)}</span>
      <span class="hero-chip">📍 ${esc((p.anchor?.label || 'Clontarf').split(',')[0])}</span>
      <span class="hero-chip">🏢 ${esc(getFloorRuleLabel(p.floorRule))}</span>
    `
    : `<span class="hero-chip">⚖️ ${weighted.length} criteria</span>
       ${(p.customParams || []).slice(0, 2).map((kv) => `<span class="hero-chip">${esc(kv.key)}: ${esc(kv.value)}</span>`).join('')}`;

  const heroActions = `
    <button type="button" class="btn btn-hero" id="hero-copy-agy">📋 Copy for AGY</button>
    ${isDublin ? `<a class="btn btn-hero-ghost" href="${esc(buildDaftUrl(p))}" target="_blank" rel="noopener">Open Daft.ie ↗</a>` : ''}
    <button type="button" class="btn btn-hero-ghost" id="hero-go-tweak">Adjust Scales</button>
  `;

  const stackedSegs = weighted.map((s, i) =>
    `<div class="stacked-seg" style="width:${s.pct.toFixed(1)}%;background:${SEG_COLORS[i % SEG_COLORS.length]}" title="${esc(s.label)}: ${s.pts} pts"></div>`
  ).join('');

  const weightBars = weighted.map((s, i) => `
    <div class="weight-row">
      <div class="weight-row-top">
        <span class="weight-name">${esc(s.label)}</span>
        <span class="weight-vals">
          <span class="weight-score">${Number(s.score).toFixed(1)}/10</span>
          <span class="weight-pts">${s.pts} pts</span>
        </span>
      </div>
      <div class="bar-track">
        <div class="bar-fill" style="width:${(Math.max(0, Math.min(10, Number(s.score))) * 10).toFixed(1)}%;background:${SEG_COLORS[i % SEG_COLORS.length]}"></div>
      </div>
    </div>
  `).join('');

  let areasCard = '';
  if (isDublin) {
    const groups = [1, 2, 3, 0].map((tier) => {
      const list = (p.areas || []).filter((a) => a.tier === tier);
      if (!list.length) return '';
      const meta = TIER_META[tier];
      return `<div class="tier-group">
        <div class="tier-label-row">
          <span class="tier-badge ${meta.cls}">${meta.label}</span>
          <span class="mono" style="font-size:11.5px;color:var(--ink-muted);">${list.length}</span>
        </div>
        <div class="chip-wrap">
          ${list.map((a) => `<span class="area-chip readonly ${meta.cls}"><span class="chip-tier-dot"></span>${esc(a.name)}</span>`).join('')}
        </div>
      </div>`;
    }).join('');

    areasCard = `<article class="card">
      <div class="card-head">
        <div>
          <div class="card-kicker">Location Tiers</div>
          <h2 class="card-title">Dublin Neighborhoods</h2>
          <p class="card-desc">Color-coded by priority. Tap <strong>Tweak</strong> to edit or click map districts.</p>
        </div>
      </div>
      <div class="dublin-map-card" style="margin-bottom:14px;">
        ${buildDublinMapSvg(p, false)}
        <div class="map-legend">
          <span><i class="legend-swatch" style="background:var(--t1-bg)"></i>Tier 1</span>
          <span><i class="legend-swatch" style="background:var(--t2-bg)"></i>Tier 2</span>
          <span><i class="legend-swatch" style="background:var(--t3-bg)"></i>Tier 3</span>
          <span><i class="legend-swatch" style="background:var(--t0-bg)"></i>Avoid</span>
        </div>
      </div>
      ${groups}
    </article>`;
  }

  let specsCard = '';
  if (isDublin) {
    const ut = p.unitTypes || {};
    const utRows = [
      ['1-Bed Apt', ut.oneBedApt ?? 10],
      ['2-Bed Apt', ut.twoBedApt ?? 8],
      ['1-Bed Flat/Hse', ut.oneBedFlatHouse ?? 7],
      ['Studio', ut.studio ?? 3],
      ['Room Share', ut.roomShare ?? 0],
    ].map(([lbl, v]) => `
      <div class="unit-bar-row">
        <span style="font-weight:600;color:var(--ink-secondary);">${lbl}</span>
        <div class="bar-track" style="height:8px;"><div class="bar-fill" style="width:${v * 10}%"></div></div>
        <span class="mono">${v}/10</span>
      </div>
    `).join('');

    specsCard = `<article class="card">
      <div class="card-head">
        <div>
          <div class="card-kicker">Specs &amp; Gates</div>
          <h2 class="card-title">Unit, Budget &amp; Filters</h2>
        </div>
      </div>
      <div class="kv-grid" style="margin-bottom:14px;">
        <div class="kv-box"><div class="kv-label">Saved Search</div><div class="kv-val mono">${fmtEur(p.budget?.min)}–${fmtEur(p.budget?.max)}</div></div>
        <div class="kv-box"><div class="kv-label">Stretch Max</div><div class="kv-val mono">${fmtEur(p.budget?.stretchMax)}/mo</div></div>
        <div class="kv-box"><div class="kv-label">Floor Rule</div><div class="kv-val">${esc(getFloorRuleLabel(p.floorRule))}</div></div>
        <div class="kv-box"><div class="kv-label">Ideal Walk</div><div class="kv-val mono">≤ ${p.anchor?.maxWalkKm ?? 6} km</div></div>
      </div>
      <div style="font-size:12px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px;">Unit Type Preference</div>
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px;">${utRows}</div>
      <div style="display:grid;grid-template-columns:1fr;gap:14px;">
        <div>
          <div style="font-size:12px;font-weight:700;color:var(--primary);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px;">Must-Haves</div>
          <ul class="clean-list">
            ${(p.mustHaves || []).map((m) => `<li><span class="list-icon ok">✓</span><span>${esc(m)}</span></li>`).join('') || '<li style="color:var(--ink-muted);">None listed</li>'}
          </ul>
        </div>
        <div>
          <div style="font-size:12px;font-weight:700;color:var(--danger);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px;">Deal-Breakers</div>
          <ul class="clean-list">
            ${(p.dealBreakers || []).map((d) => `<li><span class="list-icon bad">✕</span><span>${esc(d)}</span></li>`).join('') || '<li style="color:var(--ink-muted);">None listed</li>'}
          </ul>
        </div>
      </div>
      ${p.notes ? `<div style="margin-top:14px;"><div style="font-size:12px;font-weight:700;color:var(--ink-muted);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:6px;">Notes</div><div class="notes-preview">${esc(p.notes)}</div></div>` : ''}
    </article>`;
  } else {
    specsCard = `<article class="card span-full">
      <div class="card-head">
        <div>
          <div class="card-kicker">Details &amp; Rules</div>
          <h2 class="card-title">Must-Haves, Deal-Breakers &amp; Notes</h2>
        </div>
      </div>
      ${(p.customParams || []).length ? `<div class="kv-grid" style="margin-bottom:14px;">${p.customParams.map((kv) => `<div class="kv-box"><div class="kv-label">${esc(kv.key)}</div><div class="kv-val">${esc(kv.value)}</div></div>`).join('')}</div>` : ''}
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:16px;">
        <div>
          <div style="font-size:12px;font-weight:700;color:var(--primary);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px;">Must-Haves</div>
          <ul class="clean-list">${(p.mustHaves || []).map((m) => `<li><span class="list-icon ok">✓</span><span>${esc(m)}</span></li>`).join('') || '<li style="color:var(--ink-muted);">None listed</li>'}</ul>
        </div>
        <div>
          <div style="font-size:12px;font-weight:700;color:var(--danger);text-transform:uppercase;letter-spacing:0.06em;margin-bottom:8px;">Deal-Breakers</div>
          <ul class="clean-list">${(p.dealBreakers || []).map((d) => `<li><span class="list-icon bad">✕</span><span>${esc(d)}</span></li>`).join('') || '<li style="color:var(--ink-muted);">None listed</li>'}</ul>
        </div>
      </div>
      ${p.notes ? `<div style="margin-top:14px;"><div class="notes-preview">${esc(p.notes)}</div></div>` : ''}
    </article>`;
  }

  grid.innerHTML = `
    <article class="card hero-card span-full">
      <div class="hero-top">
        <span class="hero-badge">${esc(p.icon || '✨')} Active Preference Profile</span>
        <button type="button" class="hero-menu-btn" id="open-pm-btn" aria-label="Manage profile" title="Rename / Duplicate / Delete">⋯</button>
      </div>
      <h1 class="hero-title">${esc(p.name)}</h1>
      <p class="hero-summary">${esc(summaryText)}</p>
      <div class="hero-stats">${heroChips}</div>
      <div class="hero-actions">${heroActions}</div>
    </article>

    <article class="card span-full">
      <div class="card-head">
        <div>
          <div class="card-kicker">Weighted Priorities</div>
          <h2 class="card-title">Scales &amp; Score Breakdown (/100)</h2>
          <p class="card-desc">Your 0–10 priority sliders auto-normalize to 100 points for transparent ranking.</p>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="view-to-score-btn">Test Scorer →</button>
      </div>
      <div class="viz-split">
        <div class="radar-wrap">${buildRadarSvg(p.scales)}</div>
        <div>
          <div class="stacked-bar" aria-hidden="true">${stackedSegs}</div>
          <div class="weight-list">${weightBars}</div>
        </div>
      </div>
    </article>

    ${areasCard}
    ${specsCard}
  `;

  document.getElementById('hero-copy-agy')?.addEventListener('click', () => copyText(buildAgyContextText(p), 'Copied preferences for AGY!'));
  document.getElementById('hero-go-tweak')?.addEventListener('click', () => switchTab('tweak'));
  document.getElementById('view-to-score-btn')?.addEventListener('click', () => switchTab('score'));
  document.getElementById('open-pm-btn')?.addEventListener('click', openProfileMenuModal);
}

/* ---------- TAB 2: TWEAK ---------- */
function renderTweakTab() {
  const grid = document.getElementById('tweak-grid');
  if (!grid) return;
  const p = getActiveProfile();
  const isDublin = p.kind === 'dublin-apartment';
  const weighted = computeNormalizedWeights(p.scales);

  const scaleEditors = weighted.map((s) => `
    <div class="scale-item" data-scale-id="${esc(s.id)}">
      <div class="scale-item-head">
        <div>
          <div class="scale-label">${esc(s.label)}</div>
          ${s.description ? `<div class="scale-sub">${esc(s.description)}</div>` : ''}
        </div>
        <div class="scale-badges">
          <span class="weight-pts" data-pts-for="${esc(s.id)}">${s.pts} pts</span>
          <span class="scale-num" data-val-for="${esc(s.id)}">${Number(s.score).toFixed(1)}</span>
          <button type="button" class="chip-remove" data-del-scale="${esc(s.id)}" title="Remove criterion" aria-label="Remove ${esc(s.label)}">✕</button>
        </div>
      </div>
      <input type="range" class="range-input" min="0" max="10" step="0.5" value="${s.score}"
        style="--pct:${(Number(s.score) * 10)}%" data-scale-slider="${esc(s.id)}" aria-label="${esc(s.label)} priority" />
    </div>
  `).join('');

  const suggestionsPool = isDublin ? QUICK_ADD_SCALES['dublin-apartment'] : QUICK_ADD_SCALES.generic;
  const existingIds = new Set((p.scales || []).map((s) => s.id));
  const availSuggestions = suggestionsPool.filter((s) => !existingIds.has(s.id));

  let dublinBudgetCard = '';
  let dublinAreasCard = '';
  let dublinSpecsCard = '';

  if (isDublin) {
    const b = p.budget || { min: 1500, target: 1800, max: 1800, stretchMax: 1950, mode: 'target', rewardCheaperInTier1: true };
    dublinBudgetCard = `<article class="card">
      <div class="card-head">
        <div>
          <div class="card-kicker">Rent &amp; Strategy</div>
          <h2 class="card-title">Monthly Budget</h2>
          <p class="card-desc">Controls both the scoring curve and your live Daft.ie search URL.</p>
        </div>
      </div>
      <div class="range-row">
        <div class="range-row-head"><span class="range-row-label">Minimum Rent</span><span class="range-row-val" id="b-min-val">${fmtEur(b.min)}</span></div>
        <input type="range" class="range-input" id="b-min" min="1000" max="2600" step="50" value="${b.min}" style="--pct:${((b.min - 1000) / 1600) * 100}%" />
      </div>
      <div class="range-row">
        <div class="range-row-head"><span class="range-row-label">Target Sweet Spot</span><span class="range-row-val" id="b-target-val">${fmtEur(b.target)}</span></div>
        <input type="range" class="range-input" id="b-target" min="1100" max="2800" step="50" value="${b.target}" style="--pct:${((b.target - 1100) / 1700) * 100}%" />
      </div>
      <div class="range-row">
        <div class="range-row-head"><span class="range-row-label">Saved Search Max</span><span class="range-row-val" id="b-max-val">${fmtEur(b.max)}</span></div>
        <input type="range" class="range-input" id="b-max" min="1200" max="3000" step="50" value="${b.max}" style="--pct:${((b.max - 1200) / 1800) * 100}%" />
      </div>
      <div class="range-row">
        <div class="range-row-head"><span class="range-row-label">Stretch Max (occasional scan)</span><span class="range-row-val" id="b-stretch-val">${fmtEur(b.stretchMax)}</span></div>
        <input type="range" class="range-input" id="b-stretch" min="1200" max="3200" step="50" value="${b.stretchMax}" style="--pct:${((b.stretchMax - 1200) / 2000) * 100}%" />
      </div>
      <div class="field" style="margin-top:14px;">
        <label class="field-label">Pricing Preference</label>
        <div class="segmented" id="budget-mode-seg">
          <button type="button" class="seg-btn ${b.mode === 'target' ? 'active' : ''}" data-mode="target">Target ~${fmtEur(b.target)}</button>
          <button type="button" class="seg-btn ${b.mode === 'cheaper' ? 'active' : ''}" data-mode="cheaper">Cheaper = Better</button>
        </div>
      </div>
      <div class="switch-row" style="margin-top:6px;">
        <div class="switch-text">
          <span class="switch-title">Bonus for cheaper Tier-1 finds</span>
          <span class="switch-sub">Give full rent points if a Tier-1 apt is under target</span>
        </div>
        <label class="switch">
          <input type="checkbox" id="b-bonus-t1" ${b.rewardCheaperInTier1 ? 'checked' : ''} />
          <span class="switch-slider"></span>
        </label>
      </div>
    </article>`;

    const filteredAreas = (p.areas || []).filter((a) => areaFilter === 'all' || String(a.tier) === areaFilter);
    const areaChips = filteredAreas.map((a) => {
      const meta = TIER_META[a.tier];
      return `<span class="area-chip ${meta.cls}" data-area-chip="${esc(a.name)}" title="Tap to cycle tier">
        <span class="chip-tier-dot"></span>
        <span data-cycle-area="${esc(a.name)}" style="cursor:pointer;">${esc(a.name)}</span>
        <button type="button" class="chip-remove" data-del-area="${esc(a.name)}" aria-label="Remove ${esc(a.name)}">×</button>
      </span>`;
    }).join('');

    dublinAreasCard = `<article class="card span-full">
      <div class="card-head">
        <div>
          <div class="card-kicker">Location Tiers</div>
          <h2 class="card-title">Dublin Neighborhoods</h2>
          <p class="card-desc">Tap any neighborhood chip to cycle: <strong>T1 ★ → T2 → T3 → Avoid</strong>. Tap a map zone to filter.</p>
        </div>
      </div>
      <div class="dublin-map-card">
        ${buildDublinMapSvg(p, true)}
      </div>
      <div class="filter-row" id="area-filter-row">
        ${[['all', 'All'], ['1', 'T1 ★ Favorites'], ['2', 'T2 Nearby'], ['3', 'T3 Central'], ['0', 'Avoid']].map(([val, lbl]) =>
          `<button type="button" class="filter-pill ${areaFilter === val ? 'active' : ''}" data-area-filter="${val}">${lbl}</button>`
        ).join('')}
      </div>
      <div class="chip-wrap" id="area-chips-wrap">${areaChips || '<span style="font-size:13px;color:var(--ink-muted);">No areas in this tier yet.</span>'}</div>
      <div class="inline-add">
        <input id="new-area-input" class="input" type="text" placeholder="Add neighborhood (e.g., Milltown, Chapelizod)" />
        <select id="new-area-zone" class="select" style="width:140px;flex:0 0 140px;">
          ${DUBLIN_ZONES.map((z) => `<option value="${z.id}">${esc(z.label)}</option>`).join('')}
        </select>
        <button type="button" class="btn btn-primary" id="add-area-btn">Add</button>
      </div>
    </article>`;

    const ut = p.unitTypes || {};
    const hf = p.hardFilters || {};
    dublinSpecsCard = `<article class="card">
      <div class="card-head">
        <div>
          <div class="card-kicker">Unit, Floor &amp; Anchor</div>
          <h2 class="card-title">Apartment Rules</h2>
        </div>
      </div>
      <div class="field">
        <label class="field-label">Floor / Basement Rule</label>
        <div class="segmented" id="floor-rule-seg">
          <button type="button" class="seg-btn ${p.floorRule === 'strict-no-basement' ? 'active' : ''}" data-floor="strict-no-basement">No Basement</button>
          <button type="button" class="seg-btn ${p.floorRule === 'avoid-basement' ? 'active' : ''}" data-floor="avoid-basement">Avoid</button>
          <button type="button" class="seg-btn ${p.floorRule === 'any' ? 'active' : ''}" data-floor="any">Any Floor</button>
        </div>
      </div>
      <div class="field" style="margin-top:14px;">
        <label class="field-label">Unit Type Preference (0–10)</label>
        ${[['oneBedApt', '1-Bed Apartment'], ['twoBedApt', '2-Bed Apartment'], ['oneBedFlatHouse', '1-Bed Flat / House'], ['studio', 'Studio'], ['roomShare', 'Room Share']].map(([k, lbl]) => `
          <div class="range-row" style="margin-bottom:9px;">
            <div class="range-row-head"><span class="range-row-label" style="font-size:12.5px;">${lbl}</span><span class="range-row-val" data-ut-val="${k}">${ut[k] ?? 0}/10</span></div>
            <input type="range" class="range-input" min="0" max="10" step="1" value="${ut[k] ?? 0}" style="--pct:${(ut[k] ?? 0) * 10}%" data-ut-slider="${k}" />
          </div>
        `).join('')}
      </div>
      <div style="margin-top:14px;">
        <div class="field-label">Hard Filters</div>
        ${[
          ['excludeLetAgreed', 'Exclude Let Agreed', 'Flag/penalize listings marked Let Agreed'],
          ['excludeStudentOnly', 'Exclude Student Residences', 'Skip IADT/UCD/student-only halls'],
          ['excludeRoomShares', 'Exclude Room Shares', 'Whole self-contained units only'],
          ['excludeShortTerm', 'Exclude Short-Term Lets', 'Focus on standard residential leases'],
        ].map(([k, title, sub]) => `
          <div class="switch-row">
            <div class="switch-text"><span class="switch-title">${title}</span><span class="switch-sub">${sub}</span></div>
            <label class="switch"><input type="checkbox" data-hf="${k}" ${hf[k] ? 'checked' : ''} /><span class="switch-slider"></span></label>
          </div>
        `).join('')}
      </div>
      <div class="field" style="margin-top:14px;">
        <label class="field-label" for="anchor-label-input">Walking Anchor (stored privately if synced)</label>
        <input id="anchor-label-input" class="input" type="text" value="${esc(p.anchor?.label || '')}" placeholder="e.g., Clontarf, Dublin 3" />
      </div>
      <div class="field">
        <label class="field-label" for="anchor-sec-input">Secondary Commute / Landmark</label>
        <input id="anchor-sec-input" class="input" type="text" value="${esc(p.anchor?.secondaryLabel || '')}" placeholder="e.g., Grand Canal Dock / Barrow St" />
      </div>
      <div class="range-row">
        <div class="range-row-head"><span class="range-row-label">Ideal Max Walk</span><span class="range-row-val" id="anchor-km-val">${Number(p.anchor?.maxWalkKm ?? 6).toFixed(1)} km</span></div>
        <input type="range" class="range-input" id="anchor-km" min="1" max="12" step="0.5" value="${p.anchor?.maxWalkKm ?? 6}" style="--pct:${((Number(p.anchor?.maxWalkKm ?? 6) - 1) / 11) * 100}%" />
      </div>
    </article>`;
  }

  let customParamsCard = '';
  if (!isDublin) {
    const kvRows = (p.customParams || []).map((kv, idx) => `
      <div class="edit-tag" style="justify-content:space-between;width:100%;">
        <span><strong>${esc(kv.key)}:</strong> ${esc(kv.value)}</span>
        <button type="button" class="chip-remove" data-del-kv="${idx}">×</button>
      </div>
    `).join('');
    customParamsCard = `<article class="card">
      <div class="card-head">
        <div>
          <div class="card-kicker">Profile Parameters</div>
          <h2 class="card-title">Key Facts &amp; Targets</h2>
        </div>
      </div>
      <div class="tag-row" style="flex-direction:column;">${kvRows || '<span style="font-size:13px;color:var(--ink-muted);">No extra parameters yet.</span>'}</div>
      <div class="inline-add" style="flex-wrap:wrap;">
        <input id="kv-key-input" class="input" type="text" placeholder="Label (e.g., Budget)" style="flex:1 1 110px;" />
        <input id="kv-val-input" class="input" type="text" placeholder="Value (e.g., €120/night)" style="flex:1 1 140px;" />
        <button type="button" class="btn btn-primary" id="add-kv-btn">Add</button>
      </div>
    </article>`;
  }

  grid.innerHTML = `
    <article class="card ${isDublin ? 'span-full' : ''}">
      <div class="card-head">
        <div>
          <div class="card-kicker">Interactive Scales</div>
          <h2 class="card-title">Priority Weights (0–10)</h2>
          <p class="card-desc">Drag sliders to tune what matters most. Normalized <strong>/100</strong> points update live.</p>
        </div>
      </div>
      <div id="scale-editor-list">${scaleEditors}</div>
      ${availSuggestions.length ? `
        <div style="margin-top:14px;">
          <div class="field-label">Quick-Add Criteria</div>
          <div class="chip-wrap">
            ${availSuggestions.map((s) => `<button type="button" class="suggest-chip" data-add-suggest="${esc(s.id)}">+ ${esc(s.label)}</button>`).join('')}
          </div>
        </div>
      ` : ''}
      <div class="inline-add" style="margin-top:12px;">
        <input id="custom-scale-input" class="input" type="text" placeholder="Add custom criterion (e.g., Gym nearby)" />
        <button type="button" class="btn btn-primary" id="add-custom-scale-btn">Add</button>
      </div>
    </article>

    ${dublinBudgetCard}
    ${dublinSpecsCard}
    ${customParamsCard}
    ${dublinAreasCard}

    <article class="card span-full">
      <div class="card-head">
        <div>
          <div class="card-kicker">Qualitative Rules</div>
          <h2 class="card-title">Must-Haves, Deal-Breakers &amp; Notes</h2>
        </div>
      </div>
      <div class="field">
        <label class="field-label">Must-Haves</label>
        <div class="tag-row">
          ${(p.mustHaves || []).map((m, i) => `<span class="edit-tag must">✓ ${esc(m)} <button type="button" class="chip-remove" data-del-must="${i}">×</button></span>`).join('')}
        </div>
        <div class="inline-add">
          <input id="new-must-input" class="input" type="text" placeholder="Add a must-have..." />
          <button type="button" class="btn btn-secondary" id="add-must-btn">Add</button>
        </div>
      </div>
      <div class="field" style="margin-top:14px;">
        <label class="field-label">Deal-Breakers</label>
        <div class="tag-row">
          ${(p.dealBreakers || []).map((d, i) => `<span class="edit-tag bad">✕ ${esc(d)} <button type="button" class="chip-remove" data-del-bad="${i}">×</button></span>`).join('')}
        </div>
        <div class="inline-add">
          <input id="new-bad-input" class="input" type="text" placeholder="Add a deal-breaker..." />
          <button type="button" class="btn btn-secondary" id="add-bad-btn">Add</button>
        </div>
      </div>
      <div class="field" style="margin-top:14px;">
        <label class="field-label" for="profile-notes-input">Extra Context / Notes for AGY</label>
        <textarea id="profile-notes-input" class="textarea" placeholder="Anything else AGY should know when applying these preferences...">${esc(p.notes || '')}</textarea>
      </div>
    </article>
  `;

  bindTweakEvents(p, isDublin, suggestionsPool);
}

function refreshScaleBadgesLive(p) {
  const weighted = computeNormalizedWeights(p.scales);
  for (const s of weighted) {
    const valEl = document.querySelector(`[data-val-for="${CSS.escape(s.id)}"]`);
    const ptsEl = document.querySelector(`[data-pts-for="${CSS.escape(s.id)}"]`);
    if (valEl) valEl.textContent = Number(s.score).toFixed(1);
    if (ptsEl) ptsEl.textContent = `${s.pts} pts`;
  }
}

function bindTweakEvents(p, isDublin, suggestionsPool) {
  // Priority sliders (live update without full re-render so drag stays buttery smooth!)
  document.querySelectorAll('[data-scale-slider]').forEach((el) => {
    el.addEventListener('input', () => {
      const id = el.dataset.scaleSlider;
      const target = (p.scales || []).find((s) => s.id === id);
      if (!target) return;
      target.score = Number(el.value);
      el.style.setProperty('--pct', `${target.score * 10}%`);
      refreshScaleBadgesLive(p);
      saveData(true);
    });
    el.addEventListener('change', () => {
      renderViewTab();
      renderScoreTab();
      renderAgyTab();
    });
  });

  // Delete criterion
  document.querySelectorAll('[data-del-scale]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if ((p.scales || []).length <= 1) { showToast('Keep at least 1 criterion'); return; }
      p.scales = p.scales.filter((s) => s.id !== btn.dataset.delScale);
      saveData(true);
      renderAll();
    });
  });

  // Quick-add suggestion chips
  document.querySelectorAll('[data-add-suggest]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const found = suggestionsPool.find((s) => s.id === btn.dataset.addSuggest);
      if (!found) return;
      p.scales.push({ ...found });
      saveData(true);
      renderAll();
      showToast(`Added "${found.label}"`);
    });
  });

  // Add custom criterion
  const addCustomScale = () => {
    const inp = document.getElementById('custom-scale-input');
    const lbl = inp?.value.trim();
    if (!lbl) return;
    const id = lbl.toLowerCase().replace(/[^a-z0-9]+/g, '_') + '_' + Date.now().toString(36).slice(-3);
    p.scales.push({ id, label: lbl, score: 7.0, description: 'Custom criterion' });
    inp.value = '';
    saveData(true);
    renderAll();
  };
  document.getElementById('add-custom-scale-btn')?.addEventListener('click', addCustomScale);
  document.getElementById('custom-scale-input')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') addCustomScale(); });

  // Dublin-specific events
  if (isDublin) {
    const b = p.budget || (p.budget = { min: 1500, target: 1800, max: 1800, stretchMax: 1950, mode: 'target', rewardCheaperInTier1: true });
    const wireBudget = (id, key, minV, maxV) => {
      const el = document.getElementById(id);
      const valEl = document.getElementById(id + '-val');
      if (!el) return;
      el.addEventListener('input', () => {
        const v = Number(el.value);
        b[key] = v;
        if (valEl) valEl.textContent = fmtEur(v);
        el.style.setProperty('--pct', `${((v - minV) / (maxV - minV)) * 100}%`);
        saveData(true);
      });
      el.addEventListener('change', () => { renderViewTab(); renderScoreTab(); renderAgyTab(); });
    };
    wireBudget('b-min', 'min', 1000, 2600);
    wireBudget('b-target', 'target', 1100, 2800);
    wireBudget('b-max', 'max', 1200, 3000);
    wireBudget('b-stretch', 'stretchMax', 1200, 3200);

    document.querySelectorAll('#budget-mode-seg .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        b.mode = btn.dataset.mode;
        saveData(true);
        renderAll();
      });
    });

    document.getElementById('b-bonus-t1')?.addEventListener('change', (e) => {
      b.rewardCheaperInTier1 = e.target.checked;
      saveData(true);
      renderViewTab(); renderScoreTab(); renderAgyTab();
    });

    // Area filters
    document.querySelectorAll('[data-area-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        areaFilter = btn.dataset.areaFilter;
        renderTweakTab();
      });
    });

    // Interactive map zones
    document.querySelectorAll('#tweak-grid .map-zone').forEach((g) => {
      g.addEventListener('click', () => {
        const zId = g.dataset.zone;
        const firstArea = (p.areas || []).find((a) => a.zone === zId);
        if (firstArea) {
          areaFilter = String(firstArea.tier);
          renderTweakTab();
          showToast(`Showing Tier ${firstArea.tier || 'Avoid'} areas`);
        }
      });
    });

    // Cycle area tier
    document.querySelectorAll('[data-cycle-area]').forEach((el) => {
      el.addEventListener('click', () => {
        const area = (p.areas || []).find((a) => a.name === el.dataset.cycleArea);
        if (!area) return;
        const order = [1, 2, 3, 0];
        area.tier = order[(order.indexOf(area.tier) + 1) % order.length];
        saveData(true);
        renderAll();
        showToast(`${area.name} → ${TIER_META[area.tier].short}`);
      });
    });

    // Delete area
    document.querySelectorAll('[data-del-area]').forEach((btn) => {
      btn.addEventListener('click', () => {
        p.areas = (p.areas || []).filter((a) => a.name !== btn.dataset.delArea);
        saveData(true);
        renderAll();
      });
    });

    // Add area
    const addArea = () => {
      const inp = document.getElementById('new-area-input');
      const zSel = document.getElementById('new-area-zone');
      const name = inp?.value.trim();
      if (!name) return;
      if ((p.areas || []).some((a) => a.name.toLowerCase() === name.toLowerCase())) {
        showToast('Neighborhood already listed');
        return;
      }
      p.areas.push({ name, zone: zSel?.value || 'd2-canal', tier: 1 });
      inp.value = '';
      saveData(true);
      renderAll();
      showToast(`Added ${name} to Tier 1`);
    };
    document.getElementById('add-area-btn')?.addEventListener('click', addArea);
    document.getElementById('new-area-input')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') addArea(); });

    // Floor rule
    document.querySelectorAll('#floor-rule-seg .seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        p.floorRule = btn.dataset.floor;
        saveData(true);
        renderAll();
      });
    });

    // Unit type sliders
    document.querySelectorAll('[data-ut-slider]').forEach((el) => {
      el.addEventListener('input', () => {
        const k = el.dataset.utSlider;
        p.unitTypes = p.unitTypes || {};
        p.unitTypes[k] = Number(el.value);
        el.style.setProperty('--pct', `${Number(el.value) * 10}%`);
        const lbl = document.querySelector(`[data-ut-val="${k}"]`);
        if (lbl) lbl.textContent = `${el.value}/10`;
        saveData(true);
      });
      el.addEventListener('change', () => { renderViewTab(); renderScoreTab(); renderAgyTab(); });
    });

    // Hard filters
    document.querySelectorAll('[data-hf]').forEach((chk) => {
      chk.addEventListener('change', () => {
        p.hardFilters = p.hardFilters || {};
        p.hardFilters[chk.dataset.hf] = chk.checked;
        saveData(true);
        renderViewTab(); renderScoreTab(); renderAgyTab();
      });
    });

    // Anchor inputs
    document.getElementById('anchor-label-input')?.addEventListener('input', (e) => {
      p.anchor = p.anchor || {};
      p.anchor.label = e.target.value;
      saveData(true);
    });
    document.getElementById('anchor-sec-input')?.addEventListener('input', (e) => {
      p.anchor = p.anchor || {};
      p.anchor.secondaryLabel = e.target.value;
      saveData(true);
    });
    const kmEl = document.getElementById('anchor-km');
    kmEl?.addEventListener('input', () => {
      p.anchor = p.anchor || {};
      p.anchor.maxWalkKm = Number(kmEl.value);
      kmEl.style.setProperty('--pct', `${((Number(kmEl.value) - 1) / 11) * 100}%`);
      const v = document.getElementById('anchor-km-val');
      if (v) v.textContent = `${Number(kmEl.value).toFixed(1)} km`;
      saveData(true);
    });
    kmEl?.addEventListener('change', () => { renderViewTab(); renderScoreTab(); renderAgyTab(); });
  } else {
    // Custom key-value params
    document.querySelectorAll('[data-del-kv]').forEach((btn) => {
      btn.addEventListener('click', () => {
        p.customParams.splice(Number(btn.dataset.delKv), 1);
        saveData(true);
        renderAll();
      });
    });
    document.getElementById('add-kv-btn')?.addEventListener('click', () => {
      const k = document.getElementById('kv-key-input')?.value.trim();
      const v = document.getElementById('kv-val-input')?.value.trim();
      if (!k || !v) return;
      p.customParams = p.customParams || [];
      p.customParams.push({ key: k, value: v });
      saveData(true);
      renderAll();
    });
  }

  // Must-haves / Deal-breakers / Notes
  document.querySelectorAll('[data-del-must]').forEach((btn) => {
    btn.addEventListener('click', () => { p.mustHaves.splice(Number(btn.dataset.delMust), 1); saveData(true); renderAll(); });
  });
  document.getElementById('add-must-btn')?.addEventListener('click', () => {
    const inp = document.getElementById('new-must-input');
    if (!inp?.value.trim()) return;
    p.mustHaves = p.mustHaves || [];
    p.mustHaves.push(inp.value.trim());
    saveData(true);
    renderAll();
  });

  document.querySelectorAll('[data-del-bad]').forEach((btn) => {
    btn.addEventListener('click', () => { p.dealBreakers.splice(Number(btn.dataset.delBad), 1); saveData(true); renderAll(); });
  });
  document.getElementById('add-bad-btn')?.addEventListener('click', () => {
    const inp = document.getElementById('new-bad-input');
    if (!inp?.value.trim()) return;
    p.dealBreakers = p.dealBreakers || [];
    p.dealBreakers.push(inp.value.trim());
    saveData(true);
    renderAll();
  });

  document.getElementById('profile-notes-input')?.addEventListener('input', (e) => {
    p.notes = e.target.value;
    saveData(true);
  });
}

/* ---------- TAB 3: SCORE ---------- */
function renderScoreTab() {
  const grid = document.getElementById('score-grid');
  if (!grid) return;
  const p = getActiveProfile();
  const isDublin = p.kind === 'dublin-apartment';

  if (isDublin) {
    if (!(p.areas || []).some((a) => a.name === scorerDublin.areaName) && p.areas?.length) {
      scorerDublin.areaName = p.areas[0].name;
    }
    const coreIds = new Set(['area', 'price', 'unitType', 'floorLevel', 'walkAnchor']);
    const extraScales = (p.scales || []).filter((s) => !coreIds.has(s.id));
    const res = scoreDublinListing(p, scorerDublin);
    const circ = 2 * Math.PI * 66;
    const dashOffset = circ * (1 - Math.max(0, Math.min(100, res.total)) / 100);
    const ringColor = res.verdict.cls === 'great' ? 'var(--primary)' : res.verdict.cls === 'good' ? 'var(--cobalt)' : res.verdict.cls === 'mid' ? 'var(--amber)' : 'var(--danger)';

    grid.innerHTML = `
      <article class="card">
        <div class="card-head">
          <div>
            <div class="card-kicker">Sandbox Tester</div>
            <h2 class="card-title">Test an Apartment</h2>
            <p class="card-desc">Quickly score any Daft.ie listing against your live scales.</p>
          </div>
        </div>
        <div class="range-row">
          <div class="range-row-head"><span class="range-row-label">Monthly Rent</span><span class="range-row-val" id="sc-rent-val">${fmtEur(scorerDublin.rent)}/mo</span></div>
          <input type="range" class="range-input" id="sc-rent" min="1100" max="2800" step="25" value="${scorerDublin.rent}" style="--pct:${((scorerDublin.rent - 1100) / 1700) * 100}%" />
        </div>
        <div class="field">
          <label class="field-label" for="sc-area">Neighborhood</label>
          <select id="sc-area" class="select">
            ${(p.areas || []).map((a) => `<option value="${esc(a.name)}" ${a.name === scorerDublin.areaName ? 'selected' : ''}>[${TIER_META[a.tier].short}] ${esc(a.name)}</option>`).join('')}
          </select>
        </div>
        <div class="field">
          <label class="field-label" for="sc-unit">Unit Type</label>
          <select id="sc-unit" class="select">
            ${[
              ['oneBedApt', '1-Bed Apartment'],
              ['twoBedApt', '2-Bed Apartment'],
              ['oneBedFlatHouse', '1-Bed Flat / House'],
              ['studio', 'Studio'],
              ['roomShare', 'Room Share'],
            ].map(([k, lbl]) => `<option value="${k}" ${scorerDublin.unitType === k ? 'selected' : ''}>${lbl}</option>`).join('')}
          </select>
        </div>
        <div class="range-row">
          <div class="range-row-head"><span class="range-row-label">Walk from Anchor</span><span class="range-row-val" id="sc-walk-val">${Number(scorerDublin.walkKm).toFixed(1)} km</span></div>
          <input type="range" class="range-input" id="sc-walk" min="0.2" max="15" step="0.2" value="${scorerDublin.walkKm}" style="--pct:${((scorerDublin.walkKm - 0.2) / 14.8) * 100}%" />
        </div>
        <div class="switch-row">
          <div class="switch-text"><span class="switch-title">Basement / Lower-Ground?</span><span class="switch-sub">Test how your floor rule affects the score</span></div>
          <label class="switch"><input type="checkbox" id="sc-basement" ${scorerDublin.isBasement ? 'checked' : ''} /><span class="switch-slider"></span></label>
        </div>
        <div class="switch-row">
          <div class="switch-text"><span class="switch-title">Marked Let Agreed?</span><span class="switch-sub">Applies −50 pt penalty when filtered</span></div>
          <label class="switch"><input type="checkbox" id="sc-letagreed" ${scorerDublin.letAgreed ? 'checked' : ''} /><span class="switch-slider"></span></label>
        </div>
        ${extraScales.length ? `<div style="margin-top:12px;"><div class="field-label">Custom Criteria Ratings</div>${extraScales.map((s) => {
          const v = Number(scorerDublin.extras[s.id] ?? 7);
          return `<div class="range-row" style="margin-bottom:8px;">
            <div class="range-row-head"><span class="range-row-label" style="font-size:12.5px;">${esc(s.label)}</span><span class="range-row-val" data-sc-extra-val="${esc(s.id)}">${v.toFixed(1)}/10</span></div>
            <input type="range" class="range-input" min="0" max="10" step="0.5" value="${v}" style="--pct:${v * 10}%" data-sc-extra="${esc(s.id)}" />
          </div>`;
        }).join('')}</div>` : ''}
      </article>

      <article class="card">
        <div class="score-hero">
          <div class="score-ring-wrap">
            <svg class="score-ring-svg" viewBox="0 0 158 158">
              <circle cx="79" cy="79" r="66" fill="none" stroke="var(--bg-subtle)" stroke-width="13" />
              <circle id="score-ring-arc" cx="79" cy="79" r="66" fill="none" stroke="${ringColor}" stroke-width="13"
                stroke-linecap="round" stroke-dasharray="${circ.toFixed(2)}" stroke-dashoffset="${dashOffset.toFixed(2)}"
                style="transition:stroke-dashoffset 0.35s ease, stroke 0.25s ease;" />
            </svg>
            <div class="score-ring-center">
              <div class="score-big" id="score-big-num">${res.total}</div>
              <div class="score-of">/ 100 pts</div>
            </div>
          </div>
          <span class="verdict-pill ${res.verdict.cls}" id="score-verdict-pill">${esc(res.verdict.label)}</span>
          ${res.penaltyNote ? `<div style="margin-top:6px;font-size:12px;color:var(--danger);font-weight:600;">${esc(res.penaltyNote)}</div>` : ''}
        </div>
        <div class="breakdown-list" id="score-breakdown">
          ${res.items.map((it) => `
            <div class="breakdown-row">
              <span style="font-weight:600;font-size:13.5px;">${esc(it.label)}</span>
              <span class="mono" style="font-size:13px;font-weight:700;color:var(--primary-ink);">${it.earned} / ${it.max}</span>
              <span class="bd-note">${esc(it.note)}</span>
            </div>
          `).join('')}
        </div>
      </article>
    `;

    const rerenderScoreOnly = () => {
      const r = scoreDublinListing(p, scorerDublin);
      const circ2 = 2 * Math.PI * 66;
      const arc = document.getElementById('score-ring-arc');
      const num = document.getElementById('score-big-num');
      const vd = document.getElementById('score-verdict-pill');
      const bd = document.getElementById('score-breakdown');
      if (arc) {
        arc.style.strokeDashoffset = (circ2 * (1 - Math.max(0, Math.min(100, r.total)) / 100)).toFixed(2);
        arc.style.stroke = r.verdict.cls === 'great' ? 'var(--primary)' : r.verdict.cls === 'good' ? 'var(--cobalt)' : r.verdict.cls === 'mid' ? 'var(--amber)' : 'var(--danger)';
      }
      if (num) num.textContent = String(r.total);
      if (vd) { vd.textContent = r.verdict.label; vd.className = `verdict-pill ${r.verdict.cls}`; }
      if (bd) bd.innerHTML = r.items.map((it) => `
        <div class="breakdown-row">
          <span style="font-weight:600;font-size:13.5px;">${esc(it.label)}</span>
          <span class="mono" style="font-size:13px;font-weight:700;color:var(--primary-ink);">${it.earned} / ${it.max}</span>
          <span class="bd-note">${esc(it.note)}</span>
        </div>
      `).join('');
    };

    const rentEl = document.getElementById('sc-rent');
    rentEl?.addEventListener('input', () => {
      scorerDublin.rent = Number(rentEl.value);
      rentEl.style.setProperty('--pct', `${((scorerDublin.rent - 1100) / 1700) * 100}%`);
      document.getElementById('sc-rent-val').textContent = `${fmtEur(scorerDublin.rent)}/mo`;
      rerenderScoreOnly();
    });
    document.getElementById('sc-area')?.addEventListener('change', (e) => { scorerDublin.areaName = e.target.value; rerenderScoreOnly(); });
    document.getElementById('sc-unit')?.addEventListener('change', (e) => { scorerDublin.unitType = e.target.value; rerenderScoreOnly(); });
    const walkEl = document.getElementById('sc-walk');
    walkEl?.addEventListener('input', () => {
      scorerDublin.walkKm = Number(walkEl.value);
      walkEl.style.setProperty('--pct', `${((scorerDublin.walkKm - 0.2) / 14.8) * 100}%`);
      document.getElementById('sc-walk-val').textContent = `${scorerDublin.walkKm.toFixed(1)} km`;
      rerenderScoreOnly();
    });
    document.getElementById('sc-basement')?.addEventListener('change', (e) => { scorerDublin.isBasement = e.target.checked; rerenderScoreOnly(); });
    document.getElementById('sc-letagreed')?.addEventListener('change', (e) => { scorerDublin.letAgreed = e.target.checked; rerenderScoreOnly(); });
    document.querySelectorAll('[data-sc-extra]').forEach((el) => {
      el.addEventListener('input', () => {
        const id = el.dataset.scExtra;
        scorerDublin.extras[id] = Number(el.value);
        el.style.setProperty('--pct', `${Number(el.value) * 10}%`);
        const vEl = document.querySelector(`[data-sc-extra-val="${CSS.escape(id)}"]`);
        if (vEl) vEl.textContent = `${Number(el.value).toFixed(1)}/10`;
        rerenderScoreOnly();
      });
    });
  } else {
    // Generic option scorer
    const weighted = computeNormalizedWeights(p.scales);
    let total = 0;
    const rows = weighted.map((s) => {
      const val = Number(scorerGeneric[s.id] ?? 7);
      const earned = Math.round(s.pts * (val / 10));
      total += earned;
      return { ...s, val, earned };
    });
    const circ = 2 * Math.PI * 66;
    const verdict = total >= 85 ? { label: 'Strong Match ★', cls: 'great' } : total >= 70 ? { label: 'Good Option', cls: 'good' } : total >= 50 ? { label: 'Average', cls: 'mid' } : { label: 'Skip', cls: 'skip' };

    grid.innerHTML = `
      <article class="card">
        <div class="card-head">
          <div>
            <div class="card-kicker">Generic Scorer</div>
            <h2 class="card-title">Rate an Option</h2>
            <p class="card-desc">Score any candidate 0–10 on each criterion to test your weights.</p>
          </div>
        </div>
        ${rows.map((r) => `
          <div class="range-row">
            <div class="range-row-head"><span class="range-row-label">${esc(r.label)}</span><span class="range-row-val" data-gs-val="${esc(r.id)}">${r.val.toFixed(1)}/10</span></div>
            <input type="range" class="range-input" min="0" max="10" step="0.5" value="${r.val}" style="--pct:${r.val * 10}%" data-gs="${esc(r.id)}" />
          </div>
        `).join('')}
      </article>
      <article class="card">
        <div class="score-hero">
          <div class="score-ring-wrap">
            <svg class="score-ring-svg" viewBox="0 0 158 158">
              <circle cx="79" cy="79" r="66" fill="none" stroke="var(--bg-subtle)" stroke-width="13" />
              <circle cx="79" cy="79" r="66" fill="none" stroke="var(--primary)" stroke-width="13"
                stroke-linecap="round" stroke-dasharray="${circ.toFixed(2)}" stroke-dashoffset="${(circ * (1 - total / 100)).toFixed(2)}" />
            </svg>
            <div class="score-ring-center"><div class="score-big">${total}</div><div class="score-of">/ 100 pts</div></div>
          </div>
          <span class="verdict-pill ${verdict.cls}">${verdict.label}</span>
        </div>
        <div class="breakdown-list">
          ${rows.map((r) => `<div class="breakdown-row"><span style="font-weight:600;">${esc(r.label)}</span><span class="mono" style="font-weight:700;color:var(--primary-ink);">${r.earned} / ${r.pts}</span></div>`).join('')}
        </div>
      </article>
    `;
    document.querySelectorAll('[data-gs]').forEach((el) => {
      el.addEventListener('change', () => { scorerGeneric[el.dataset.gs] = Number(el.value); renderScoreTab(); });
      el.addEventListener('input', () => {
        el.style.setProperty('--pct', `${Number(el.value) * 10}%`);
        const vEl = document.querySelector(`[data-gs-val="${CSS.escape(el.dataset.gs)}"]`);
        if (vEl) vEl.textContent = `${Number(el.value).toFixed(1)}/10`;
      });
    });
  }
}

/* ---------- TAB 4: AGY PROMPTS & SYNC ---------- */
function renderAgyTab() {
  const grid = document.getElementById('agy-grid');
  if (!grid) return;
  const p = getActiveProfile();
  const isDublin = p.kind === 'dublin-apartment';
  if (!isDublin && promptPreviewMode === 'daft') promptPreviewMode = 'context';

  const previewText = promptPreviewMode === 'daft'
    ? buildDaftScanPrompt(p)
    : promptPreviewMode === 'json'
      ? JSON.stringify(p, null, 2)
      : buildAgyContextText(p);

  const lastSyncStr = syncCfg.lastSyncedAt
    ? `Last synced: ${new Date(syncCfg.lastSyncedAt).toLocaleString()}`
    : syncCfg.token ? 'Token saved locally — tap Pull or Push to sync.' : 'Not connected yet (local-only mode).';

  grid.innerHTML = `
    <article class="card span-full">
      <div class="card-head">
        <div>
          <div class="card-kicker">1-Tap Actions</div>
          <h2 class="card-title">Use in Antigravity</h2>
          <p class="card-desc">Paste straight into any AGY chat, send via <code>AGY PROMPT</code> email, or share a profile link.</p>
        </div>
      </div>
      <div class="action-tiles">
        <button type="button" class="action-tile" id="tile-copy-context">
          <span class="tile-icon">📋</span>
          <div><div class="tile-title">Copy Preferences for AGY</div><div class="tile-sub">Clean Markdown + /100 weights for any chat</div></div>
        </button>
        ${isDublin ? `<button type="button" class="action-tile" id="tile-copy-daft">
          <span class="tile-icon">🔍</span>
          <div><div class="tile-title">Copy "Scan Daft.ie" Prompt</div><div class="tile-sub">Includes live URL, tiers, floor rule &amp; scales</div></div>
        </button>` : ''}
        <button type="button" class="action-tile" id="tile-email-agy">
          <span class="tile-icon">📧</span>
          <div><div class="tile-title">Send via AGY PROMPT Email</div><div class="tile-sub">${data.emailPromptTo ? `Opens mail to ${esc(data.emailPromptTo)}` : 'Set your email below (or sync private repo)'}</div></div>
        </button>
        <button type="button" class="action-tile" id="tile-copy-share">
          <span class="tile-icon">🔗</span>
          <div><div class="tile-title">Copy Shareable Link</div><div class="tile-sub">Encodes ONLY this profile (never tokens or email)</div></div>
        </button>
      </div>
    </article>

    <article class="card span-full">
      <div class="card-head" style="margin-bottom:10px;">
        <div>
          <div class="card-kicker">Live Preview</div>
          <h2 class="card-title">Export Output</h2>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="copy-preview-btn">Copy</button>
      </div>
      <div class="segmented">
        <button type="button" class="seg-btn ${promptPreviewMode === 'context' ? 'active' : ''}" data-pmode="context">AGY Context</button>
        ${isDublin ? `<button type="button" class="seg-btn ${promptPreviewMode === 'daft' ? 'active' : ''}" data-pmode="daft">Daft Prompt</button>` : ''}
        <button type="button" class="seg-btn ${promptPreviewMode === 'json' ? 'active' : ''}" data-pmode="json">Raw JSON</button>
      </div>
      <pre class="prompt-pre">${esc(previewText)}</pre>
    </article>

    <article class="card">
      <div class="card-head">
        <div>
          <div class="card-kicker">2-Way Sync</div>
          <h2 class="card-title">Private GitHub Repo Sync</h2>
          <p class="card-desc">Changes on your phone sync straight to AGY's private repo (<code>/my-preferences</code> skill).</p>
        </div>
      </div>
      <div class="field">
        <label class="field-label" for="sync-repo-input">Private Repo (owner/name)</label>
        <input id="sync-repo-input" class="input mono" style="font-size:13px;" type="text" value="${esc(syncCfg.repo)}" placeholder="avalet/my-preferences-data" />
      </div>
      <div class="field">
        <label class="field-label" for="sync-token-input">Fine-Grained GitHub Token (saved ONLY on this device)</label>
        <input id="sync-token-input" class="input mono" style="font-size:13px;" type="password" value="${esc(syncCfg.token)}" placeholder="github_pat_..." autocomplete="off" />
      </div>
      <div class="field">
        <label class="field-label" for="email-prompt-input">Email for "AGY PROMPT" (stored privately in synced JSON)</label>
        <input id="email-prompt-input" class="input" type="email" value="${esc(data.emailPromptTo || '')}" placeholder="you@example.com" />
      </div>
      <div class="switch-row">
        <div class="switch-text"><span class="switch-title">Auto-Sync after edits</span><span class="switch-sub">Pushes automatically 1.5s after tweaking a slider</span></div>
        <label class="switch"><input type="checkbox" id="sync-auto-chk" ${syncCfg.autoSync ? 'checked' : ''} /><span class="switch-slider"></span></label>
      </div>
      <div class="btn-row">
        <button type="button" class="btn btn-secondary" id="btn-pull-gh">↓ Pull from AGY</button>
        <button type="button" class="btn btn-primary" id="btn-push-gh">↑ Push to AGY</button>
      </div>
      <div class="btn-row" style="margin-top:8px;">
        <button type="button" class="btn btn-danger btn-sm" id="btn-clear-token">Clear Local Token</button>
      </div>
      <div class="sync-meta">${esc(lastSyncStr)}</div>
      <div class="helper-box">
        <strong>30-second one-time phone setup:</strong>
        <ol>
          <li>Open <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener">GitHub → New Fine-Grained Token ↗</a></li>
          <li>Choose <strong>Only select repositories</strong> → <code>my-preferences-data</code></li>
          <li>Under <strong>Repository permissions</strong> set <strong>Contents: Read and write</strong>, generate &amp; paste above, then tap <strong>Pull from AGY</strong>.</li>
        </ol>
      </div>
    </article>

    <article class="card">
      <div class="card-head">
        <div>
          <div class="card-kicker">Data &amp; Backup</div>
          <h2 class="card-title">Backup / Restore</h2>
          <p class="card-desc">Your profiles stay saved in this browser even offline.</p>
        </div>
      </div>
      <div class="btn-row" style="flex-direction:column;">
        <button type="button" class="btn btn-secondary btn-block" id="btn-download-json">↓ Download preferences.json</button>
        <button type="button" class="btn btn-secondary btn-block" id="btn-import-json">↑ Import JSON File</button>
        <input type="file" id="import-file-input" accept="application/json,.json" class="hidden" />
        <button type="button" class="btn btn-danger btn-block" id="btn-reset-default">Reset Active Profile to Defaults</button>
      </div>
    </article>
  `;

  document.getElementById('tile-copy-context')?.addEventListener('click', () => copyText(buildAgyContextText(p), 'Copied AGY Context!'));
  document.getElementById('tile-copy-daft')?.addEventListener('click', () => copyText(buildDaftScanPrompt(p), 'Copied Daft.ie Scan Prompt!'));
  document.getElementById('tile-email-agy')?.addEventListener('click', () => {
    const to = (data.emailPromptTo || '').trim();
    const subject = encodeURIComponent(`AGY PROMPT — ${isDublin ? 'Scan Daft.ie with my live preferences' : p.name}`);
    const body = encodeURIComponent(isDublin ? buildDaftScanPrompt(p) : buildAgyContextText(p));
    window.location.href = `mailto:${encodeURIComponent(to)}?subject=${subject}&body=${body}`;
  });
  document.getElementById('tile-copy-share')?.addEventListener('click', () => {
    const encoded = encodeShareParam(p);
    const url = `${location.origin}${location.pathname}#p=${encoded}`;
    copyText(url, 'Copied shareable profile link!');
  });
  document.getElementById('copy-preview-btn')?.addEventListener('click', () => copyText(previewText, 'Copied preview!'));

  document.querySelectorAll('[data-pmode]').forEach((btn) => {
    btn.addEventListener('click', () => { promptPreviewMode = btn.dataset.pmode; renderAgyTab(); });
  });

  document.getElementById('sync-repo-input')?.addEventListener('input', (e) => { syncCfg.repo = e.target.value.trim(); saveSyncCfg(); });
  document.getElementById('sync-token-input')?.addEventListener('input', (e) => {
    syncCfg.token = e.target.value.trim();
    saveSyncCfg();
    setSyncState(syncCfg.token ? 'idle' : 'local', syncCfg.token ? 'Ready' : 'Local');
  });
  document.getElementById('email-prompt-input')?.addEventListener('input', (e) => { data.emailPromptTo = e.target.value.trim(); saveData(true); });
  document.getElementById('sync-auto-chk')?.addEventListener('change', (e) => { syncCfg.autoSync = e.target.checked; saveSyncCfg(); });
  document.getElementById('btn-pull-gh')?.addEventListener('click', () => pullFromGitHub({ silent: false }));
  document.getElementById('btn-push-gh')?.addEventListener('click', () => pushToGitHub({ silent: false }));
  document.getElementById('btn-clear-token')?.addEventListener('click', () => {
    syncCfg.token = '';
    syncCfg.lastSha = null;
    saveSyncCfg();
    setSyncState('local', 'Local');
    renderAgyTab();
    showToast('Token cleared from this device');
  });

  document.getElementById('btn-download-json')?.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'preferences.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast('Downloaded preferences.json');
  });

  const fileInp = document.getElementById('import-file-input');
  document.getElementById('btn-import-json')?.addEventListener('click', () => fileInp?.click());
  fileInp?.addEventListener('change', async () => {
    const f = fileInp.files?.[0];
    if (!f) return;
    try {
      const parsed = JSON.parse(await f.text());
      if (Array.isArray(parsed.profiles) && parsed.profiles.length) {
        data = parsed;
      } else if (parsed.name && Array.isArray(parsed.scales)) {
        data.profiles.push(parsed);
        data.activeProfileId = parsed.id || 'imported-' + Date.now().toString(36);
      } else {
        throw new Error('Unrecognized JSON format');
      }
      saveData(true);
      renderAll();
      showToast('Imported JSON!');
    } catch (err) {
      showToast('Import failed: ' + err.message);
    }
  });

  document.getElementById('btn-reset-default')?.addEventListener('click', () => {
    if (!confirm(`Reset "${p.name}" back to default settings?`)) return;
    if (p.kind === 'dublin-apartment') {
      const fresh = createDublinTemplate();
      fresh.id = p.id;
      const idx = data.profiles.findIndex((x) => x.id === p.id);
      if (idx >= 0) data.profiles[idx] = fresh;
    } else {
      const tpl = PROFILE_TEMPLATES.find((t) => t.key === 'blank');
      const fresh = tpl.build();
      fresh.id = p.id; fresh.name = p.name; fresh.icon = p.icon;
      const idx = data.profiles.findIndex((x) => x.id === p.id);
      if (idx >= 0) data.profiles[idx] = fresh;
    }
    saveData(true);
    renderAll();
    showToast('Profile reset');
  });
}

/* =========================================================
   Private GitHub Repo Sync (Contents API)
   ========================================================= */
async function ghFetchJson(url, opts = {}) {
  const res = await fetch(url, {
    ...opts,
    headers: {
      Accept: 'application/vnd.github+json',
      Authorization: `Bearer ${syncCfg.token}`,
      'X-GitHub-Api-Version': '2022-11-28',
      ...(opts.headers || {}),
    },
  });
  const txt = await res.text();
  let json = null;
  try { json = JSON.parse(txt); } catch {}
  return { ok: res.ok, status: res.status, json, txt };
}

async function pullFromGitHub({ silent = false } = {}) {
  if (!syncCfg.token || !syncCfg.repo) {
    if (!silent) showToast('Enter your repo & fine-grained token first');
    return;
  }
  setSyncState('syncing', 'Syncing…');
  try {
    const r = await ghFetchJson(`https://api.github.com/repos/${syncCfg.repo}/contents/preferences.json?t=${Date.now()}`);
    if (!r.ok) {
      throw new Error(r.json?.message || `HTTP ${r.status}`);
    }
    const decoded = JSON.parse(base64ToUtf8(r.json.content || ''));
    if (!Array.isArray(decoded.profiles) || !decoded.profiles.length) throw new Error('Invalid preferences.json');
    data = decoded;
    syncCfg.lastSha = r.json.sha;
    syncCfg.lastSyncedAt = new Date().toISOString();
    saveSyncCfg();
    saveData(false);
    setSyncState('synced', 'Synced');
    renderAll();
    if (!silent) showToast('Pulled latest from AGY!');
  } catch (err) {
    setSyncState('error', 'Sync err');
    if (!silent) showToast('Pull failed: ' + err.message);
  }
}

async function pushToGitHub({ silent = false } = {}) {
  if (!syncCfg.token || !syncCfg.repo) {
    if (!silent) showToast('Enter your repo & fine-grained token first');
    return;
  }
  setSyncState('syncing', 'Saving…');
  try {
    // Always fetch fresh sha to avoid 409 conflict
    const head = await ghFetchJson(`https://api.github.com/repos/${syncCfg.repo}/contents/preferences.json?t=${Date.now()}`);
    const sha = head.ok ? head.json?.sha : syncCfg.lastSha;

    const payload = {
      message: `Update preferences from web app (${new Date().toISOString().slice(0, 16)}Z)`,
      content: utf8ToBase64(JSON.stringify(data, null, 2) + '\n'),
    };
    if (sha) payload.sha = sha;

    const put = await ghFetchJson(`https://api.github.com/repos/${syncCfg.repo}/contents/preferences.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!put.ok) {
      throw new Error(put.json?.message || `HTTP ${put.status}`);
    }
    syncCfg.lastSha = put.json?.content?.sha || sha;
    syncCfg.lastSyncedAt = new Date().toISOString();
    saveSyncCfg();
    setSyncState('synced', 'Synced');
    if (activeTab === 'agy') renderAgyTab();
    if (!silent) showToast('Synced to AGY private repo!');
  } catch (err) {
    setSyncState('error', 'Sync err');
    if (!silent) showToast('Push failed: ' + err.message);
  }
}

/* =========================================================
   Tabs, Theme, Modals & Startup
   ========================================================= */
function switchTab(tab) {
  activeTab = tab;
  document.querySelectorAll('.tab-panel').forEach((sec) => sec.classList.toggle('active', sec.id === `tab-${tab}`));
  document.querySelectorAll('.nav-btn[data-tab]').forEach((btn) => btn.classList.toggle('active', btn.dataset.tab === tab));
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  localStorage.setItem(THEME_KEY, t);
  const btn = document.getElementById('theme-toggle-btn');
  if (btn) btn.textContent = t === 'dark' ? '☀️' : '🌙';
}

function openNewProfileModal() {
  const modal = document.getElementById('new-profile-modal');
  const grid = document.getElementById('template-grid');
  grid.innerHTML = PROFILE_TEMPLATES.map((t) => `
    <button type="button" class="tpl-btn ${t.key === selectedTemplateKey ? 'active' : ''}" data-tpl="${t.key}">
      <span>${t.icon}</span><span>${esc(t.label)}</span>
    </button>
  `).join('');
  grid.querySelectorAll('[data-tpl]').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedTemplateKey = btn.dataset.tpl;
      const t = PROFILE_TEMPLATES.find((x) => x.key === selectedTemplateKey);
      document.getElementById('new-profile-name').value = t.label;
      document.getElementById('new-profile-icon').value = t.icon;
      grid.querySelectorAll('[data-tpl]').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });
  const initT = PROFILE_TEMPLATES.find((x) => x.key === selectedTemplateKey);
  document.getElementById('new-profile-name').value = initT.label;
  document.getElementById('new-profile-icon').value = initT.icon;
  modal.classList.remove('hidden');
}

function openProfileMenuModal() {
  const p = getActiveProfile();
  document.getElementById('pm-name-input').value = p.name || '';
  document.getElementById('pm-icon-input').value = p.icon || '✨';
  document.getElementById('pm-summary-input').value = p.summary || '';
  document.getElementById('pm-delete-btn').disabled = data.profiles.length <= 1;
  document.getElementById('profile-menu-modal').classList.remove('hidden');
}

function init() {
  // Theme (daylight default!)
  applyTheme(localStorage.getItem(THEME_KEY) || 'light');

  // Navigation buttons (mobile + desktop)
  document.querySelectorAll('.nav-btn[data-tab]').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.getElementById('theme-toggle-btn')?.addEventListener('click', () => {
    applyTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
  });

  document.getElementById('sync-status-btn')?.addEventListener('click', () => switchTab('agy'));

  // Shared URL hash (#p=...)
  if (location.hash.startsWith('#p=')) {
    try {
      const parsed = decodeShareParam(location.hash.slice(3));
      if (parsed && parsed.name && Array.isArray(parsed.scales)) {
        sharedProfilePreview = parsed;
      }
    } catch {
      showToast('Could not read shared profile link');
    }
  }

  document.getElementById('save-shared-btn')?.addEventListener('click', () => {
    if (!sharedProfilePreview) return;
    const copy = JSON.parse(JSON.stringify(sharedProfilePreview));
    copy.id = (copy.id || 'shared') + '-' + Date.now().toString(36).slice(-4);
    data.profiles.push(copy);
    data.activeProfileId = copy.id;
    sharedProfilePreview = null;
    history.replaceState(null, '', location.pathname);
    saveData(true);
    renderAll();
    showToast(`Imported "${copy.name}"`);
  });

  // New Profile Modal
  const closeNew = () => document.getElementById('new-profile-modal').classList.add('hidden');
  document.getElementById('close-modal-btn')?.addEventListener('click', closeNew);
  document.getElementById('cancel-modal-btn')?.addEventListener('click', closeNew);
  document.getElementById('confirm-new-profile-btn')?.addEventListener('click', () => {
    const tpl = PROFILE_TEMPLATES.find((t) => t.key === selectedTemplateKey) || PROFILE_TEMPLATES[PROFILE_TEMPLATES.length - 1];
    const p = tpl.build();
    p.name = document.getElementById('new-profile-name').value.trim() || tpl.label;
    p.icon = document.getElementById('new-profile-icon').value.trim() || tpl.icon;
    sharedProfilePreview = null;
    data.profiles.push(p);
    data.activeProfileId = p.id;
    saveData(true);
    closeNew();
    renderAll();
    switchTab('tweak');
    showToast(`Created "${p.name}"`);
  });

  // Profile Menu Modal
  const closePm = () => document.getElementById('profile-menu-modal').classList.add('hidden');
  document.getElementById('close-pm-btn')?.addEventListener('click', closePm);
  document.getElementById('pm-save-btn')?.addEventListener('click', () => {
    const p = getActiveProfile();
    p.name = document.getElementById('pm-name-input').value.trim() || p.name;
    p.icon = document.getElementById('pm-icon-input').value.trim() || p.icon;
    p.summary = document.getElementById('pm-summary-input').value.trim();
    saveData(true);
    closePm();
    renderAll();
    showToast('Saved profile info');
  });
  document.getElementById('pm-dup-btn')?.addEventListener('click', () => {
    const copy = JSON.parse(JSON.stringify(getActiveProfile()));
    copy.id = 'copy-' + Date.now().toString(36);
    copy.name = `${copy.name} (Copy)`;
    data.profiles.push(copy);
    data.activeProfileId = copy.id;
    saveData(true);
    closePm();
    renderAll();
    showToast('Duplicated profile');
  });
  document.getElementById('pm-delete-btn')?.addEventListener('click', () => {
    if (data.profiles.length <= 1) return;
    const p = getActiveProfile();
    if (!confirm(`Delete profile "${p.name}"?`)) return;
    data.profiles = data.profiles.filter((x) => x.id !== p.id);
    data.activeProfileId = data.profiles[0].id;
    saveData(true);
    closePm();
    renderAll();
    showToast(`Deleted "${p.name}"`);
  });

  // Initial sync status & auto-pull on load
  if (syncCfg.token) {
    setSyncState('idle', 'Ready');
    if (!sharedProfilePreview) pullFromGitHub({ silent: true });
  } else {
    setSyncState('local', 'Local');
  }

  renderAll();

  // Optional deep-link tab (#tab=view|tweak|score|agy)
  const tabMatch = location.hash.match(/^#tab=(view|tweak|score|agy)$/);
  if (tabMatch) switchTab(tabMatch[1]);
}

init();
