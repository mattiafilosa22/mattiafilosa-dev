'use client';

import { Canvas } from '@react-three/fiber';
import { Box, OrbitControls } from '@react-three/drei';
import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import * as THREE from 'three';

const AnimatedBox = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    if (meshRef.current) {
      gsap.to(meshRef.current.rotation, {
        y: Math.PI * 2,
        duration: 2,
        repeat: -1,
        ease: 'none',
      });
    }
  }, []);

  return (
    <Box ref={meshRef} args={[1, 1, 1]}>
      <meshStandardMaterial color="royalblue" />
    </Box>
  );
};

export const ThreeScene = () => {
  return (
    <div className="h-[400px] w-full border border-gray-200 rounded-lg overflow-hidden">
      <Canvas camera={{ position: [0, 0, 3] }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <AnimatedBox />
        <OrbitControls />
      </Canvas>
    </div>
  );
};
