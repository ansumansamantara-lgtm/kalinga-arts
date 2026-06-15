// src/components/3d/InteractiveMascot.tsx
// Interactive 3D Mascot with Emotional State Machine
// Reacts to user behavior: Viewing, Ordering (Happy), or Abandoning (Sad)

'use client';

import { useState, useRef, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, useAnimations, OrbitControls, Environment } from '@react-three/drei';
import * as THREE from 'three';

// Define the emotional states of the mascot
type MascotMood = 'idle' | 'viewing' | 'happy' | 'sad';

interface MascotProps {
  productCategory: string; // e.g., 'handicrafts', 'millets'
  hasItemInCart: boolean;
  onOrderSuccess: boolean;
}

// Placeholder component until you add your real 3D artist's .glb files
function MascotModel({ mood, productCategory }: { mood: MascotMood; productCategory: string }) {
  // IN PRODUCTION: Replace this with your actual rigged character:
  // const { scene, animations } = useGLTF(`/models/mascots/${productCategory}-mascot.glb`);
  // const { actions } = useAnimations(animations, scene);
  
  const meshRef = useRef<THREE.Mesh>(null);
  
  // Determine color and behavior based on mood
  const getColor = () => {
    switch (mood) {
      case 'happy': return '#10b981'; // Emerald Green (Happy/Success)
      case 'sad': return '#6b7280';   // Gray (Sad/Crying)
      case 'viewing': return '#f59e0b'; // Amber (Attentive/Excited)
      default: return '#34d399';      // Light Emerald (Idle)
    }
  };

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // ANIMATION LOGIC (Simulated here, in production this triggers GLTF animation clips)
    if (mood === 'happy') {
      // Happy bounce animation
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 10) * 0.2 + 0.5;
      meshRef.current.rotation.y += delta * 2; // Spin happily
    } else if (mood === 'sad') {
      // Sad: Turn backward and look down
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, Math.PI, delta * 2);
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, -0.5, delta * 2);
    } else if (mood === 'viewing') {
      // Viewing: Look at the "camera" (user) attentively
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, 0, delta * 3);
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, 0, delta * 3);
    } else {
      // Idle: Gentle floating
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.1;
      meshRef.current.rotation.y += delta * 0.5;
    }
  });

  return (
    <mesh ref={meshRef} castShadow receiveShadow>
      {/* Replace this box with your actual GLTF scene: <primitive object={scene} /> */}
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial 
        color={getColor()} 
        metalness={0.3} 
        roughness={0.4}
        emissive={mood === 'happy' ? '#10b981' : '#000000'}
        emissiveIntensity={mood === 'happy' ? 0.5 : 0}
      />
    </mesh>
  );
}

export default function InteractiveMascot({ productCategory, hasItemInCart, onOrderSuccess }: MascotProps) {
  const [mood, setMood] = useState<MascotMood>('idle');

  // State Machine: React to user actions
  useEffect(() => {
    if (onOrderSuccess) {
      setMood('happy');
      // Play happy animation clip here: actions['JumpForJoy'].play();
    } else if (hasItemInCart) {
      setMood('viewing');
      // Play attentive animation clip here: actions['LookAttentive'].play();
    } else {
      // If user lingers on page for > 10 seconds without adding to cart, get sad
      const timer = setTimeout(() => {
        if (!hasItemInCart && !onOrderSuccess) {
          setMood('sad');
          // Play sad animation clip here: actions['CryAndTurnAway'].play();
        }
      }, 10000); // 10 seconds

      return () => clearTimeout(timer);
    }
  }, [hasItemInCart, onOrderSuccess]);

  // Reset to idle if user interacts again
  useEffect(() => {
    if (mood === 'sad' && hasItemInCart) {
      setMood('viewing'); // Cheer up if they finally add to cart!
    }
  }, [hasItemInCart, mood]);

  return (
    <div className="w-full h-[400px] bg-gradient-to-b from-gray-900 to-black rounded-2xl overflow-hidden relative border border-white/10">
      {/* Mood Indicator Badge */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
        <div className={`w-2 h-2 rounded-full ${
          mood === 'happy' ? 'bg-emerald-500 animate-pulse' : 
          mood === 'sad' ? 'bg-gray-500' : 'bg-amber-500'
        }`} />
        <span className="text-xs font-bold text-white uppercase tracking-wider">
          {mood === 'happy' ? 'Yay! Order Confirmed!' : 
           mood === 'sad' ? 'Please don\'t leave...' : 
           mood === 'viewing' ? 'Great choice!' : 'Your Artisan Guide'}
        </span>
      </div>

      <Canvas camera={{ position: [0, 0, 4], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <spotLight position={[5, 10, 5]} angle={0.3} penumbra={1} intensity={1} castShadow />
        <pointLight position={[-5, 2, 3]} intensity={0.5} color="#f59e0b" />
        
        <MascotModel mood={mood} productCategory={productCategory} />
        
        <Environment preset="city" />
        <OrbitControls enableZoom={false} enablePan={false} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.5} />
      </Canvas>

      {/* Interactive Hint */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center">
        <p className="text-xs text-neutral-400 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
          {mood === 'sad' ? '🥺 Add to cart to cheer me up!' : '👆 Drag to rotate character'}
        </p>
      </div>
    </div>
  );
}

// Preload mascot models for instant loading
// useGLTF.preload('/models/mascots/handicrafts-mascot.glb');