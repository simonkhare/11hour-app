import Dashboard from './Dashboard';

export default function App() {
  return (
    <div style={{ background: '#121212', minHeight: '100vh', color: '#fff', padding: '20px' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ fontSize: '3rem', margin: '0', color: '#e63946' }}>11thHour.ai</h1>
        <p style={{ color: '#888', margin: '5px 0 0 0' }}>The Solo-Developer Academic Triage Engine</p>
      </header>
      <main>
        <Dashboard />
      </main>
    </div>
  );
}