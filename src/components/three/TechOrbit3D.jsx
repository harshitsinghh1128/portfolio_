import { useRef, useMemo, useState, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html, Float } from '@react-three/drei'
import * as THREE from 'three'

const TECHNOLOGIES = [
  { name: 'Java',     color: '#f89820', emoji: '☕', orbit: 2.8, speed: 0.4,  yOffset: 0.2,  desc: 'Primary language — OOP & algorithms' },
  { name: 'Flutter',  color: '#54c5f8', emoji: '📱', orbit: 3.5, speed: 0.3,  yOffset: -0.3, desc: 'Cross-platform mobile development' },
  { name: 'HTML',     color: '#e34f26', emoji: '🌐', orbit: 2.2, speed: 0.5,  yOffset: 0.5,  desc: 'Web structure & markup' },
  { name: 'CSS',      color: '#1572b6', emoji: '🎨', orbit: 2.2, speed: -0.4, yOffset: -0.2, desc: 'Styling & visual design' },
  { name: 'Git',      color: '#f05032', emoji: '🔧', orbit: 4.0, speed: 0.2,  yOffset: 0.1,  desc: 'Version control & collaboration' },
  { name: 'DSA',      color: '#10b981', emoji: '🧠', orbit: 3.2, speed: -0.25,yOffset: 0.4,  desc: 'Data Structures & Algorithms' },
  { name: 'APIs',     color: '#8b5cf6', emoji: '⚡', orbit: 4.5, speed: 0.35, yOffset: -0.4, desc: 'REST APIs & integrations' },
  { name: 'JS',       color: '#f7df1e', emoji: '✨', orbit: 3.8, speed: -0.3, yOffset: 0.3,  desc: 'JavaScript fundamentals' },
  { name: 'Swift',    color: '#fa7343', emoji: '🍎', orbit: 2.6, speed: 0.45, yOffset: -0.1, desc: 'iOS development basics' },
]

function CenterCore() {
  const meshRef = useRef()
  const glowRef = useRef()

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.5
      meshRef.current.rotation.z += delta * 0.2
    }
    if (glowRef.current) {
      const pulse = Math.sin(state.clock.elapsedTime * 2) * 0.1 + 0.9
      glowRef.current.scale.setScalar(pulse)
    }
  })

  return (
    <group>
      {/* Core */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[0.5, 2]} />
        <meshStandardMaterial
          color="#6366f1"
          emissive="#4338ca"
          emissiveIntensity={1.5}
          metalness={0.9}
          roughness={0.1}
        />
      </mesh>
      {/* Glow */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshBasicMaterial color="#6366f1" transparent opacity={0.06} side={THREE.BackSide} />
      </mesh>
      {/* Rings */}
      {[2.2, 3.2, 4.0].map((r, i) => (
        <mesh key={i} rotation={[Math.PI / 2 + (i * 0.3), 0, i * 0.5]}>
          <torusGeometry args={[r, 0.008, 8, 80]} />
          <meshBasicMaterial color="#6366f1" transparent opacity={0.08} />
        </mesh>
      ))}
    </group>
  )
}

function TechNode({ tech, index, totalNodes }) {
  const ref = useRef()
  const [hovered, setHovered] = useState(false)
  const angle = useRef((index / totalNodes) * Math.PI * 2)

  useFrame((state, delta) => {
    angle.current += delta * tech.speed * 0.3

    if (ref.current) {
      ref.current.position.x = Math.cos(angle.current) * tech.orbit
      ref.current.position.z = Math.sin(angle.current) * tech.orbit
      ref.current.position.y = tech.yOffset + Math.sin(state.clock.elapsedTime * 0.5 + index) * 0.15
    }
  })

  return (
    <group ref={ref}>
      {/* Tech orb */}
      <mesh
        onPointerEnter={() => setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        scale={hovered ? 1.3 : 1}
      >
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshStandardMaterial
          color={tech.color}
          emissive={tech.color}
          emissiveIntensity={hovered ? 1.2 : 0.4}
          metalness={0.7}
          roughness={0.2}
        />
      </mesh>

      {/* Label */}
      <Html
        center
        distanceFactor={8}
        style={{ pointerEvents: 'none' }}
      >
        <div
          style={{
            background: hovered ? 'rgba(10,10,20,0.95)' : 'rgba(10,10,20,0.7)',
            border: `1px solid ${hovered ? tech.color : 'rgba(99,102,241,0.2)'}`,
            borderRadius: '8px',
            padding: hovered ? '8px 12px' : '4px 8px',
            fontSize: hovered ? '11px' : '10px',
            color: hovered ? '#fff' : 'rgba(255,255,255,0.8)',
            whiteSpace: 'nowrap',
            transition: 'all 0.2s ease',
            boxShadow: hovered ? `0 4px 16px ${tech.color}40` : 'none',
            transform: 'translateY(-28px)',
          }}
        >
          <div style={{ fontWeight: 600, color: hovered ? tech.color : '#fff' }}>
            {tech.emoji} {tech.name}
          </div>
          {hovered && (
            <div style={{ color: 'rgba(255,255,255,0.6)', marginTop: '2px', fontSize: '9px' }}>
              {tech.desc}
            </div>
          )}
        </div>
      </Html>
    </group>
  )
}

function OrbitScene() {
  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[0, 5, 0]} intensity={1} color="#6366f1" />
      <pointLight position={[0, -5, 0]} intensity={0.5} color="#06b6d4" />

      <CenterCore />

      {TECHNOLOGIES.map((tech, i) => (
        <TechNode
          key={tech.name}
          tech={tech}
          index={i}
          totalNodes={TECHNOLOGIES.length}
        />
      ))}
    </>
  )
}

export default function TechOrbit3D() {
  return (
    <div className="w-full h-[520px]">
      <Canvas
        camera={{ position: [0, 4, 10], fov: 55 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <OrbitScene />
        </Suspense>
      </Canvas>
    </div>
  )
}
