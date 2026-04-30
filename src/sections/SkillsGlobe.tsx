'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'

const allSkills = [
  'React.js', 'Next.js', 'Angular', 'Node.js', 'Express.js',
  'MongoDB', 'PostgreSQL', 'AWS', 'Oracle OCI', 'Nginx',
  'CI/CD', 'Linux', 'Git', 'Docker', 'JavaScript',
  'TypeScript', 'Python', 'REST APIs', 'GraphQL', 'Redis',
  'GitHub Actions', 'Bash', 'HTML/CSS', 'Three.js', 'Agora RTC',
]

function SkillLabel({ text, position, index }: { text: string; position: THREE.Vector3; index: number }) {
  const groupRef = useRef<THREE.Group>(null)
  const basePos = useRef(position.clone())

  useFrame((state) => {
    if (!groupRef.current) return
    const t = state.clock.elapsedTime * 0.15 + index * 0.25
    // Orbit around Y axis
    const cos = Math.cos(t)
    const sin = Math.sin(t)
    const x = basePos.current.x * cos - basePos.current.z * sin
    const z = basePos.current.x * sin + basePos.current.z * cos
    const y = basePos.current.y + Math.sin(t * 2 + index) * 0.15

    groupRef.current.position.set(x, y, z)

    // Fade based on Z — labels behind the sphere are dimmer
    const opacity = THREE.MathUtils.mapLinear(z, -3, 3, 0.15, 1)
    const scale = THREE.MathUtils.mapLinear(z, -3, 3, 0.7, 1.15)
    groupRef.current.scale.setScalar(scale)

    // Apply to HTML via userData
    groupRef.current.userData.opacity = Math.max(0.1, opacity)
  })

  return (
    <group ref={groupRef} position={position}>
      <Html
        center
        distanceFactor={6}
        style={{
          pointerEvents: 'none',
          userSelect: 'none',
          whiteSpace: 'nowrap',
        }}
      >
        <span
          className="skill-globe-label"
          style={{
            color: index % 3 === 0 ? '#10b981' : index % 3 === 1 ? '#06b6d4' : '#a78bfa',
            fontSize: '11px',
            fontWeight: 600,
            fontFamily: '"JetBrains Mono", "Fira Code", monospace',
            textShadow: '0 0 12px rgba(16,185,129,0.4)',
            padding: '2px 8px',
            borderRadius: '6px',
            background: 'rgba(10,10,10,0.7)',
            border: '1px solid rgba(16,185,129,0.15)',
            backdropFilter: 'blur(4px)',
          }}
        >
          {text}
        </span>
      </Html>
    </group>
  )
}

function Globe() {
  // Fibonacci sphere distribution
  const positions = useMemo(() => {
    const radius = 2.8
    const pts: THREE.Vector3[] = []
    const n = allSkills.length
    const goldenAngle = Math.PI * (3 - Math.sqrt(5))

    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const theta = goldenAngle * i

      pts.push(new THREE.Vector3(
        Math.cos(theta) * r * radius,
        y * radius,
        Math.sin(theta) * r * radius
      ))
    }
    return pts
  }, [])

  // Wireframe sphere
  const wireRef = useRef<THREE.Mesh>(null)
  useFrame((state) => {
    if (wireRef.current) {
      wireRef.current.rotation.y = state.clock.elapsedTime * 0.05
      wireRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.03) * 0.1
    }
  })

  return (
    <group>
      {/* Faint wireframe sphere */}
      <mesh ref={wireRef}>
        <sphereGeometry args={[2.6, 24, 24]} />
        <meshBasicMaterial
          color="#0f3d2e"
          wireframe
          transparent
          opacity={0.15}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Skill labels */}
      {allSkills.map((skill, i) => (
        <SkillLabel key={skill} text={skill} position={positions[i]} index={i} />
      ))}
    </group>
  )
}

export default function SkillsGlobe() {
  return (
    <div className="w-full h-[400px] md:h-[500px]">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        dpr={Math.min(window.devicePixelRatio, 1.5)}
      >
        <ambientLight intensity={0.3} />
        <Globe />
      </Canvas>
    </div>
  )
}

