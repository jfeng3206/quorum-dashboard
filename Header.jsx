window.Header = function Header({ title, sub, range, setRange, onSync, syncing }) {
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 5,
      background: 'rgba(246,244,238,0.78)',
      backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
      borderBottom: '1px solid #D7D2C7',
      padding: '20px 32px 18px',
      display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 24,
    }}>
      <div>
        <window.Eyebrow style={{ marginBottom: 6 }}>{sub || 'Overview'}</window.Eyebrow>
        <h1 style={{ fontFamily: 'Inter Tight, sans-serif', fontWeight: 600, fontSize: 32, lineHeight: 1, letterSpacing: '-0.025em' }}>{title}</h1>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <select value={range} onChange={(e)=>setRange(e.target.value)} style={{
          padding: '8px 12px', borderRadius: 8, background: '#FFF', border: 0,
          boxShadow: 'inset 0 0 0 1px #D7D2C7',
          font: "500 13px 'Inter Tight', sans-serif", color: '#14130F',
        }}>
          <option>Last 30 days</option>
          <option>Last 7 days</option>
          <option>This quarter</option>
        </select>
        <window.Btn kind="ink" size="sm" onClick={onSync}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <window.Icon name="refresh" size={14}/>{syncing ? 'Syncing…' : 'Sync now'}
          </span>
        </window.Btn>
      </div>
    </header>
  );
};
