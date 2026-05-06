window.MeetingScreen = function MeetingScreen({ id, setRoute }) {
  const m = window.SAMPLE.find(x => x.meetingId === id) || window.SAMPLE[1];
  const start = new Date(m.attendees[0].joinTime).getTime();
  const startFloor = new Date(`${m.date}T17:00:00Z`).getTime();
  const endCeil   = new Date(`${m.date}T19:00:00Z`).getTime();
  const span = endCeil - startFloor;
  const avgDur = Math.round(m.attendees.reduce((s,a)=>s+ +a.duration, 0) / m.attendees.length);
  const head = +m.totalCount;
  const headTone = head >= 5 ? 'moss' : head >= 3 ? 'amber' : 'rust';

  return (
    <div style={{ padding: '24px 32px 64px', display: 'flex', flexDirection: 'column', gap: 24 }}>
      <button onClick={() => setRoute({ screen: 'overview' })} style={{
        background: 'transparent', border: 0, padding: '4px 0',
        font: "500 13px 'Inter Tight', sans-serif", color: '#2E3A8C',
        display: 'inline-flex', alignItems: 'center', gap: 6, cursor: 'pointer', alignSelf: 'flex-start',
      }}>
        <span style={{ transform: 'rotate(180deg)', display: 'inline-flex' }}><window.Icon name="chevron" size={14}/></span>
        Back to overview
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', gap: 14 }}>
        <window.Card style={{ padding: '20px 22px' }}>
          <window.Eyebrow style={{ marginBottom: 6 }}>{m.meetingId}</window.Eyebrow>
          <div style={{ fontFamily: 'Inter Tight, sans-serif', fontWeight: 600, fontSize: 28, letterSpacing: '-0.025em' }}>{m.title}</div>
          <div style={{ display: 'flex', gap: 14, marginTop: 10, fontSize: 13, color: '#3D3A33', fontFamily: 'JetBrains Mono, monospace' }}>
            <span>{m.date}</span><span>·</span><span>{m.startTime} → {m.endTime}</span>
          </div>
        </window.Card>
        <Stat label="Headcount" big={`${head}/5`} chipTone={headTone} chipText={head === 5 ? 'Full' : head >= 3 ? 'Partial' : 'Sparse'}/>
        <Stat label="Avg duration" big={`${avgDur}`} suffix=" min" chipTone="slate" chipText="of 120 max"/>
        <Stat label="On-time rate" big={`${Math.round(m.attendees.filter(a => new Date(a.joinTime).getTime() - startFloor <= 120000).length / m.attendees.length * 100)}%`} chipTone="moss" chipText="≤ 2 min late"/>
      </div>

      <window.Card style={{ padding: '22px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 18 }}>
          <div>
            <window.Eyebrow style={{ marginBottom: 4 }}>Attendance</window.Eyebrow>
            <div style={{ fontFamily: 'Inter Tight, sans-serif', fontWeight: 600, fontSize: 18, letterSpacing: '-0.02em' }}>Per-attendee timeline</div>
          </div>
          <div style={{ fontSize: 12, color: '#6B6760', fontFamily: 'JetBrains Mono, monospace' }}>{m.startTime} → {m.endTime}</div>
        </div>

        {/* Time axis */}
        <div style={{ display: 'grid', gridTemplateColumns: '180px 1fr 70px', alignItems: 'center', marginBottom: 6 }}>
          <div></div>
          <div style={{ position: 'relative', height: 16 }}>
            {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
              const ms = startFloor + t * span;
              const label = new Date(ms).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: 'UTC' });
              return <span key={i} style={{
                position: 'absolute', left: `${t*100}%`, transform: 'translateX(-50%)',
                fontSize: 10, color: '#A39E94', fontFamily: 'JetBrains Mono, monospace',
              }}>{label}</span>;
            })}
          </div>
          <div style={{ textAlign: 'right', fontSize: 10, color: '#A39E94', fontFamily: 'JetBrains Mono, monospace', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Duration</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {m.attendees.map(a => {
            const j = new Date(a.joinTime).getTime();
            const l = new Date(a.leaveTime).getTime();
            const left = ((j - startFloor) / span) * 100;
            const width = ((l - j) / span) * 100;
            const lateMin = Math.round((j - startFloor) / 60000);
            const onTime = lateMin <= 2;
            return (
              <div key={a.userId} style={{ display: 'grid', gridTemplateColumns: '180px 1fr 70px', alignItems: 'center', gap: 12 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <window.Avatar user={a} size={28}/>
                  <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
                    <span style={{ fontSize: 13, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.displayName}</span>
                    <span style={{ fontSize: 11, color: '#6B6760', fontFamily: 'JetBrains Mono, monospace' }}>
                      {onTime ? 'on time' : `${lateMin} min late`}
                    </span>
                  </div>
                </div>
                <div style={{ position: 'relative', height: 22, background: '#EFEBE2', borderRadius: 6 }}>
                  <div style={{
                    position: 'absolute', left: `${left}%`, width: `${width}%`, top: 0, bottom: 0,
                    background: onTime ? '#C8651B' : '#E18B47',
                    borderRadius: 6,
                    boxShadow: 'inset 0 0 0 1px rgba(20,19,15,0.08)',
                  }}/>
                </div>
                <div style={{ textAlign: 'right', fontFamily: 'JetBrains Mono, monospace', fontSize: 13 }}>{a.duration} min</div>
              </div>
            );
          })}
        </div>
      </window.Card>

      <window.Card style={{ padding: '18px 22px' }}>
        <window.Eyebrow>Notes</window.Eyebrow>
        <p style={{ marginTop: 8, fontSize: 14, color: '#3D3A33' }}>
          {head === 5
            ? 'Full attendance. Everyone joined within 5 minutes of start.'
            : head >= 3
              ? `${head} of 5 invitees showed. Carol joined ${Math.round((new Date(m.attendees.find(a=>a.userId==='u3')?.joinTime||0).getTime() - startFloor)/60000) || 0} minutes late.`
              : 'Sparse session. Consider rescheduling or trimming the invite list.'}
        </p>
      </window.Card>
    </div>
  );
};

function Stat({ label, big, suffix, chipTone, chipText }) {
  return (
    <window.Card style={{ padding: '18px 20px' }}>
      <window.Eyebrow>{label}</window.Eyebrow>
      <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 36, letterSpacing: '-0.02em', lineHeight: 1, marginTop: 10, fontWeight: 500 }}>
        {big}{suffix && <span style={{ color: '#A39E94', fontSize: 18 }}>{suffix}</span>}
      </div>
      <div style={{ marginTop: 8 }}>
        <window.Chip tone={chipTone} dot={false}>{chipText}</window.Chip>
      </div>
    </window.Card>
  );
}
