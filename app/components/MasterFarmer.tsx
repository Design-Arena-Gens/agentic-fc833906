'use client'

import { useRef, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function MasterFarmer() {
  const groupRef = useRef<THREE.Group>(null)
  const timeRef = useRef(0)
  const animationPhaseRef = useRef(0)

  useEffect(() => {
    if (groupRef.current) {
      groupRef.current.position.set(0, 0, 0)
    }
  }, [])

  useFrame((state, delta) => {
    if (!groupRef.current) return

    timeRef.current += delta

    if (animationPhaseRef.current === 0 && timeRef.current < 2) {
      const progress = timeRef.current / 2
      groupRef.current.position.y = THREE.MathUtils.lerp(0, 0.2,
        Math.sin(progress * Math.PI))
    }
    else if (animationPhaseRef.current === 0 && timeRef.current >= 2) {
      animationPhaseRef.current = 1
      timeRef.current = 0
    }
    else if (animationPhaseRef.current === 1) {
      const rotationSpeed = 0.3
      groupRef.current.rotation.y += delta * rotationSpeed

      if (groupRef.current.rotation.y >= Math.PI * 0.5) {
        groupRef.current.rotation.y = Math.PI * 0.5
        animationPhaseRef.current = 2
        timeRef.current = 0
      }
    }
    else if (animationPhaseRef.current === 2) {
      const breathingEffect = Math.sin(timeRef.current * 2) * 0.02
      groupRef.current.position.y = breathingEffect
    }
  })

  return (
    <group ref={groupRef} castShadow>
      <group position={[0, 0, 0]}>
        <mesh castShadow position={[0, 2.7, 0]}>
          <sphereGeometry args={[0.35, 32, 32]} />
          <meshStandardMaterial
            color="#C8956F"
            roughness={0.6}
            metalness={0.1}
          />
        </mesh>

        <mesh castShadow position={[0.15, 2.5, 0.2]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial color="#2C1810" />
        </mesh>
        <mesh castShadow position={[-0.15, 2.5, 0.2]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshStandardMaterial color="#2C1810" />
        </mesh>

        <mesh castShadow position={[0, 2.35, 0.25]}>
          <boxGeometry args={[0.12, 0.08, 0.1]} />
          <meshStandardMaterial color="#B8845F" />
        </mesh>

        <mesh castShadow position={[0, 2.85, 0]}>
          <cylinderGeometry args={[0.4, 0.35, 0.3, 32]} />
          <meshStandardMaterial color="#F5F5DC" roughness={0.8} />
        </mesh>

        <group position={[0.1, 2.6, 0.15]}>
          <mesh castShadow position={[0, 0, 0]} rotation={[0, 0, 0.3]}>
            <boxGeometry args={[0.25, 0.05, 0.08]} />
            <meshStandardMaterial color="#E8E8E8" />
          </mesh>
          <mesh castShadow position={[0, -0.1, 0]} rotation={[0, 0, 0.4]}>
            <boxGeometry args={[0.25, 0.05, 0.08]} />
            <meshStandardMaterial color="#E8E8E8" />
          </mesh>
          <mesh castShadow position={[0, -0.2, 0]} rotation={[0, 0, 0.3]}>
            <boxGeometry args={[0.2, 0.05, 0.08]} />
            <meshStandardMaterial color="#E8E8E8" />
          </mesh>
        </group>

        <group position={[-0.1, 2.6, 0.15]}>
          <mesh castShadow position={[0, 0, 0]} rotation={[0, 0, -0.3]}>
            <boxGeometry args={[0.25, 0.05, 0.08]} />
            <meshStandardMaterial color="#E8E8E8" />
          </mesh>
          <mesh castShadow position={[0, -0.1, 0]} rotation={[0, 0, -0.4]}>
            <boxGeometry args={[0.25, 0.05, 0.08]} />
            <meshStandardMaterial color="#E8E8E8" />
          </mesh>
          <mesh castShadow position={[0, -0.2, 0]} rotation={[0, 0, -0.3]}>
            <boxGeometry args={[0.2, 0.05, 0.08]} />
            <meshStandardMaterial color="#E8E8E8" />
          </mesh>
        </group>

        <mesh castShadow position={[0, 1.8, 0]}>
          <cylinderGeometry args={[0.3, 0.35, 0.4, 32]} />
          <meshStandardMaterial color="#C8956F" roughness={0.5} />
        </mesh>

        <mesh castShadow position={[0, 1.2, 0]}>
          <boxGeometry args={[0.7, 0.9, 0.4]} />
          <meshStandardMaterial color="#C8956F" roughness={0.5} />
        </mesh>

        <mesh castShadow position={[0.15, 1.15, 0.15]} rotation={[0.2, 0, 0]}>
          <boxGeometry args={[0.15, 0.15, 0.15]} />
          <meshStandardMaterial color="#9B7653" roughness={0.4} />
        </mesh>
        <mesh castShadow position={[-0.15, 1.15, 0.15]} rotation={[0.2, 0, 0]}>
          <boxGeometry args={[0.15, 0.15, 0.15]} />
          <meshStandardMaterial color="#9B7653" roughness={0.4} />
        </mesh>
        <mesh castShadow position={[0.15, 0.95, 0.15]} rotation={[0.2, 0, 0]}>
          <boxGeometry args={[0.15, 0.15, 0.15]} />
          <meshStandardMaterial color="#9B7653" roughness={0.4} />
        </mesh>
        <mesh castShadow position={[-0.15, 0.95, 0.15]} rotation={[0.2, 0, 0]}>
          <boxGeometry args={[0.15, 0.15, 0.15]} />
          <meshStandardMaterial color="#9B7653" roughness={0.4} />
        </mesh>
        <mesh castShadow position={[0, 1.05, 0.15]} rotation={[0.2, 0, 0]}>
          <boxGeometry args={[0.15, 0.15, 0.15]} />
          <meshStandardMaterial color="#9B7653" roughness={0.4} />
        </mesh>

        <mesh castShadow position={[0.5, 1.8, 0]} rotation={[0, 0, -0.3]}>
          <cylinderGeometry args={[0.12, 0.15, 0.7, 16]} />
          <meshStandardMaterial color="#C8956F" roughness={0.5} />
        </mesh>
        <mesh castShadow position={[0.85, 1.35, 0]} rotation={[0, 0, -0.5]}>
          <cylinderGeometry args={[0.11, 0.12, 0.7, 16]} />
          <meshStandardMaterial color="#C8956F" roughness={0.5} />
        </mesh>

        <mesh castShadow position={[-0.5, 1.8, 0]} rotation={[0, 0, 0.3]}>
          <cylinderGeometry args={[0.12, 0.15, 0.7, 16]} />
          <meshStandardMaterial color="#C8956F" roughness={0.5} />
        </mesh>
        <mesh castShadow position={[-0.85, 1.35, 0.1]} rotation={[0.2, 0, 0.5]}>
          <cylinderGeometry args={[0.11, 0.12, 0.7, 16]} />
          <meshStandardMaterial color="#C8956F" roughness={0.5} />
        </mesh>

        <group position={[-1.1, 0.85, 0.1]} rotation={[0.3, -0.3, 0.5]}>
          <mesh castShadow>
            <coneGeometry args={[0.4, 0.8, 6]} />
            <meshStandardMaterial
              color="#4A90E2"
              transparent
              opacity={0.3}
              side={THREE.DoubleSide}
              roughness={0.2}
            />
          </mesh>

          {[...Array(8)].map((_, i) => {
            const angle = (i / 8) * Math.PI * 2
            const radius = 0.35
            return (
              <mesh
                key={i}
                position={[
                  Math.cos(angle) * radius,
                  -0.4,
                  Math.sin(angle) * radius
                ]}
                castShadow
              >
                <boxGeometry args={[0.02, 0.6, 0.02]} />
                <meshStandardMaterial color="#8B4513" />
              </mesh>
            )
          })}

          <mesh position={[0, 0.5, 0]} castShadow>
            <cylinderGeometry args={[0.06, 0.06, 0.3, 16]} />
            <meshStandardMaterial color="#8B4513" />
          </mesh>
        </group>

        <mesh castShadow position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.22, 0.28, 1.0, 32]} />
          <meshStandardMaterial color="#F5F5DC" roughness={0.8} />
        </mesh>

        <mesh castShadow position={[0.2, 0.3, 0]} rotation={[0, 0, -0.1]}>
          <cylinderGeometry args={[0.15, 0.18, 0.6, 16]} />
          <meshStandardMaterial color="#C8956F" roughness={0.5} />
        </mesh>
        <mesh castShadow position={[0.25, -0.25, 0.05]} rotation={[0.1, 0, -0.15]}>
          <cylinderGeometry args={[0.13, 0.15, 0.6, 16]} />
          <meshStandardMaterial color="#C8956F" roughness={0.5} />
        </mesh>
        <mesh castShadow position={[0.3, -0.7, 0.1]}>
          <boxGeometry args={[0.25, 0.15, 0.3]} />
          <meshStandardMaterial color="#8B7355" />
        </mesh>

        <mesh castShadow position={[-0.2, 0.3, 0]} rotation={[0, 0, 0.1]}>
          <cylinderGeometry args={[0.15, 0.18, 0.6, 16]} />
          <meshStandardMaterial color="#C8956F" roughness={0.5} />
        </mesh>
        <mesh castShadow position={[-0.25, -0.25, 0.05]} rotation={[0.1, 0, 0.15]}>
          <cylinderGeometry args={[0.13, 0.15, 0.6, 16]} />
          <meshStandardMaterial color="#C8956F" roughness={0.5} />
        </mesh>
        <mesh castShadow position={[-0.3, -0.7, 0.1]}>
          <boxGeometry args={[0.25, 0.15, 0.3]} />
          <meshStandardMaterial color="#8B7355" />
        </mesh>
      </group>

      <pointLight
        position={[0, 2, 0.5]}
        intensity={0.8}
        distance={3}
        color="#FFE4B5"
      />
    </group>
  )
}
