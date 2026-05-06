const { useMemo: useMemoO } = React;

window.OverviewScreen = function OverviewScreen({ setRoute }) {
  const meetings = [...window.SAMPLE].sort((a,b) => a.date.localeCompare(b.date));
  const totalSessions = meetings.length;
  const allDurations = meetings.flatMap(m => m.attendees.map(a => +a.duration));
  const avgDuration = Math.round(allDurations.reduce((a,b)=>a+b,0) / allDurations.length);
  const avgHead = (meetings.reduce((s,m) => s + +m.totalCount, 0) / meetings.length).toFixed(1);
  const uniquePeople = new Set(meetings.flatMap(m => m.attendees.map(a => a.userId))).size;

  // Trend bars
  const maxHead = Math.max(...meetings.map(m => +m.totalCount), 5);

  return (
    <div style={{ padding: '24px 32px 64px', display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* KPI strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14 }}>
        <Kpi label="Sessions" value={totalSessions} sub="Last 30 days" delta="+1"/>
        <Kpi label="Avg attendance" value={avgHead} suffix="/5" sub="Across all sessions" delta="+12%" deltaTone="moss"/>
        <Kpi label="Avg duration" value={avgDuration} suffix="min" sub="Per attendee" delta="-3 min" deltaTone="slate"/>
        <Kpi label="Unique people" value={uniquePeople} sub="Joined ≥ 1 session" delta="+2" deltaTone="moss"/>
      </div>

      {/* Trend chart */}
      <window.Card style={{ padding: '22px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 18 }}>
          <div>
            <window.Eyebrow style={{ marginBottom: 4 }}>Attendance trend</window.Eyebrow>
            <div style={{ fontFamily: 'Inter Tight, sans-serif', fontWeight: 600, fontSize: 18, letterSpacing: '-0.02em' }}>Headcount per session</div>
          </div>
          <div style={{ fontSize: 12, color: '#6B6760', fontFamily: 'JetBrains Mono, monospace' }}>3 sessions · {meetings[0].date} → {meetings.at(-1).date}</div>
        </div>
        <TrendChart meetings={meetings} maxHead={maxHead}/>
      </window.Card>

      {/* Meeting list */}
      <window.Card>
        <div style={{ padding: '14px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #EFEBE2' }}>
          <div>
            <window.Eyebrow style={{ marginBottom: 2 }}>Recent</window.Eyebrow>
            <div style={{ fontFamily: 'Inter Tight, sans-serif', fontWeight: 600, fontSize: 18, letterSpacing: '-0.02em' }}>All meetings</div>
          </div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <span style={{ position: 'absolute', left: 10, top: 9, color: '#A39E94' }}>
                <window.Icon name="search" size={14}/>
              </span>
              <input placeholder="Search" style={{
                padding: '7px 12px 7px 30px', borderRadius: 8, background: '#FFF', border: 0,
                boxShadow: 'inset 0 0 0 1px #D7D2C7',
                font: "400 13px 'Inter Tight', sans-serif", width: 180,
              }}/>
            </div>
            <window.Btn kind="outline" size="sm">
              <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
                <window.Icon name="download" size={13}/>Export
              </span>
            </window.Btn>
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 32px', padding: '10px 22px', background: '#FBFAF6', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#6B6760', fontWeight: 500, borderBottom: '1px solid #EFEBE2' }}>
          <div>Meeting</div><div>Date</div><div>Time</div><div style={{ textAlign: 'right' }}>Attendees</div><div style={{ textAlign: 'right' }}>Avg duration</div><div></div>
        </div>
        {meetings.slice().reverse().map((m, i) => {
          const avgDur = Math.round(m.attendees.reduce((s,a)=>s+ +a.duration, 0) / m.attendees.length);
          const head = +m.totalCount;
          const tone = head >= 5 ? 'moss' : head >= 3 ? 'amber' : 'rust';
          return (
            <button key={m.meetingId} onClick={() => setRoute({ screen: 'meeting', id: m.meetingId })} style={{
              display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr 1fr 32px', padding: '14px 22px',
              alignItems: 'center', borderBottom: i < meetings.length - 1 ? '1px solid #EFEBE2' : 0,
              background: 'transparent', border: 0, width: '100%', textAlign: 'left', cursor: 'pointer',
              transition: 'background 120ms var(--ease)',
            }}
              onMouseEnter={(e) => e.currentTarget.style.background = '#FBFAF6'}
              onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <strong style={{ fontWeight: 600, fontSize: 14 }}>{m.title}</strong>
                <span style={{ fontSize: 12, color: '#6B6760', fontFamily: 'JetBrains Mono, monospace' }}>{m.meetingId}</span>
              </div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, color: '#3D3A33' }}>{m.date}</div>
              <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, color: '#3D3A33' }}>{m.startTime}</div>
              <div style={{ textAlign: 'right' }}>
                <window.Chip tone={tone}>
                  <span style={{ fontFamily: 'JetBrains Mono, monospace' }}>{head}/5</span>
                </window.Chip>
              </div>
              <div style={{ textAlign: 'right', fontFamily: 'JetBrains Mono, monospace', fontSize: 13 }}>{avgDur} min</div>
              <div style={{ color: '#A39E94', display: 'flex', justifyContent: 'flex-end' }}>
                <window.Icon name="chevron" size={16}/>
              </div>
            </button>
          );
        })}
      </window.Card>
    </div>
  );
};

function Kpi({ label, value, suffix, sub, delta, deltaTone = 'moss' }) {
  return (
    <window.Card style={{ padding: '18px 20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <window.Eyebrow>{label}</window.Eyebrow>
        {delta && <window.Chip tone={deltaTone} dot={false}>
          <span style={{ fontFamily: 'JetBrains Mono, monospace' }}>{delta}</span>
        </window.Chip>}
      </div>
      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontVariantNumeric: 'tabular-nums', fontSize: 40, letterSpacing: '-0.02em', lineHeight: 1, marginTop: 12, fontWeight: 500 }}>
        {value}{suffix && <span style={{ color: '#A39E94', fontSize: 22 }}>{suffix}</span>}
      </div>
      <div style={{ fontSize: 12, color: '#6B6760', marginTop: 6 }}>{sub}</div>
    </window.Card>
  );
}

function TrendChart({ meetings, maxHead }) {
  const W = 760, H = 220, padL = 30, padR = 12, padT = 10, padB = 28;
  const innerW = W - padL - padR, innerH = H - padT - padB;
  const points = meetings.map((m, i) => {
    const x = padL + (meetings.length === 1 ? innerW/2 : (i / (meetings.length - 1)) * innerW);
    const y = padT + innerH - (+m.totalCount / maxHead) * innerH;
    return { x, y, m };
  });
  const path = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
  const fill = `${path} L${points.at(-1).x},${padT+innerH} L${points[0].x},${padT+innerH} Z`;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 220 }}>
      <defs>
        <linearGradient id="trendFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#C8651B" stopOpacity="0.18"/>
          <stop offset="100%" stopColor="#C8651B" stopOpacity="0"/>
        </linearGradient>
      </defs>
      {/* gridlines */}
      {[0,1,2,3,4,5].map(n => {
        const y = padT + innerH - (n / maxHead) * innerH;
        return <g key={n}>
          <line x1={padL} x2={W-padR} y1={y} y2={y} stroke="#EFEBE2" strokeWidth="1"/>
          <text x={padL - 8} y={y + 3} textAnchor="end" fontSize="10" fill="#A39E94" fontFamily="JetBrains Mono, monospace">{n}</text>
        </g>;
      })}
      <path d={fill} fill="url(#trendFill)"/>
      <path d={path} fill="none" stroke="#C8651B" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"/>
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="4" fill="#FFF" stroke="#C8651B" strokeWidth="1.75"/>
          <text x={p.x} y={H-8} textAnchor="middle" fontSize="11" fill="#6B6760" fontFamily="JetBrains Mono, monospace">{p.m.date.slice(5)}</text>
        </g>
      ))}
    </svg>
  );
}
