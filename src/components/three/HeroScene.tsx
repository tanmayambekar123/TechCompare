'use client'

import { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei'
import * as THREE from 'three'

function Particles({ count = 2000 }: { count?: number }) {
  const mesh = useRef<THREE.Points>(null)

  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      positions[i3] = (Math.random() - 0.5) * 30
      positions[i3 + 1] = (Math.random() - 0.5) * 20
      positions[i3 + 2] = (Math.random() - 0.5) * 15
      const colorChoice = Math.random()
      if (colorChoice < 0.5) {
        colors[i3] = 0.23; colors[i3 + 1] = 0.51; colors[i3 + 2] = 0.96
      } else if (colorChoice < 0.8) {
        colors[i3] = 0.54; colors[i3 + 1] = 0.36; colors[i3 + 2] = 0.96
      } else {
        colors[i3] = 0.02; colors[i3 + 1] = 0.71; colors[i3 + 2] = 0.83
      }
    }
    return { positions, colors }
  }, [count])

  useFrame((state) => {
    if (!mesh.current) return
    mesh.current.rotation.y = state.clock.elapsedTime * 0.02
    mesh.current.rotation.x = state.clock.elapsedTime * 0.01
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
        <bufferAttribute
          attach="attributes-color"
          args={[colors, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
      />
    </points>
  )
}

function PhoneMesh({ position }: { position: [number, number, number] }) {
  const mesh = useRef<THREE.Mesh>(null)

  useFrame((state) => {
    if (!mesh.current) return
    mesh.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3
    mesh.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8) * 0.2
  })

  return (
    <mesh ref={mesh} position={position} castShadow>
      {/* Phone body */}
      <boxGeometry args={[0.7, 1.4, 0.08]} />
      <meshStandardMaterial
        color="#1e293b"
        metalness={0.9}
        roughness={0.1}
        envMapIntensity={1}
      />
    </mesh>
  )
}

function PhoneScreen({ position }: { position: [number, number, number] }) {
  const mesh = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (!mesh.current) return
    mesh.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3
    mesh.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8) * 0.2
  })
  return (
    <mesh ref={mesh} position={[position[0], position[1], position[2] + 0.045]}>
      <planeGeometry args={[0.58, 1.2]} />
      <meshStandardMaterial
        color="#0a0f1e"
        emissive="#3b82f6"
        emissiveIntensity={0.3}
        roughness={0.1}
      />
    </mesh>
  )
}

function LaptopMesh({ position }: { position: [number, number, number] }) {
  const group = useRef<THREE.Group>(null)

  useFrame((state) => {
    if (!group.current) return
    group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4 + 1) * 0.3
    group.current.position.y = position[1] + Math.cos(state.clock.elapsedTime * 0.6) * 0.2
  })

  return (
    <group ref={group} position={position}>
      {/* Base */}
      <mesh position={[0, -0.05, 0]}>
        <boxGeometry args={[1.5, 0.07, 1.0]} />
        <meshStandardMaterial color="#334155" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Screen */}
      <mesh position={[0, 0.55, -0.45]} rotation={[-0.3, 0, 0]}>
        <boxGeometry args={[1.5, 1.0, 0.05]} />
        <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Screen display */}
      <mesh position={[0, 0.55, -0.42]} rotation={[-0.3, 0, 0]}>
        <planeGeometry args={[1.35, 0.88]} />
        <meshStandardMaterial
          color="#0a0f1e"
          emissive="#8b5cf6"
          emissiveIntensity={0.4}
        />
      </mesh>
    </group>
  )
}

function GlowOrb({ position, color }: { position: [number, number, number]; color: string }) {
  const mesh = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (!mesh.current) return
    const scale = 1 + Math.sin(state.clock.elapsedTime * 1.5) * 0.1
    mesh.current.scale.setScalar(scale)
  })
  return (
    <Float speed={2} rotationIntensity={0} floatIntensity={1}>
      <Sphere ref={mesh} args={[0.4, 32, 32]} position={position}>
        <MeshDistortMaterial
          color={color}
          distort={0.4}
          speed={2}
          transparent
          opacity={0.15}
        />
      </Sphere>
    </Float>
  )
}

function CameraController() {
  const { camera } = useThree()
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.current.y = -(e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  useFrame(() => {
    camera.position.x += (mouse.current.x * 1.5 - camera.position.x) * 0.02
    camera.position.y += (mouse.current.y * 0.8 - camera.position.y) * 0.02
    camera.lookAt(0, 0, 0)
  })

  return null
}

function Scene() {
  return (
    <>
      <CameraController />
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={2} color="#3b82f6" />
      <pointLight position={[-5, -5, 3]} intensity={1.5} color="#8b5cf6" />
      <pointLight position={[0, 3, -5]} intensity={1} color="#06b6d4" />

      <Particles count={2000} />

      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
        <PhoneMesh position={[-2.5, 0, 0]} />
        <PhoneScreen position={[-2.5, 0, 0]} />
      </Float>

      <LaptopMesh position={[2.0, -0.2, 0]} />

      <GlowOrb position={[-4, 2, -3]} color="#3b82f6" />
      <GlowOrb position={[4, -2, -4]} color="#8b5cf6" />
      <GlowOrb position={[0, 3, -5]} color="#06b6d4" />
    </>
  )
}

export default function HeroScene() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        style={{ background: 'transparent' }}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
    </div>
  )
}
