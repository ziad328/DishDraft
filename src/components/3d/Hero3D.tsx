'use client';

import { Canvas } from '@react-three/fiber';
import { Environment, Float, ContactShadows, OrbitControls } from '@react-three/drei';
import { KitchenBot } from './KitchenBot';

export function Hero3D() {
  return (
    <Canvas camera={{ position: [0, 0, 11], fov: 45 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
      
      <Environment preset="city" />
      
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
        <KitchenBot />
      </Float>
      
      <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={10} blur={2} far={4} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </Canvas>
  );
}
