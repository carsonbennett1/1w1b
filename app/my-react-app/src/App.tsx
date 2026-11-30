import './App.css'
import Countdown from './components/Countdown'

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
            <section className="feature">
              <Countdown
                target="2026-12-03T17:00:00-08:00"
                label="Countdown to Thursday, 5 PM"
              />
            </section>
            <section className="highlight">
              <h3>Book</h3>
              <h3>Author</h3>
              <h3>Details</h3>
              <h3>Pages</h3>
            </section>
          </div>
        </section>

        <section className="band band-primary">
          <div className="primary-band-quote">
            <h2><i>"a mind needs a book as a sword needs a whetstone, if it is to keep its edge"</i> - Tyrion Lannister</h2>
          </div>
        </section>
        <section className="band band-secondary">Secondary band</section>
      </main>

      <footer className="site-footer">Footer</footer>
    </div>
  )
}

export default App
