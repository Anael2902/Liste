// components/AudioProvider.tsx
'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react'

type AudioContextValue = {
  volume: number
  setVolume: (value: number) => void
  isMuted: boolean
  toggleMute: () => void
  playMusic: () => void
  pauseMusic: () => void
}

const AudioContext = createContext<AudioContextValue | null>(null)

export function AudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [volume, setVolumeState] = useState(0.2)
  const [isMuted, setIsMuted] = useState(false)

  useEffect(() => {
    const audio = new Audio('/music.mp3')
    audio.loop = true
    audio.preload = 'auto'
    audio.volume = volume

    audioRef.current = audio

    return () => {
      audio.pause()
      audio.src = ''
      audioRef.current = null
    }
  }, [])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.volume = volume
  }, [volume])

  const setVolume = useCallback((value: number) => {
    const nextVolume = Math.min(1, Math.max(0, value))
    setVolumeState(nextVolume)

    const audio = audioRef.current
    if (!audio) return

    audio.volume = nextVolume

    if (nextVolume > 0 && audio.muted) {
      audio.muted = false
      setIsMuted(false)
    }
  }, [])

  const playMusic = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return

    audio.play().catch(() => {
      // Le navigateur peut bloquer la lecture avant une interaction.
    })
  }, [])

  const pauseMusic = useCallback(() => {
    audioRef.current?.pause()
  }, [])

  const toggleMute = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return

    const nextMuted = !audio.muted
    audio.muted = nextMuted
    setIsMuted(nextMuted)
  }, [])

  return (
    <AudioContext.Provider
      value={{
        volume,
        setVolume,
        isMuted,
        toggleMute,
        playMusic,
        pauseMusic,
      }}
    >
      {children}
    </AudioContext.Provider>
  )
}

export function useAudio() {
  const context = useContext(AudioContext)

  if (!context) {
    throw new Error('useAudio doit être utilisé dans un AudioProvider')
  }

  return context
}