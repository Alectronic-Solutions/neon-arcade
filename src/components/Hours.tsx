import { operatingHours } from '@/data/arcade'

const short = (t: string) => (t === '12:00 AM' ? 'midnight' : t === '12:00 PM' ? 'noon' : t.replace(':00', ''))

export default function Hours({ parties = false }: { parties?: boolean }) {
  return (
    <table className="w-full max-w-lg text-left">
      <thead className={parties ? '' : 'sr-only'}>
        <tr><th className="pb-2 font-normal text-arcade-muted">Day</th><th className="pb-2 font-normal text-arcade-muted">Walk-in play</th>{parties && <th className="pb-2 font-normal text-arcade-muted">Private parties</th>}</tr>
      </thead>
      <tbody>
        {operatingHours.map((d) => (
          <tr key={d.day} className={parties ? 'border-t border-white/15' : ''}>
            <th scope="row" className={`pr-4 font-normal ${parties ? 'py-2.5' : 'py-1'}`}>{d.day}</th>
            <td className="pr-4 text-arcade-soft">{short(d.regularOpen)} to {short(d.regularClose)}</td>
            {parties && <td className="text-arcade-soft">{d.privateWindow ? `${short(d.privateWindow.start)} to ${short(d.privateWindow.end)}` : 'None'}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
