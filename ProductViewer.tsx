// src/components/3d/ProductViewer.tsx
// Interactive 3D Product Viewer using React Three Fiber
// Lazy-loaded to ensure it does not impact initial page load performance (Phase 2 Feature)

'use client';

import { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, Environment, ContactShadows } from '@react-three/drei';

// Mock 3D Model Component
function Model({ url }: { url: string }) {
  // In production, replace with actual GLTF/GLB model URL
  // const { scene } = useGLTF(url);
  // return <primitive object={scene} scale={1.5} />;
  
  // Fallback geometric representation for demo purposes if no valid URL is provided
  return (
    <mesh rotation={[0, Math.PI / 4, 0]}>
      <torusKnotGeometry args={[1, 0.3, 128, 32]} />
      <meshStandardMaterial color="#ea580c" metalness={0.6} roughness={0.2} />
    </mesh>
  );
}

interface ProductViewerProps {
  modelUrl?: string;
  productName: string;
}

export default function ProductViewer({ modelUrl, productName }: ProductViewerProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  if (!modelUrl) {
    return (
      <div className="w-full h-96 bg-gray-100 rounded-xl flex items-center justify-center border-2 border-dashed border-gray-300">
        <div className="text-center text-gray-500">
          <svg className="w-12 h-12 mx-auto mb-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
          </svg>
          <p className="font-medium">3D View Not Available</p>
          <p className="text-sm">Standard high-resolution images are shown instead.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-96 bg-gradient-to-b from-gray-50 to-gray-100 rounded-xl overflow-hidden border border-gray-200 relative group">
      {/* Loading State */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-50 z-10">
          <div className="flex flex-col items-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600 mb-2"></div>
            <p className="text-sm text-gray-600">Loading 3D Model...</p>
          </div>
        </div>
      )}

      {/* 3D Canvas */}
      <Canvas 
        camera={{ position: [0, 0, 4], fov: 50 }}
        onCreated={() => setIsLoaded(true)}
        className="cursor-grab active:cursor-grabbing"
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          
          <Model url={modelUrl} />
          
          <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={2} far={4} />
          <Environment preset="studio" />
          <OrbitControls 
            enablePan={false} 
            enableZoom={true} 
            minDistance={2} 
            maxDistance={6}
            autoRotate={isLoaded}
            autoRotateSpeed={1.5}
          />
        </Suspense>
      </Canvas>

      {/* Interactive Hint Overlay */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/60 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
        🖱️ Drag to rotate • Scroll to zoom
      </div>
      
      <div className="absolute top-4 right-4 bg-orange-600 text-white text-xs font-bold px-2 py-1 rounded-md shadow-sm">
        360° View
      </div>
    </div>
  );
}

// Preload the 3D model hook for better performance
useGLTF.preload('/models/sample-product.glb');