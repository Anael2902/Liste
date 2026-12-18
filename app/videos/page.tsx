'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import styles from './videos.module.css'

type Video = {
  id: string
  title: string
  src: string
  poster: string
}

const videos: Video[] = [
  {
    id: 'video-1',
    title: 'Juste trop belle',
    src: '/videos/video1.mp4',
    poster: '/images-videos/video-1.jpg',
  },
  {
    id: 'video-2',
    title: 'Madame la directrice',
    src: '/videos/video2.mp4',
    poster: '/images-videos/video-2.jpg',
  },
  {
    id: 'video-3',
    title: 'La plus mignonne',
    src: '/videos/video3.mp4',
    poster: '/images-videos/video-3.jpg',
  },
  {
    id: 'video-4',
    title: 'Qué miras bobo',
    src: '/videos/video4.mp4',
    poster: '/images-videos/video-4.jpg',
  },
  {
    id: 'video-5',
    title: 'Une bombe??',
    src: '/videos/video5.mp4',
    poster: '/images-videos/video-5.jpg',
  },
  {
    id: 'video-6',
    title: 'T\'étais d\'accord avec Louane..',
    src: '/videos/video6.mp4',
    poster: '/images-videos/video-6.jpg',
  },
  {
    id: 'video-7',
    title: 'La plus belle et la plus belle des coupes',
    src: '/videos/video7.mp4',
    poster: '/images-videos/video-7.jpg',
  }
]

export default function VideosPage() {
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null)

  useEffect(() => {
    if (!selectedVideo) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedVideo(null)
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedVideo])

  return (
    <main className={styles.page}>
      <button
        type="button"
        className={styles.backHomeButton}
        onClick={() => {
          window.location.href = '/'
        }}
        aria-label="Retour à l’accueil"
      >
        ←
      </button>

      <header className={styles.header}>
        <h1 className={styles.title}>Des vidéos qui me font sourire</h1>
      </header>

      <div className={styles.grid}>
        {videos.map((video) => (
          <button
            key={video.id}
            type="button"
            className={styles.card}
            onClick={() => setSelectedVideo(video)}
          >
            <div className={styles.thumbnail}>
              <Image
                src={video.poster}
                alt={video.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className={styles.thumbnailImage}
                loading="eager"
              />

              <span className={styles.playIcon} aria-hidden="true">
                ▶
              </span>
            </div>

            <div className={styles.cardBody}>
              <h2 className={styles.cardTitle}>{video.title}</h2>
            </div>
          </button>
        ))}
      </div>

      {selectedVideo && (
        <div
          className={styles.modal}
          role="dialog"
          aria-modal="true"
          aria-label={selectedVideo.title}
          onClick={() => setSelectedVideo(null)}
        >
          <button
            type="button"
            className={styles.closeButton}
            onClick={() => setSelectedVideo(null)}
            aria-label="Fermer la vidéo"
          >
            ×
          </button>

          <video
            key={selectedVideo.id}
            src={selectedVideo.src}
            controls
            autoPlay
            playsInline
            className={styles.fullVideo}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </main>
  )
}