'use client'

import dynamic from 'next/dynamic'

const HeroScene = dynamic(() => import('@/components/three/HeroScene'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 w-full h-full" />,
})

export default function HeroSceneWrapper() {
  return <HeroScene />
}
