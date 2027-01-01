'use client'

import { useEffect, useMemo, useState } from 'react'
import css from './alive.module.css'
import { operatingHours, partyPackages, type PartyPackage } from '@/data/arcade'

const COLORS: Record<PartyPackage['tier'], string> = { player1: '#39FF88', 'high-roller': '#FF6FB5', royalty: '#FFE600' }
const usd = (n: number) => `$${n.toLocaleString('en-US')}`
const minutes = (t: string) => {
  const [, h, m, half] = t.match(/(\d+):(\d+) (AM|PM)/)!
  return ((Number(h) % 12) + (half === 'PM' ? 12 : 0)) * 60 + Number(m)
}
const clock = (m: number) => `${((Math.floor(m / 60) + 11) % 12) + 1}${m % 60 ? ':30' : ''} ${m >= 720 ? 'PM' : 'AM'}`

/** Start times on a weekday (0 is Monday) that leave room for the whole party. */
function startTimes(day: number, hours: number) {
  const w = operatingHours[day].privateWindow
  if (!w) return []
  const out: string[] = []
  for (let t = minutes(w.start); t + hours * 60 <= minutes(w.end); t += 60) out.push(clock(t))
  return out
}

/** Tokens as real stacks. One coin is 1,000 tokens. */
function TokenStacks({ tokens }: { tokens: number }) {
  const coins = Math.max(1, Math.round(tokens / 1000))
  const stacks = Math.ceil(coins / 12)
  return (
    <svg viewBox="0 0 400 118" className="w-full" role="img" aria-label={`${tokens.toLocaleString('en-US')} tokens in ${stacks} ${stacks === 1 ? 'stack' : 'stacks'}`}>
      {Array.from({ length: stacks }, (_, s) => {
        const n = Math.min(12, coins - s * 12)
        const x = 28 + s * 48
        return Array.from({ length: n }, (_, i) => {
          const y = 104 - i * 7.4
          return (
            <g key={`${s}-${i}`}>
              <path d={`M${x - 20} ${y}v-6h40v6a20 7 0 0 1-40 0z`} fill="#a87a00" />
              <ellipse cx={x} cy={y - 6} rx="20" ry="7" fill="#FFE600" stroke="#7a5800" strokeWidth="1" />
              {i === n - 1 && <ellipse cx={x} cy={y - 6} rx="12" ry="4" fill="none" stroke="#a87a00" strokeWidth="2" />}
            </g>
          )
        })
      })}
    </svg>
  )
}

export default function Parties() {
  const [id, setId] = useState('high-roller')
  const [guests, setGuests] = useState(30)
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [today, setToday] = useState('')
  const [done, setDone] = useState(false)
  const pkg = partyPackages.find((p) => p.id === id)!

  useEffect(() => {
    const d = new Date()
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the visitor's own date is only known in the browser
    setToday(`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`)
  }, [])

  function pick(next: string) {
    const p = partyPackages.find((x) => x.id === next)!
    setId(next)
    setGuests((g) => Math.min(p.maxGuests, Math.max(p.minGuests, g)))
    setTime('')
    setDone(false)
  }

  const day = date ? (new Date(`${date}T12:00:00`).getDay() + 6) % 7 : -1
  const times = useMemo(() => (day < 0 ? [] : startTimes(day, pkg.durationHours)), [day, pkg.durationHours])
  const openDays = operatingHours.filter((_, i) => startTimes(i, pkg.durationHours).length).map((d) => d.day)
  const total = pkg.priceFlat + pkg.pricePerGuest * guests
  const tokens = guests * (pkg.tokensPerGuest + (id === 'high-roller' ? 50 : 0))

  return (
    <>
      <section id="packages" className="wrap py-20 sm:py-28">
        <h2 className="h2">Pick your level</h2>
        <ol className="mt-10 sm:mt-14">
          {partyPackages.map((p) => (
            <li key={p.id} className={`${css.level} relative grid gap-x-10 gap-y-5 border-t-2 border-white/15 py-8 lg:grid-cols-[1.15fr_1fr_auto] lg:items-start`} style={{ '--c': COLORS[p.tier] } as React.CSSProperties}>
              <span aria-hidden className={css.tube} />
              <div>
                <h3 className={`${css.lit} text-3xl font-extrabold leading-none sm:text-5xl`} style={{ color: COLORS[p.tier] }}>{p.name}</h3>
                <p className="mt-3 max-w-sm text-arcade-soft">{p.tagline}</p>
              </div>
              <dl className="grid grid-cols-3 gap-4 font-mono">
                {[
                  ['Guests', `${p.minGuests} to ${p.maxGuests}`],
                  ['Hours', p.durationHours],
                  ['Tokens each', p.tokensPerGuest],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-sm text-arcade-muted">{k}</dt>
                    <dd className="mt-1 whitespace-nowrap text-lg font-bold sm:text-xl">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="lg:w-72">
                <p className="font-mono text-2xl font-bold">
                  {p.priceFlat > 0 && `${usd(p.priceFlat)} + `}{usd(p.pricePerGuest)}
                  <span className="text-base font-normal text-arcade-soft"> a guest</span>
                </p>
                <a href="#book" onClick={() => pick(p.id)} className="btn btn-line mt-4 w-full">Price {p.name}</a>
              </div>
              <details className="group lg:col-span-3">
                <summary className="link inline-block py-1">Everything in {p.name}</summary>
                <ul className="mt-4 grid gap-x-10 gap-y-2 text-arcade-soft sm:grid-cols-2 lg:grid-cols-3">
                  {[...p.foodInclusions, ...p.perks].map((x) => (
                    <li key={x} className="border-t border-white/20 pt-3">{x}</li>
                  ))}
                </ul>
              </details>
            </li>
          ))}
        </ol>
      </section>

      <section id="book" className="bg-arcade-surface py-20 sm:py-28">
        <form
          className="wrap grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20"
          onSubmit={(e) => {
            e.preventDefault()
            if (time) setDone(true); else document.getElementById('date')?.focus()
          }}
        >
          <div className="grid content-start gap-9">
            <h2 className="h2">Price your party</h2>
            <fieldset>
              <legend className="label">Package</legend>
              <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {partyPackages.map((p) => (
                  <label key={p.id} className="cursor-pointer">
                    <input type="radio" name="package" checked={id === p.id} onChange={() => pick(p.id)} className="peer sr-only" />
                    <span className="pick">{p.name}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div>
              <div className="flex items-end justify-between">
                <label htmlFor="guests" className="label">Guests</label>
                <output htmlFor="guests" className="font-mono text-5xl font-bold leading-none text-neon-yellow">{guests}</output>
              </div>
              <input
                id="guests" type="range" min={pkg.minGuests} max={pkg.maxGuests} value={guests}
                onChange={(e) => { setGuests(Number(e.target.value)); setDone(false) }}
                className="mt-3 w-full"
              />
              <p className="flex justify-between font-mono text-sm text-arcade-muted"><span>{pkg.minGuests}</span><span>{pkg.maxGuests}</span></p>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="date" className="label">Date</label>
                <input id="date" type="date" required min={today} value={date} aria-describedby="date-help"
                  onChange={(e) => { setDate(e.target.value); setTime(''); setDone(false) }} className="field mt-3" />
              </div>
              <div>
                <label htmlFor="time" className="label">Start time</label>
                <select id="time" required value={time} disabled={!times.length} onChange={(e) => { setTime(e.target.value); setDone(false) }} className="field mt-3">
                  <option value="">{!date ? 'Pick a date first' : times.length ? 'Choose a time' : 'No room that day'}</option>
                  {times.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <p id="date-help" aria-live="polite" className={`sm:col-span-2 ${date && !times.length ? 'text-neon-yellow' : 'text-arcade-soft'}`}>
                {date && !times.length ? `${operatingHours[day].day} can't fit a ${pkg.durationHours}-hour private party. ` : ''}
                {pkg.name} runs {pkg.durationHours} hours and fits on {openDays.length > 4 ? `every day except Friday${openDays.includes('Saturday') ? '' : ' and Saturday'}` : 'Monday to Thursday'}.
              </p>
            </div>
          </div>

          <div className="lg:pt-2">
            <div className="ticket" aria-live="polite">
              <p className="text-xl font-extrabold" style={{ color: COLORS[pkg.tier] }}>{pkg.name}, {guests} guests</p>
              <TokenStacks tokens={tokens} />
              <dl className="mt-2 font-mono">
                {[
                  ['Tokens', tokens.toLocaleString('en-US')],
                  ...(id === 'high-roller' ? [['Whole pizzas', Math.ceil(guests / 8)]] : id === 'royalty' ? [['Pizza', 'No limit'], ['Hosts', Math.ceil(guests / 25)]] : [['Pizza', 'A slice each']]),
                  ...(pkg.priceFlat ? [['Whole venue', usd(pkg.priceFlat)]] : []),
                  [`${guests} guests at ${usd(pkg.pricePerGuest)}`, usd(pkg.pricePerGuest * guests)],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 border-b border-white/15 py-2.5"><dt className="text-arcade-soft">{k}</dt><dd>{v}</dd></div>
                ))}
                <div className="flex items-baseline justify-between gap-4 pt-5"><dt>Estimate</dt><dd className="text-4xl font-bold text-neon-yellow">{usd(total)}</dd></div>
                <div className="flex justify-between gap-4 pt-2 text-arcade-soft"><dt>Deposit to hold it ({pkg.depositPercent}%)</dt><dd>{usd(Math.round((total * pkg.depositPercent) / 100))}</dd></div>
              </dl>
              <button type="submit" className="btn btn-hot mt-7 w-full">Ask for this date</button>
              {done && (
                <p role="status" className="mt-5 border-t-2 border-crt-green pt-4">
                  {pkg.name} for {guests} on {new Date(`${date}T12:00:00`).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} at {time}. This is a demo, so nothing was sent or booked.
                </p>
              )}
            </div>
          </div>
        </form>
      </section>
    </>
  )
}
