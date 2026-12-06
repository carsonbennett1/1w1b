import { useEffect, useState } from 'react'

function HomePage() {
  return (
    <>
      <div className="hero">
        <h1 className="site-title">1 week, 1 book</h1>
      </div>
      <nav className="home-buttons">
        <a href="#/countdown" className="ask-button">
          final countdown
        </a>
        <a href="#/data" className="ask-button">
          for the data nerds
        </a>
        <a href="#/reader" className="ask-button">
          meet the reader
        </a>
      </nav>
    </>
  )
}

function DataPage() {
  return (
    <>
      <a href="#/" className="back-link">&larr; Back</a>
    </>
  )
}

function ReaderPage() {
  return (
    <>
      <a href="#/" className="back-link">&larr; Back</a>
    </>
  )
}

const TZ = 'America/Los_Angeles'

// Wall-clock parts of `date` in Pacific time.
function pacificParts(date) {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: TZ, hourCycle: 'h23', weekday: 'short',
    year: 'numeric', month: 'numeric', day: 'numeric',
    hour: 'numeric', minute: 'numeric', second: 'numeric',
  }).formatToParts(date)
  const get = (t) => parts.find((p) => p.type === t).value
  return {
    y: +get('year'), m: +get('month') - 1, d: +get('day'),
    h: +get('hour'), min: +get('minute'), s: +get('second'),
    wd: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')),
  }
}

// Next Thursday 5:00pm Pacific (handles PST/PDT automatically).
function nextDeadline(now = new Date()) {
  const p = pacificParts(now)
  let add = (4 - p.wd + 7) % 7
  if (add === 0 && p.h >= 17) add = 7
  const wallAsUtc = Date.UTC(p.y, p.m, p.d + add, 17)
  const guess = new Date(wallAsUtc)
  const g = pacificParts(guess)
  const offset = Date.UTC(g.y, g.m, g.d, g.h, g.min, g.s) - guess.getTime()
  return new Date(wallAsUtc - offset)
}

function CountdownPage() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const total = Math.max(0, Math.floor((nextDeadline(now) - now) / 1000))
  const units = [
    ['days', Math.floor(total / 86400)],
    ['hours', Math.floor(total / 3600) % 24],
    ['minutes', Math.floor(total / 60) % 60],
    ['seconds', total % 60],
  ]

  return (
    <>
      <a href="#/" className="back-link">&larr; Back</a>
      <div className="countdown" role="timer" aria-label="Time until Thursday 5pm Pacific">
        {units.map(([label, value]) => (
          <div className="countdown-unit" key={label}>
            <span className="countdown-value">{String(value).padStart(2, '0')}</span>
            <span className="countdown-label">{label}</span>
          </div>
        ))}
      </div>
      <p className="countdown-note">until Thursday, 5:00pm Pacific</p>
    </>
  )
}

export default function App() {
  const [route, setRoute] = useState(window.location.hash)

  useEffect(() => {
    const onHashChange = () => {
      setRoute(window.location.hash)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return (
    <>
      <main>
        {route === '#/countdown' ? <CountdownPage />
          : route === '#/data' ? <DataPage />
          : route === '#/reader' ? <ReaderPage />
          : <HomePage />}
      </main>

      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} 1W1B</p>
      </footer>
    </>
  )
}
