'use client'

import { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

interface RadarChartProps {
  dataA: number[]
  dataB: number[]
  labels: string[]
  nameA: string
  nameB: string
}

function RadarMesh({
  data,
  color,
  maxValue = 100,
}: {
  data: number[]
  color: string
  maxValue?: number
}) {
  const mesh = useRef<THREE.Mesh>(null)
  const n = data.length

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const vertices: number[] = []
    const indices: number[] = []

    vertices.push(0, 0, 0)
    for (let i = 0; i < n; i++) {
      const angle = (i / n) * Math.PI * 2 - Math.PI / 2
      const r = (data[i] / maxValue) * 2.5
      vertices.push(Math.cos(angle) * r, Math.sin(angle) * r, 0)
    }

    for (let i = 0; i < n; i++) {
      indices.push(0, i + 1, ((i + 1) % n) + 1)
    }

    geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
    geo.setIndex(indices)
    geo.computeVertexNormals()
    return geo
  }, [data, n, maxValue])

  useFrame((state) => {
    if (!mesh.current) return
    mesh.current.rotation.z = state.clock.elapsedTime * 0.1
  })

  return (
    <mesh ref={mesh} geometry={geometry}>
      <meshBasicMaterial color={color} transparent opacity={0.35} side={THREE.DoubleSide} />
    </mesh>
  )
}

function RadarOutline({ n = 6 }: { n?: number }) {
  const lines = useMemo(() => {
    const result = []
    for (let ring = 1; ring <= 4; ring++) {
      const r = (ring / 4) * 2.5
      const points: THREE.Vector3[] = []
      for (let i = 0; i <= n; i++) {
        const angle = (i / n) * Math.PI * 2 - Math.PI / 2
        points.push(new THREE.Vector3(Math.cos(angle) * r, Math.sin(angle) * r, -0.01))
      }
      result.push(points)
    }
    return result
  }, [n])

  const spokes = useMemo(() => {
    const result = []
    for (let i = 0; i < n; i++) {
      const angle = (i / n) * Math.PI * 2 - Math.PI / 2
      result.push([
        new THREE.Vector3(0, 0, -0.01),
        new THREE.Vector3(Math.cos(angle) * 2.5, Math.sin(angle) * 2.5, -0.01),
      ])
    }
    return result
  }, [n])

  return (
    <>
      {lines.map((points, i) => (
        <line key={`ring-${i}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[new Float32Array(points.flatMap((p) => [p.x, p.y, p.z])), 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#ffffff" transparent opacity={0.1} />
        </line>
      ))}
      {spokes.map((pts, i) => (
        <line key={`spoke-${i}`}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[new Float32Array(pts.flatMap((p) => [p.x, p.y, p.z])), 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial color="#ffffff" transparent opacity={0.1} />
        </line>
      ))}
    </>
  )
}

function Scene({ dataA, dataB }: { dataA: number[]; dataB: number[] }) {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#3b82f6" />
      <RadarOutline n={dataA.length} />
      <RadarMesh data={dataA} color="#3b82f6" />
      <RadarMesh data={dataB} color="#8b5cf6" />
    </>
  )
}

export default function RadarChart({ dataA, dataB, labels, nameA, nameB }: RadarChartProps) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => { setMounted(true) }, [])

  if (!mounted) {
    return (
      <div className="w-full h-80 glass rounded-2xl flex items-center justify-center">
        <div className="animate-shimmer w-full h-full rounded-2xl" />
      </div>
    )
  }

  return (
    <div className="w-full">
      <div className="h-80 relative">
        <Canvas camera={{ position: [0, 0, 6], fov: 50 }} style={{ background: 'transparent' }} gl={{ alpha: true }}>
          <Scene dataA={dataA} dataB={dataB} />
        </Canvas>
        {/* Labels overlay */}
        <div className="absolute inset-0 pointer-events-none">
          {labels.map((label, i) => {
            const angle = (i / labels.length) * Math.PI * 2 - Math.PI / 2
            const r = 48
            const x = 50 + Math.cos(angle) * r
            const y = 50 + Math.sin(angle) * r
            return (
              <span
                key={label}
                className="absolute text-xs text-slate-400 transform -translate-x-1/2 -translate-y-1/2 whitespace-nowrap"
                style={{ left: `${x}%`, top: `${y}%` }}
              >
                {label}
              </span>
            )
          })}
        </div>
      </div>
      <div className="flex items-center justify-center gap-6 mt-2">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500" />
          <span className="text-sm text-slate-300">{nameA}</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-purple-500" />
          <span className="text-sm text-slate-300">{nameB}</span>
        </div>
      </div>
    </div>
  )
}
