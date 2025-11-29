import { Canvas, useFrame } from "@react-three/fiber";
import { Float, PerspectiveCamera, Stars, MeshDistortMaterial } from "@react-three/drei";
import { useRef, useEffect, useState } from "react";
import * as THREE from "three";

interface AnimatedSceneProps {
  audioTime: number;
  isPlaying: boolean;
}

function DancingShape({ audioTime }: { audioTime: number }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      // Sync rotation with audio time
      meshRef.current.rotation.x = audioTime * 0.5;
      meshRef.current.rotation.y = audioTime * 0.3;
      
      // Pulse with audio
      const scale = 1 + Math.sin(audioTime * 2) * 0.2;
      meshRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1, 2]} />
        <MeshDistortMaterial
          color="#00f3ff"
          emissive="#00f3ff"
          emissiveIntensity={0.5}
          envMapIntensity={1}
          distort={0.3 + Math.sin(audioTime) * 0.2}
          speed={audioTime * 0.5}
        />
      </mesh>
    </Float>
  );
}

function VisualizerBars({ audioTime }: { audioTime: number }) {
  const bars = Array.from({ length: 8 }, (_, i) => i);

  return (
    <>
      {bars.map((i) => (
        <mesh key={i} position={[i - 3.5, 0, 0]}>
          <boxGeometry args={[0.3, Math.abs(Math.sin(audioTime * 2 + i)) + 0.2, 0.3]} />
          <meshStandardMaterial
            color={`hsl(${190 + i * 20}, 100%, 50%)`}
            emissive={`hsl(${190 + i * 20}, 100%, 50%)`}
            emissiveIntensity={0.8}
          />
        </mesh>
      ))}
    </>
  );
}

export default function AnimatedScene({ audioTime, isPlaying }: AnimatedSceneProps) {
  return (
    <Canvas>
      <PerspectiveCamera makeDefault position={[0, 2, 5]} />
      <color attach="background" args={["#0a0a0f"]} />

      <ambientLight intensity={0.3} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#00f3ff" />
      <pointLight position={[-10, -5, -5]} intensity={0.8} color="#bc13fe" />

      <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={0.5} />

      <DancingShape audioTime={audioTime} />
      <VisualizerBars audioTime={audioTime} />
    </Canvas>
  );
}
