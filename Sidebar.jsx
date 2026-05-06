window.Sidebar = function Sidebar({ route, setRoute }) {
  const items = [
    { id: 'overview', label: 'Overview', icon: 'home' },
    { id: 'meetings', label: 'Meetings', icon: 'calendar' },
    { id: 'people', label: 'People', icon: 'users' },
    { id: 'trends', label: 'Trends', icon: 'trending' },
  ];
  return (
    <aside style={{
      width: 240, borderRight: '1px solid #D7D2C7',
      padding: '20px 14px', display: 'flex', flexDirection: 'column',
      background: '#F6F4EE', flexShrink: 0,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '4px 10px 22px' }}>
        <img src="./assets/logo-mark.svg" alt="" width="28" height="28"/>
        <span style={{ fontFamily: 'Inter Tight, sans-serif', fontWeight: 600, fontSize: 18, letterSpacing: '-0.02em' }}>
          quorum<span style={{ color: '#C8651B' }}>.</span>
        </span>
      </div>
      <nav style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {items.map(it => {
          const active = route.screen === it.id || (it.id === 'meetings' && route.screen === 'meeting');
          return (
            <button key={it.id} onClick={() => setRoute({ screen: it.id })} style={{
              background: active ? '#FFFFFF' : 'transparent',
              boxShadow: active ? '0 1px 0 rgba(20,19,15,0.04), inset 0 0 0 1px rgba(20,19,15,0.06)' : 'none',
              color: active ? '#14130F' : '#3D3A33',
              border: 0, padding: '8px 10px', borderRadius: 8,
              display: 'flex', alignItems: 'center', gap: 10,
              font: `${active ? 600 : 500} 14px 'Inter Tight', sans-serif`,
              cursor: 'pointer', textAlign: 'left',
            }}>
              <window.Icon name={it.icon} size={16} color={active ? '#C8651B' : '#6B6760'}/>
              {it.label}
            </button>
          );
        })}
      </nav>
      <div style={{ marginTop: 'auto', display: 'flex', alignItems: 'center', gap: 10, padding: '8px 10px', borderTop: '1px solid #EFEBE2' }}>
        <div style={{ width: 28, height: 28, borderRadius: 999, background: '#DDE0F2', color: '#161E4A', display: 'flex', alignItems: 'center', justifyContent: 'center', font: '600 11px Inter Tight, sans-serif' }}>YO</div>
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.2 }}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>You</span>
          <span style={{ fontSize: 11, color: '#6B6760' }}>chuwatest.onmicrosoft.com</span>
        </div>
        <window.Icon name="settings" size={14} color="#A39E94"/>
      </div>
    </aside>
  );
};
