import './App.css'

function App() {
  return (
    <div className="page">
      <header className="site-header">
        <button className="burger" type="button" aria-label="Open menu">
          <span />
          <span />
          <span />
        </button>
        <h1 className="site-name">1W1B</h1>
      </header>

      <main className="site-main">
        <section className="top-row">
          <aside className="sidebar">Sidebar</aside>
          <div className="top-stack">
            <section className="feature">Feature</section>
            <section className="highlight">Highlight</section>
          </div>
        </section>

        <section className="band band-primary">Primary band</section>
        <section className="band band-secondary">Secondary band</section>
      </main>

      <footer className="site-footer">Footer</footer>
    </div>
  )
}

export default App
