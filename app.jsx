const { useState: useStateA, useEffect: useEffectA } = React;

function LoadingScreen() {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      height: '100vh', background: '#F6F4EE', flexDirection: 'column', gap: 16,
    }}>
      <div style={{ fontFamily: 'Inter Tight, sans-serif', fontWeight: 600, fontSize: 18, letterSpacing: '-0.02em' }}>
        quorum<span style={{ color: '#C8651B' }}>.</span>
      </div>
      <div style={{ fontSize: 13, color: '#6B6760' }}>Loading attendance data…</div>
    </div>
  );
}

function ErrorScreen({ onRetry }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      height: '100vh', background: '#F6F4EE', flexDirection: 'column', gap: 12,
    }}>
      <div style={{ fontFamily: 'Inter Tight, sans-serif', fontWeight: 600, fontSize: 18 }}>
        quorum<span style={{ color: '#C8651B' }}>.</span>
      </div>
      <div style={{ fontSize: 14, color: '#3D3A33' }}>Could not reach the API.</div>
      <button onClick={onRetry} style={{
        marginTop: 4, padding: '8px 16px', borderRadius: 8, background: '#C8651B',
        color: '#fff', border: 0, font: "600 14px 'Inter Tight', sans-serif", cursor: 'pointer',
      }}>Retry</button>
    </div>
  );
}

function App() {
  const [route, setRoute] = useStateA({ screen: 'overview' });
  const [range, setRange] = useStateA('Last 30 days');
  const [syncing, setSyncing] = useStateA(false);
  const [status, setStatus] = useStateA('loading'); // 'loading' | 'ready' | 'error'
  const [tick, setTick] = useStateA(0); // bump to force re-render after data loads

  const load = () => {
    setSyncing(true);
    setStatus(prev => prev === 'ready' ? 'ready' : 'loading');
    window.fetchAttendance()
      .then(() => { setStatus('ready'); setSyncing(false); setTick(t => t + 1); })
      .catch(() => { setStatus('error'); setSyncing(false); });
  };

  useEffectA(() => { load(); }, []);

  if (status === 'loading') return <LoadingScreen />;
  if (status === 'error') return <ErrorScreen onRetry={load} />;

  const sessions = window.SAMPLE.length;
  let body = null;
  let title = 'Overview';
  let sub = 'Dashboard';

  if (route.screen === 'overview') {
    body = <window.OverviewScreen setRoute={setRoute} />;
    title = 'Attendance overview';
    sub = `Last 30 days · ${sessions} session${sessions !== 1 ? 's' : ''}`;
  } else if (route.screen === 'meeting') {
    body = <window.MeetingScreen id={route.id} setRoute={setRoute} />;
    title = 'Meeting detail';
    sub = 'Per-session breakdown';
  } else if (route.screen === 'meetings') {
    body = <window.OverviewScreen setRoute={setRoute} />;
    title = 'All meetings';
    sub = 'Sessions';
  } else if (route.screen === 'people') {
    body = <window.PeopleScreen />;
    title = 'People';
    sub = 'Roster';
  } else if (route.screen === 'trends') {
    body = (
      <div style={{ padding: 32 }}>
        <window.Card style={{ padding: 32, textAlign: 'center', color: '#6B6760' }}>
          Trends view — not designed yet.
        </window.Card>
      </div>
    );
    title = 'Trends';
    sub = 'Coming soon';
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F6F4EE' }}>
      <window.Sidebar route={route} setRoute={setRoute} />
      <main style={{ flex: 1, minWidth: 0 }}>
        <window.Header title={title} sub={sub} range={range} setRange={setRange} onSync={load} syncing={syncing} />
        {body}
      </main>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
