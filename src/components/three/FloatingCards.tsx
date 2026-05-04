'use client'

import { useRef, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, RoundedBox, Text } from '@react-three/drei'
import * as THREE from 'three'

interface CardData {
  title: string
  score: number
  color: string
  position: [number, number, number]
}

function ProductCard3D({ data }: { data: CardData }) {
  const group = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!group.current) return
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5 + data.position[0]) * 0.15
  })

  return (
    <Float speed={1.5} rotationIntensity={0.1} floatIntensity={0.5}>
      <group ref={group} position={data.position}>
        {/* Card background */}
        <RoundedBox args={[2, 2.8, 0.1]} radius={0.1} smoothness={4}>
          <meshStandardMaterial
            color="#0f172a"
            metalness={0.5}
            roughness={0.3}
            transparent
            opacity={0.9}
          />
        </RoundedBox>

        {/* Gradient glow border */}
        <RoundedBox args={[2.05, 2.85, 0.08]} radius={0.1} smoothness={4} position={[0, 0, -0.01]}>
          <meshStandardMaterial
            color={data.color}
            emissive={data.color}
            emissiveIntensity={0.3}
            transparent
            opacity={0.3}
          />
        </RoundedBox>

        {/* Title text */}
        <Text
          position={[0, 0.8, 0.06]}
          fontSize={0.18}
          color="white"
          anchorX="center"
          anchorY="middle"
          maxWidth={1.6}
        >
          {data.title}
        </Text>

        {/* Score */}
        <Text
          position={[0, 0.2, 0.06]}
          fontSize={0.5}
          color={data.color}
          anchorX="center"
          anchorY="middle"
        >
          {data.score.toLocaleString()}
        </Text>

        {/* Score label */}
        <Text
          position={[0, -0.15, 0.06]}
          fontSize={0.12}
          color="#64748b"
          anchorX="center"
          anchorY="middle"
        >
          Benchmark Score
        </Text>

        {/* Progress bar background */}
        <mesh position={[0, -0.55, 0.06]}>
          <planeGeometry args={[1.6, 0.08]} />
          <meshBasicMaterial color="#1e293b" />
        </mesh>

        {/* Progress bar fill */}
        <mesh position={[(-1.6 / 2) + (data.score / 5000) * 1.6 / 2, -0.55, 0.07]}>
          <planeGeometry args={[(data.score / 5000) * 1.6, 0.08]} />
          <meshBasicMaterial color={data.color} />
        </mesh>
      </group>
    </Float>
  )
}

const defaultCards: CardData[] = [
  {
    title: 'iPhone 16 Pro',
    score: 1620,
    color: '#3b82f6',
    position: [-3.5, 0, 0],
  },
  {
    title: 'Galaxy S25 Ultra',
    score: 1580,
    color: '#8b5cf6',
    position: [0, 0, 0],
  },
  {
    title: 'Pixel 9 Pro',
    score: 1120,
    color: '#06b6d4',
    position: [3.5, 0, 0],
  },
]

function Scene({ cards }: { cards: CardData[] }) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[0, 5, 5]} intensity={2} color="#3b82f6" />
      <pointLight position={[-5, -3, 3]} intensity={1} color="#8b5cf6" />
      {cards.map((card, i) => (
        <ProductCard3D key={i} data={card} />
      ))}
    </>
  )
}

interface FloatingCardsProps {
  cards?: CardData[]
}

export default function FloatingCards({ cards = defaultCards }: FloatingCardsProps) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  if (!mounted) {
    return (
      <div className="w-full h-64 flex items-center justify-center">
        <div className="animate-shimmer w-full h-full rounded-2xl" />
      </div>
    )
  }

  return (
    <div className="w-full h-64">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }} style={{ background: 'transparent' }} gl={{ alpha: true }}>
        <Scene cards={cards} />
      </Canvas>
    </div>
  )
}
