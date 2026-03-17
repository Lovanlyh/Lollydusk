import { useEffect, useRef, useState } from 'react'
import music from '../assets/music/Come_In.mp3'

export default function useAudio() {
  const audioRef = useRef(null)
  const startedRef = useRef(false)
  const [volume, setVolume] = useState(0.3)
  const [isMuted, setIsMuted] = useState(false)

  const ensureAudio = () => {
    if (audioRef.current) return audioRef.current
    const audio = new Audio(music)
    audio.loop = true
    audioRef.current = audio
    return audio
  }

  const tryPlay = () => {
    const audio = ensureAudio()
    audio.volume = isMuted ? 0 : volume
    audio.play().catch(() => {
    })
  }

  useEffect(() => {
    ensureAudio()

    const onFirstInteract = () => {
      if (startedRef.current) return
      startedRef.current = true
      tryPlay()
    }

    window.addEventListener('pointerdown', onFirstInteract, { once: true })
    window.addEventListener('keydown', onFirstInteract, { once: true })

    return () => {
      window.removeEventListener('pointerdown', onFirstInteract)
      window.removeEventListener('keydown', onFirstInteract)
      audioRef.current?.pause()
      audioRef.current = null
    }
  }, [])

  const handleVolume = (e) => {
    const val = parseFloat(e.target.value)
    setVolume(val)
    setIsMuted(val === 0)
    const audio = ensureAudio()
    audio.volume = val
    if (val > 0) tryPlay()
  }

  const toggleMute = () => {
    const newMuted = !isMuted
    setIsMuted(newMuted)
    const audio = ensureAudio()
    audio.volume = newMuted ? 0 : volume
    if (!newMuted) tryPlay()
  }

  return { volume, isMuted, handleVolume, toggleMute }
}