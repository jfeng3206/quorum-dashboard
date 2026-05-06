window.PeopleScreen = function PeopleScreen() {
  const people = window.allPeople();
  // Compute per-person stats across all meetings
  const totalMeetings = window.SAMPLE.length;
  const enriched = people.map(p => {
    const attended = window.SAMPLE.filter(m => m.attendees.some(a => a.userId === p.userId)).length;
    const durations = window.SAMPLE.flatMap(m => m.attendees.filter(a => a.userId === p.userId).map(a => +a.duration));
    const avgDur = durations.length ? Math.round(durations.reduce((s,d)=>s+d,0) / durations.length) : 0;
    const reliability = attended / totalMeetings;
    return { ...p, attended, totalMeetings, avgDur, reliability };
  }).sort((a,b) => b.reliability - a.reliability);

  return (
    <div style={{ padding: '24px 32px 64px', display: 'flex', flexDirection: 'column', gap: 24 }}>
      <window.Card>
        <div style={{ padding: '14px 22px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #EFEBE2' }}>
          <div>
            <window.Eyebrow style={{ marginBottom: 2 }}>Roster</window.Eyebrow>
            <div style={{ fontFamily: 'Inter Tight, sans-serif', fontWeight: 600, fontSize: 18, letterSpacing: '-0.02em' }}>People · sorted by reliability</div>
          </div>
          <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 12, color: '#6B6760' }}>{enriched.length} people · {totalMeetings} sessions</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr 1.4fr', padding: '10px 22px', background: '#FBFAF6', fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#6B6760', fontWeight: 500, borderBottom: '1px solid #EFEBE2' }}>
          <div>Name</div><div>Attended</div><div style={{ textAlign: 'right' }}>Avg duration</div><div style={{ textAlign: 'right' }}>Reliability</div>
        </div>
        {enriched.map((p, i) => (
          <div key={p.userId} style={{
            display: 'grid', gridTemplateColumns: '1.6fr 1fr 1fr 1.4fr', padding: '14px 22px',
            alignItems: 'center', borderBottom: i < enriched.length - 1 ? '1px solid #EFEBE2' : 0,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
              <window.Avatar user={p} size={32}/>
              <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{p.displayName}</span>
                <span style={{ fontSize: 12, color: '#6B6760', fontFamily: 'JetBrains Mono, monospace', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.email}</span>
              </div>
            </div>
            <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13 }}>{p.attended}<span style={{ color: '#A39E94' }}> / {p.totalMeetings}</span></div>
            <div style={{ textAlign: 'right', fontFamily: 'JetBrains Mono, monospace', fontSize: 13 }}>{p.avgDur} min</div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: 10 }}>
              <div style={{ width: 120, height: 6, background: '#EFEBE2', borderRadius: 999, overflow: 'hidden' }}>
                <div style={{ width: `${p.reliability * 100}%`, height: '100%', background: p.reliability === 1 ? '#4F6B3A' : p.reliability >= 0.5 ? '#C8651B' : '#A23A2C', borderRadius: 999 }}/>
              </div>
              <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, width: 36, textAlign: 'right' }}>{Math.round(p.reliability * 100)}%</span>
            </div>
          </div>
        ))}
      </window.Card>
    </div>
  );
};
