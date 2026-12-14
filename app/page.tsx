'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import styles from './page.module.css'

export default function HomePage() {
  const [ready, setReady] = useState(false)
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => setReady(true), 5000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <main className={styles.screen}>
      <div className={styles.background} />

      <div className={styles.content}>
        {!ready ? (
          <>
            <div className={styles.titleWrap}>
              <h1 className={styles.title}>Lucia la plus belle</h1>
            </div>

            <div className={styles.bar} />
          </>
        ) : (
          <div className={styles.enterChoices}>
            <button
              className={styles.enterButton}
              onClick={() => router.push('/carousel')}
            >
              Des images pour te montrer mes projections avec toi
            </button>
   <p className={styles.easterEgg}>easter egg apres la 3eme image, patiente 5 secondes</p>
            <button
              className={styles.enterButton}
              onClick={() => router.push('/videos')}
            >
              Des petites vidéos qui donnent le sourire
            </button>
          </div>
        )}
      </div>
    </main>
  )
}