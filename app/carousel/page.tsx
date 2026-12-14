'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { useAudio } from './../components/AudioProvider'
import styles from './carousel.module.css'


const slides = [
  {
    src: '/images/machu-picchu.png',
    alt: 'Souvenir 1',
    caption: 'Notre premier voyage ensemble au Pérou',
  },
  {
    src: '/images/epinal.png',
    alt: 'Souvenir 2',
    caption: 'Petite balade au Parc du Château d’Epinal',
  },
  {
    src: '/images/cuisine1.png',
    alt: 'Souvenir 3',
    caption: 'Après le 8e porridge de la semaine et  je fais semblant d\'être dégouté alors que j\'aime trop ',
  },
]

type Answer = 'yes' | 'no' | null

export default function CarouselPage() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [answer, setAnswer] = useState<Answer>(null)
  const [showChoiceBox, setShowChoiceBox] = useState(false)

  const {
    volume,
    setVolume,
    isMuted,
    toggleMute,
    playMusic,
    pauseMusic,
  } = useAudio()

  useEffect(() => {
    playMusic()

    const unlockAudio = () => {
      playMusic()
      window.removeEventListener('pointerdown', unlockAudio)
      window.removeEventListener('keydown', unlockAudio)
    }

    window.addEventListener('pointerdown', unlockAudio)
    window.addEventListener('keydown', unlockAudio)

    return () => {
      window.removeEventListener('pointerdown', unlockAudio)
      window.removeEventListener('keydown', unlockAudio)
      pauseMusic()
    }
  }, [playMusic, pauseMusic])

  useEffect(() => {
    const track = trackRef.current
    if (!track) return

    const handleScroll = () => {
      const index = Math.round(track.scrollLeft / track.clientWidth)
      setActive(index)
    }

    track.addEventListener('scroll', handleScroll, { passive: true })
    return () => track.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (active !== slides.length - 1) {
      setShowChoiceBox(false)
      setAnswer(null)
      return
    }

    const timer = setTimeout(() => {
      setShowChoiceBox(true)
    }, 6000)

    return () => clearTimeout(timer)
  }, [active])

  const goTo = (index: number) => {
    const track = trackRef.current
    if (!track) return

    track.scrollTo({
      left: index * track.clientWidth,
      behavior: 'smooth',
    })
  }

  const isLastSlide = active === slides.length - 1

  return (
    <main className={styles.page}>
      <div ref={trackRef} className={styles.track}>
        {slides.map((slide, index) => (
          <section key={slide.src} className={styles.slide}>
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className={styles.image}
            />

            <div className={styles.overlay} />
            <h2 className={styles.caption}>{slide.caption}</h2>
          </section>
        ))}
      </div>

      <button
        className={`${styles.arrow} ${styles.arrowLeft}`}
        onClick={() => goTo(Math.max(0, active - 1))}
        aria-label="Image précédente"
      >
        ‹
      </button>

      <button
        className={`${styles.arrow} ${styles.arrowRight}`}
        onClick={() => goTo(Math.min(slides.length - 1, active + 1))}
        aria-label="Image suivante"
      >
        ›
      </button>

      <div className={styles.dots}>
        {slides.map((_, index) => (
          <button
            key={index}
            className={`${styles.dot} ${
              active === index ? styles.dotActive : ''
            }`}
            onClick={() => goTo(index)}
            aria-label={`Aller à l’image ${index + 1}`}
          />
        ))}
      </div>

      {isLastSlide && showChoiceBox && (
        <div className={styles.choiceBox}>
          {answer && (
            <button
              type="button"
              className={styles.choiceClose}
              onClick={() => {
                setShowChoiceBox(false)
                setAnswer(null)
              }}
              aria-label="Fermer la boîte"
            >
              ×
            </button>
          )}

          {!answer ? (
            <div className={styles.choiceContent}>
              <p className={styles.choiceText}>
                Veux-tu faire de moi ton petit copain ?
              </p>

              <div className={styles.choiceActions}>
                <button
                  className={styles.choiceButton}
                  onClick={() => setAnswer('yes')}
                >
                  Oui
                </button>

                <button
                  className={`${styles.choiceButton} ${styles.choiceButtonSecondary}`}
                  onClick={() => setAnswer('no')}
                >
                  Non
                </button>
              </div>
            </div>
          ) : (
            <div className={styles.choiceResult}>
              <Image
                src={
                  answer === 'yes'
                    ? '/images/bebe.jpg'
                    : '/images/bebe.jpg'
                }
                alt={answer === 'yes' ? 'Réponse oui' : 'Réponse non'}
                fill
                sizes="(max-width: 768px) 90vw, 600px"
                className={styles.choiceResultImage}
              />

              <div className={styles.choiceResultOverlay} />

              <p className={styles.choiceResultText}>
                {answer === 'yes'
                  ? 'Je vais pleurer de joie comme ce bébé !'
                  : 'Je vais pleurer de tristesse comme ce bébé, mais je te remercie pour tout. Prends soin de toi.'}
              </p>
            </div>
          )}
        </div>
      )}

      <div className={styles.volumeControl}>
        <span className={styles.volumeIcon} aria-hidden="true">
          ♪
        </span>

        <input
          className={styles.volumeSlider}
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(event) => setVolume(Number(event.target.value))}
          aria-label="Volume de la musique"
        />

        <button
          type="button"
          className={styles.muteButton}
          onClick={toggleMute}
          aria-label={isMuted ? 'Réactiver le son' : 'Couper le son'}
        >
          {isMuted ? '🔇' : '🔊'}
        </button>
      </div>
      <div className={styles.buttonBackHome}>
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
      </div>
    </main>
  )
}   
  