import { useState } from 'react'

const EVENTS = [
  {
    title: 'Les Cas Perdus • Fluzz • Lollydusk',
    date: '2025-12-29',
    place: 'Supersonic / Bastille',
    description: 'Annonce courte : ce qui se passe et pourquoi venir.',
    cover: '/supersonic.jpg',
  },
  {
    title: 'Soirée Supersonic Juin 2026',
    date: '2026-06-01',
    place: 'Supersonic / Bastille',
    description: 'Pas encore de date annoncée.',
    cover: null,
  },
]

export default function Events() {
  const [index, setIndex] = useState(0)
  const event = EVENTS[index]

  const prev = () => setIndex((i) => (i - 1 + EVENTS.length) % EVENTS.length)
  const next = () => setIndex((i) => (i + 1) % EVENTS.length)

  const formattedDate = new Date(event.date).toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'long', year: 'numeric',
  })

  return (
    <section className="bg-gray-950 pb-16">
      <div className="h-24 bg-gradient-to-b from-gray-300 via-gray-950 to-gray-950" />
      <div className="mx-auto max-w-7xl px-6 pt-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight text-white">Nos événements</h2>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={prev}
            className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-white/5 text-white ring-1 ring-white/10 transition hover:bg-white/15"
          >
            <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M12.79 5.23a.75.75 0 01-.02 1.06L8.832 10l3.938 3.71a.75.75 0 11-1.04 1.08l-4.5-4.25a.75.75 0 010-1.08l4.5-4.25a.75.75 0 011.06.02z" clipRule="evenodd" />
            </svg>
          </button>

          <article className="flex-1 overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10 backdrop-blur transition">
            {event.cover && (
              <div className="h-56 w-full overflow-hidden">
                <img
                  src={event.cover}
                  alt={event.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold text-white">{event.title}</h3>
                  <p className="mt-1 text-sm text-white/60">{event.place}</p>
                </div>
                <div className="flex-none rounded-full bg-blue-400/10 px-3 py-1 text-xs font-medium text-blue-200 ring-1 ring-blue-200/20">
                  {formattedDate}
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-white/80">{event.description}</p>

              <div className="mt-6 flex justify-center gap-2">
                {EVENTS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setIndex(i)}
                    className={`h-1.5 rounded-full transition-all ${i === index ? 'w-6 bg-white' : 'w-1.5 bg-white/30'}`}
                  />
                ))}
              </div>
            </div>
          </article>

          <button
            onClick={next}
            className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-white/5 text-white ring-1 ring-white/10 transition hover:bg-white/15"
          >
            <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M7.21 14.77a.75.75 0 01.02-1.06L11.168 10 7.23 6.29a.75.75 0 111.04-1.08l4.5 4.25a.75.75 0 010 1.08l-4.5 4.25a.75.75 0 01-1.06-.02z" clipRule="evenodd" />
            </svg>
          </button>
        </div>

        <p className="mt-4 text-center text-xs text-white/30">
          {index + 1} / {EVENTS.length}
        </p>
      </div>
    </section>
  )
}