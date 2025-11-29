import { Canvas, useFrame } from "@react-three/fiber";
import { Float, PerspectiveCamera, ContactShadows, Environment, MeshDistortMaterial, Stars } from "@react-three/drei";
import { useRef, useState } from "react";
import * as THREE from "three";

function AnimatedShape(props: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHover] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.2;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
      <mesh
        {...props}
        ref={meshRef}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
        scale={hovered ? 1.2 : 1}
      >
        <icosahedronGeometry args={[1, 1]} />
        <MeshDistortMaterial
          color={hovered ? "#bc13fe" : "#00f3ff"}
          envMapIntensity={1}
          clearcoat={1}
          clearcoatRoughness={0}
          metalness={0.5}
          distort={0.4}
          speed={2}
        />
      </mesh>
    </Float>
  );
}

function BackgroundParticles() {
  return (
    <Stars 
      radius={100} 
      depth={50} 
      count={5000} 
      factor={4} 
      saturation={0} 
      fade 
      speed={1} 
    />
  );
}

export default function Experience() {
  return (
    <div className="absolute inset-0 -z-10 w-full h-full bg-background">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <color attach="background" args={["#0a0a0f"]} />
        
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} color="#00f3ff" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#bc13fe" />
        
        <BackgroundParticles />
        
        <group position={[2, 0, 0]}>
          <AnimatedShape />
        </group>

        <group position={[-2, -1, -2]} scale={0.5}>
          <AnimatedShape color="#bc13fe" />
        </group>
        
        <Environment preset="city" />
        
        <ContactShadows
          position={[0, -3, 0]}
          opacity={0.5}
          scale={10}
          blur={2.5}
          far={4}
          color="#00f3ff"
        />
      </Canvas>
    </div>
  );
}
