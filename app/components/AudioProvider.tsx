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
  playMusic: () => void
  pauseMusic: () => void
}

const AudioContext = createContext<AudioContextValue | null>(null)

export function AudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [volume, setVolume] = useState(0.35)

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
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  const playMusic = useCallback(() => {
    audioRef.current?.play().catch(() => {})
  }, [])

  const pauseMusic = useCallback(() => {
    audioRef.current?.pause()
  }, [])

  return (
    <AudioContext.Provider
      value={{ volume, setVolume, playMusic, pauseMusic }}
    >
      {children}
    </AudioContext.Provider>
  )
}

export function useAudio() {
  const context = useContext(AudioContext)

  if (!context) {
    throw new Error('useAudio doit être utilisé dans AudioProvider')
  }

  return context
}