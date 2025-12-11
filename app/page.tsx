'use client'

import dynamic from 'next/dynamic'
import { Suspense } from 'react'

const FishingScene = dynamic(() => import('./components/FishingScene'), {
  ssr: false,
  loading: () => <div className="loading">Loading 3D Scene...</div>
})

export default function Home() {
  return (
    <main>
      <div className="scene-title">
        Scene 2: Master Farmer Decides to Fish
      </div>
      <Suspense fallback={<div className="loading">Loading...</div>}>
        <FishingScene />
      </Suspense>
      <div className="character-description">
        Master Farmer: Muscular Indian farmer, 30-35 years, sharp jawline, medium-long white beard,
        thick eyebrows, deep brown eyes, wheatish skin, bodybuilder physique with six-pack abs,
        wearing white dhoti and white pagdi, traditional Indian look
      </div>
    </main>
  )
}
