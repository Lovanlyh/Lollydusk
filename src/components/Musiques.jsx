import { useState, useRef } from 'react'

const SORTIES = [
  { title: 'Sail', date: '2026-02-16', place: 'Paris', preview: '', spotify: 'https://open.spotify.com/intl-fr/track/3L6yxXpLamPzc7ZyYrHF5Z?si=2900cca58fcb4dca', cover: '/sail.jpg' },
  { title: 'Old days', date: '2025-11-17', place: 'Paris', preview: '', spotify: 'https://open.spotify.com/intl-fr/track/6nZMfqxeaIzfPvImS2QxU9?si=685192208e2d4989', cover: '/old_days.jpg' },
  { title: 'Everything we all wanna do', date: '2025-11-03', place: 'Paris', preview: '', spotify: 'https://open.spotify.com/intl-fr/track/6lFhUQ9SAgnTkFgym1Vwea?si=65be7cc94c334537', cover: '/everything.jpg' },
  { title: 'Myself', date: '2025-10-27', place: 'Paris', preview: '', spotify: 'https://open.spotify.com/intl-fr/track/0eIe2mImKfVMHpqtf9Gop5?si=9f3c7fa80aab4c31', cover: '/myself.jpg' },
  { title: 'Hate song', date: '2025-10-20', place: 'Paris', preview: '', spotify: 'https://open.spotify.com/intl-fr/track/6nf16dY2EROkgDBkSCQfmq?si=40506d474cba46c6', cover: '/hate_song.jpg' },
  { title: 'Paris Face', date: '2025-10-13', place: 'Paris', preview: '', spotify: 'https://open.spotify.com/intl-fr/track/1UDM4pBAiAtenIqxgyGn4b?si=5e1566ab951a4d86', cover: '/parisface.jpg' },
  { title: 'Lollypop', date: '2025-10-06', place: 'Paris', preview: '', spotify: 'https://open.spotify.com/intl-fr/track/10g1rtZBZqApnZRnw6etng?si=33f84e5586454983', cover: '/lollypop.jpg' },
  { title: '2324', date: '2025-09-29', place: 'Paris', preview: '', spotify: 'https://open.spotify.com/intl-fr/track/04QfEfFo57gUO5nZ7l8PYP?si=4887a27b718a4b2b', cover: '/2324.jpg' },
  { title: 'Hands Up', date: '2025-09-22', place: 'Paris', preview: '', spotify: 'https://open.spotify.com/intl-fr/track/2PEM5Da3aYCWiYmNHKv5uT?si=a4b837b526e84fe9', cover: '/handsup.jpg' },
  { title: 'Come In', date: '2025-09-15', place: 'Paris', preview: '', spotify: 'https://open.spotify.com/intl-fr/track/2EtI2LsbNOvRef8zdGtNNH?si=08012fb4748542ee', cover: '/comein.jpg' },
]

const SpotifyIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="#1DB954">
    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"></path>
  </svg>
)

function SortieCard({ title, artist, date, place, preview, spotify, cover }) {
  const [playing, setPlaying] = useState(false)
  const audioRef = useRef(null)

  const formattedDate = new Date(date).toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'short', year: 'numeric',
  })

  const handlePlay = (e) => {
    e.stopPropagation()
    if (!preview) {
      window.open(spotify, '_blank')
      return
    }
    if (playing) {
      audioRef.current.pause()
      setPlaying(false)
    } else {
      audioRef.current.play()
      setPlaying(true)
    }
  }

  return (
    <article className="group relative rounded-2xl bg-white/5 p-3 transition hover:bg-white/10 cursor-pointer">
      {/* Cover */}
      <div className="relative mb-3 aspect-square w-full overflow-hidden rounded-xl bg-gray-800">
        {cover ? (
          <img src={cover} alt={title} className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-4xl">🎵</div>
        )}
        <button
          onClick={handlePlay}
          className="absolute bottom-2 right-2 flex h-10 w-10 items-center justify-center rounded-full bg-[#1DB954] shadow-lg opacity-0 translate-y-1 transition group-hover:opacity-100 group-hover:translate-y-0"
        >
          {playing ? (
            <svg className="h-4 w-4 fill-black" viewBox="0 0 16 16">
              <rect x="3" y="2" width="4" height="12" rx="1" />
              <rect x="9" y="2" width="4" height="12" rx="1" />
            </svg>
          ) : (
            <svg className="h-4 w-4 fill-black" viewBox="0 0 16 16">
              <polygon points="4,2 14,8 4,14" />
            </svg>
          )}
        </button>
      </div>

      <p className="truncate text-sm font-semibold text-white">{title}</p>
      <p className="truncate text-xs text-white/60">{artist}</p>
      
      <div className="mt-2 flex items-center justify-between">
        <span className="text-xs text-white/40">{formattedDate} · {place}</span>
        <button
          onClick={(e) => { e.stopPropagation(); window.open(spotify, '_blank') }}
          className="opacity-60 transition hover:opacity-100 bg-transparent border-none cursor-pointer p-0"
          title="Ouvrir sur Spotify"
        >
          <SpotifyIcon />
        </button>
      </div>

      {preview && (
        <audio
          ref={audioRef}
          src={preview}
          onEnded={() => setPlaying(false)}
        />
      )}
    </article>
  )
}

export default function Sorties() {
  return (
    <section className="bg-gray-950 pb-16 text-white">
      <div className="h-24 bg-gradient-to-b from-gray-950 to-gray-950" />
      <div className="mx-auto max-w-7xl px-6 pt-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold tracking-tight">Nos sorties musicales</h2>
           {/* <p className="mt-2 text-white/70">10 concerts, 10 moments.</p>*/} 
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {SORTIES.map((s) => (
            <SortieCard key={`${s.title}-${s.date}`} {...s} />
          ))}
        </div>
      </div>
    </section>
  )
}