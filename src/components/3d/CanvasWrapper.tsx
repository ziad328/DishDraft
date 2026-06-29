'use client';

import { Canvas } from '@react-three/fiber';
import { Environment, Float, ContactShadows } from '@react-three/drei';
import { Suspense } from 'react';
import { KitchenBot } from './KitchenBot';

export function CanvasWrapper() {
  return (
    <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
      
      <Suspense fallback={null}>
        <Environment preset="sunset" />
        
        {/* Floating wrapper adds some automatic gentle bobbing on top of our manual animation */}
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
          <KitchenBot />
        </Float>
        
        {/* Soft shadow underneath the model */}
        <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={10} blur={2} far={4} />
      </Suspense>
      
    </Canvas>
  );
}
