import { useRef, useMemo, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Points, PointMaterial, Float } from '@react-three/drei'
import * as THREE from 'three'

// Particle field
function ParticleField({ count = 2000 }) {
  const ref = useRef()

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3]     = (Math.random() - 0.5) * 30
      pos[i * 3 + 1] = (Math.random() - 0.5) * 30
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20
    }
    return pos
  }, [count])

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta * 0.02
      ref.current.rotation.y -= delta * 0.01
    }
  })

  return (
    <Points ref={ref} positions={positions} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#6366f1"
        size={0.03}
        sizeAttenuation
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  )
}

// Abstract rotating geometry (hero centerpiece)
function AbstractGeometry({ mouseX = 0, mouseY = 0 }) {
  const meshRef = useRef()
  const wireRef = useRef()

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.15
      meshRef.current.rotation.y += delta * 0.2
      meshRef.current.rotation.z += delta * 0.05
      meshRef.current.rotation.x += mouseY * 0.002
      meshRef.current.rotation.y += mouseX * 0.002
    }
    if (wireRef.current) {
      wireRef.current.rotation.x -= delta * 0.1
      wireRef.current.rotation.y -= delta * 0.15
    }
  })

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <group position={[3, 0.5, -2]}>
        {/* Inner solid icosahedron */}
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[1.0, 1]} />
          <meshStandardMaterial
            color="#6366f1"
            emissive="#4338ca"
            emissiveIntensity={0.3}
            metalness={0.8}
            roughness={0.2}
            transparent
            opacity={0.7}
          />
        </mesh>

        {/* Outer wireframe */}
        <mesh ref={wireRef} scale={1.3}>
          <icosahedronGeometry args={[1.0, 1]} />
          <meshBasicMaterial
            color="#a855f7"
            wireframe
            transparent
            opacity={0.15}
          />
        </mesh>

        {/* Glow sphere */}
        <mesh scale={1.8}>
          <sphereGeometry args={[1, 16, 16]} />
          <meshBasicMaterial
            color="#6366f1"
            transparent
            opacity={0.03}
            side={THREE.BackSide}
          />
        </mesh>
      </group>
    </Float>
  )
}

// Floating subtle geometry shapes
function FloatingShapes() {
  const shapes = useMemo(() => [
    { pos: [-5, 2, -5], type: 'torus', color: '#06b6d4', speed: 0.3 },
    { pos: [6, -2, -6], type: 'octahedron', color: '#a855f7', speed: 0.2 },
    { pos: [-3, -3, -4], type: 'tetra', color: '#6366f1', speed: 0.4 },
    { pos: [5, 3, -3], type: 'sphere', color: '#14b8a6', speed: 0.25 },
  ], [])

  return (
    <group>
      {shapes.map((s, i) => (
        <FloatingShape key={i} {...s} />
      ))}
    </group>
  )
}

function FloatingShape({ pos, type, color, speed }) {
  const ref = useRef()

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * speed
      ref.current.rotation.y += delta * speed * 1.3
      ref.current.position.y = pos[1] + Math.sin(state.clock.elapsedTime * 0.5 + pos[0]) * 0.3
    }
  })

  const geometry = useMemo(() => {
    if (type === 'torus') return <torusGeometry args={[0.3, 0.1, 8, 20]} />
    if (type === 'octahedron') return <octahedronGeometry args={[0.3]} />
    if (type === 'tetra') return <tetrahedronGeometry args={[0.4]} />
    return <sphereGeometry args={[0.25, 8, 8]} />
  }, [type])

  return (
    <mesh ref={ref} position={pos}>
      {geometry}
      <meshBasicMaterial color={color} wireframe transparent opacity={0.3} />
    </mesh>
  )
}

// Grid plane
function GridPlane() {
  return (
    <gridHelper
      args={[60, 60, '#1e1b4b', '#0f0a2e']}
      position={[0, -6, 0]}
      rotation={[0, 0, 0]}
    />
  )
}

// Main scene
function Scene({ mouseX, mouseY }) {
  return (
    <>
      <ambientLight intensity={0.1} />
      <pointLight position={[5, 5, 5]} intensity={0.5} color="#6366f1" />
      <pointLight position={[-5, -5, 5]} intensity={0.3} color="#06b6d4" />
      <ParticleField count={1500} />
      <AbstractGeometry mouseX={mouseX} mouseY={mouseY} />
      <FloatingShapes />
      <GridPlane />
    </>
  )
}

export default function BackgroundScene({ mouseX = 0, mouseY = 0 }) {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <Scene mouseX={mouseX} mouseY={mouseY} />
        </Suspense>
      </Canvas>
    </div>
  )
}
