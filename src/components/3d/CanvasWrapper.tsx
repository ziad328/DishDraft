'use client';

import { Canvas } from '@react-three/fiber';
import { Environment, Float, ContactShadows, OrbitControls, Html } from '@react-three/drei';
import { Suspense } from 'react';
import { KitchenBot } from './KitchenBot';

export function CanvasWrapper() {
  return (
    <Canvas camera={{ position: [0, 0, 11], fov: 45 }}>
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
      
      <Suspense fallback={
        <Html center>
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="w-12 h-12 border-4 border-dish-green border-t-transparent rounded-full animate-spin"></div>
            <span className="text-foreground/70 font-medium">Summoning Chef...</span>
          </div>
        </Html>
      }>
        <Environment preset="sunset" />
        
        {/* Floating wrapper adds some automatic gentle bobbing on top of our manual animation */}
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
          <KitchenBot />
        </Float>
        
        {/* Soft shadow underneath the model */}
        <ContactShadows position={[0, -2.5, 0]} opacity={0.4} scale={10} blur={2} far={4} />
        
        {/* Controls - disable zoom and pan to prevent trapping mobile users */}
        <OrbitControls enableZoom={false} enablePan={false} />
      </Suspense>
      
    </Canvas>
  );
}
