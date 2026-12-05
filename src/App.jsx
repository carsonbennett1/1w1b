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

function CountdownPage() {
  return (
    <>
      <a href="#/" className="back-link">&larr; Back</a>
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
        <p>&copy; {new Date().getFullYear()} 1 week, 1 book</p>
      </footer>
    </>
  )
}
