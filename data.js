const API_URL = 'https://tpuogsi3qcfjzoilesiyannqny0plsfv.lambda-url.us-west-2.on.aws/';

// Fallback titles for meetings that don't have one
const TITLES = ['All-hands', 'Eng standup', 'Design crit', 'Team sync', 'Weekly check-in'];
function titleFor(m, i) {
  return m.title || TITLES[i % TITLES.length];
}

// Seed data for first paint (replaced by live fetch)
window.SAMPLE = [];

window.fetchAttendance = async function() {
  const resp = await fetch(API_URL);
  if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
  const data = await resp.json();
  window.SAMPLE = data.map((m, i) => ({ ...m, title: titleFor(m, i) }));
  return window.SAMPLE;
};

window.fmtDuration = (m) => {
  m = +m;
  if (m < 90) return `${m} min`;
  const h = Math.floor(m / 60), r = m % 60;
  return r ? `${h}h ${r}m` : `${h}h`;
};

window.initials = (name) => name.split(' ').map(s => s[0]).join('').slice(0, 2).toUpperCase();

const PALETTES = [
  { bg: '#F4E3CE', fg: '#5C2C0A' },
  { bg: '#DDE0F2', fg: '#161E4A' },
  { bg: '#DEE6CE', fg: '#243216' },
  { bg: '#F0D9D4', fg: '#4E140C' },
  { bg: '#DFE2E6', fg: '#1F252C' },
];
window.paletteFor = (id) => {
  const n = String(id).split('').reduce((a, c) => a + c.charCodeAt(0), 0);
  return PALETTES[n % PALETTES.length];
};

window.fmtDate = (iso) => {
  const d = new Date(iso + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

window.fmtTime = (iso) => {
  const d = new Date(iso);
  return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
};

window.allPeople = () => {
  const map = new Map();
  for (const m of window.SAMPLE) {
    for (const a of m.attendees) {
      if (!map.has(a.userId)) map.set(a.userId, { ...a, meetings: [] });
      map.get(a.userId).meetings.push(m.meetingId);
    }
  }
  return [...map.values()];
};
