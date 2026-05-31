function App() {
  return (
    <div className="container">
      <div style={{ padding: '50px 0', textAlign: 'center' }}>
        <div className="glass-panel" style={{ padding: '40px', maxWidth: '600px', margin: '0 auto' }}>
          <h1 style={{ marginBottom: '20px', fontSize: '2.5rem' }}>Lost and Found</h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '30px' }}>
            Welcome to the school's official lost and found platform. 
            Step 1 Setup complete!
          </p>
          <button className="btn-primary">Get Started</button>
        </div>
      </div>
    </div>
  )
}

export default App
