'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Sky, Environment } from '@react-three/drei'
import MasterFarmer from './MasterFarmer'

export default function FishingScene() {
  return (
    <div id="scene-container">
      <Canvas
        camera={{ position: [5, 2, 8], fov: 50 }}
        shadows
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={['#87CEEB']} />

        <Sky
          distance={450000}
          sunPosition={[100, 50, 100]}
          inclination={0.6}
          azimuth={0.25}
          turbidity={8}
          rayleigh={0.5}
        />

        <ambientLight intensity={0.6} />
        <directionalLight
          position={[10, 20, 10]}
          intensity={1.5}
          castShadow
          shadow-mapSize={[2048, 2048]}
        />
        <directionalLight
          position={[-10, 10, -10]}
          intensity={0.3}
        />

        <hemisphereLight
          color="#87CEEB"
          groundColor="#5D8AA8"
          intensity={0.5}
        />

        <MasterFarmer />

        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[50, 50]} />
          <meshStandardMaterial color="#6B8E23" />
        </mesh>

        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          maxPolarAngle={Math.PI / 2}
          minDistance={3}
          maxDistance={20}
        />

        <Environment preset="sunset" />
      </Canvas>
    </div>
  )
}
