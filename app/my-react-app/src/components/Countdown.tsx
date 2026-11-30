import { useEffect, useState } from 'react'

type CountdownProps = {
  target: string
  label?: string
}

function Countdown({ target, label }: CountdownProps) {
  const end = new Date(target).getTime()
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  const remaining = Math.max(0, end - now)
  const days = Math.floor(remaining / 86_400_000)
  const hours = Math.floor((remaining / 3_600_000) % 24)
  const minutes = Math.floor((remaining / 60_000) % 60)
  const seconds = Math.floor((remaining / 1000) % 60)
  const pad = (n: number) => String(n).padStart(2, '0')
  const units = [
    { value: days, name: 'Days' },
    { value: hours, name: 'Hours' },
    { value: minutes, name: 'Minutes' },
    { value: seconds, name: 'Seconds' },
  ]

  return (
    <div className="countdown">
      {label && <p className="countdown-label">{label}</p>}
      {remaining === 0 ? (
        <p className="countdown-done">Time's up!</p>
      ) : (
        <div className="countdown-boxes">
          {units.map((unit) => (
            <div className="countdown-box" key={unit.name}>
              <span className="countdown-number">{pad(unit.value)}</span>
              <span className="countdown-unit">{unit.name}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Countdown
