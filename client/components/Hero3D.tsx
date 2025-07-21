import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTheme } from "next-themes";
import * as THREE from "three";

// Orbiting Elements
function OrbitingElement({
  radius,
  speed,
  color,
  size = 0.1,
  angle = 0,
}: {
  radius: number;
  speed: number;
  color: string;
  size?: number;
  angle?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.elapsedTime * speed + angle;
      meshRef.current.position.x = Math.cos(time) * radius;
      meshRef.current.position.z = Math.sin(time) * radius;
      meshRef.current.rotation.y += 0.02;
    }
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[size, 8, 8]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.3}
        metalness={0.8}
        roughness={0.2}
      />
    </mesh>
  );
}

// Circular Ring
function CircularRing({
  radius,
  color,
  rotationSpeed = 0.01,
}: {
  radius: number;
  color: string;
  rotationSpeed?: number;
}) {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (ringRef.current) {
      ringRef.current.rotation.z += rotationSpeed;
    }
  });

  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[radius, 0.02, 8, 32]} />
      <meshStandardMaterial
        color={color}
        transparent
        opacity={0.4}
        emissive={color}
        emissiveIntensity={0.1}
      />
    </mesh>
  );
}

// Floating Particles in Circular Pattern
function CircularParticles() {
  const pointsRef = useRef<THREE.Points>(null);

  const { positions, colors } = useMemo(() => {
    const particleCount = 200;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const colorPalette = [
      [0.23, 0.51, 0.96], // Blue
      [0.37, 0.15, 0.62], // Purple
      [0.13, 0.77, 0.37], // Green
    ];

    for (let i = 0; i < particleCount; i++) {
      // Create circular distribution
      const angle = (i / particleCount) * Math.PI * 2;
      const radius = 3 + Math.random() * 4;
      const height = (Math.random() - 0.5) * 6;

      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = height;
      positions[i * 3 + 2] = Math.sin(angle) * radius;

      // Random color from palette
      const colorIndex = Math.floor(Math.random() * colorPalette.length);
      colors[i * 3] = colorPalette[colorIndex][0];
      colors[i * 3 + 1] = colorPalette[colorIndex][1];
      colors[i * 3 + 2] = colorPalette[colorIndex][2];
    }

    return { positions, colors };
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += 0.002;

      const positionAttribute = pointsRef.current.geometry.attributes.position;
      const positionArray = positionAttribute.array as Float32Array;

      for (let i = 0; i < 200; i++) {
        positionArray[i * 3 + 1] +=
          Math.sin(state.clock.elapsedTime + i * 0.02) * 0.005;
      }

      positionAttribute.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={200}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={200}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.03} vertexColors sizeAttenuation />
    </points>
  );
}

// Main Orbital System
function OrbitalSystem() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.1) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Rings */}
      <CircularRing radius={2} color="#3B82F6" rotationSpeed={0.01} />
      <CircularRing radius={3.5} color="#5F259F" rotationSpeed={-0.008} />
      <CircularRing radius={5} color="#22C55E" rotationSpeed={0.005} />

      {/* Orbiting Elements */}
      <OrbitingElement
        radius={2}
        speed={0.5}
        color="#3B82F6"
        size={0.08}
        angle={0}
      />
      <OrbitingElement
        radius={2}
        speed={0.5}
        color="#3B82F6"
        size={0.08}
        angle={Math.PI}
      />

      <OrbitingElement
        radius={3.5}
        speed={0.3}
        color="#5F259F"
        size={0.1}
        angle={0}
      />
      <OrbitingElement
        radius={3.5}
        speed={0.3}
        color="#5F259F"
        size={0.1}
        angle={(Math.PI * 2) / 3}
      />
      <OrbitingElement
        radius={3.5}
        speed={0.3}
        color="#5F259F"
        size={0.1}
        angle={(Math.PI * 4) / 3}
      />

      <OrbitingElement
        radius={5}
        speed={0.2}
        color="#22C55E"
        size={0.06}
        angle={0}
      />
      <OrbitingElement
        radius={5}
        speed={0.2}
        color="#22C55E"
        size={0.06}
        angle={Math.PI / 2}
      />
      <OrbitingElement
        radius={5}
        speed={0.2}
        color="#22C55E"
        size={0.06}
        angle={Math.PI}
      />
      <OrbitingElement
        radius={5}
        speed={0.2}
        color="#22C55E"
        size={0.06}
        angle={(Math.PI * 3) / 2}
      />
    </group>
  );
}

export function Hero3D() {
  const { theme } = useTheme();

  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-20">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        {/* Soft ambient lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[5, 5, 5]}
          intensity={0.6}
          color={theme === "dark" ? "#5F259F" : "#3B82F6"}
        />
        <pointLight position={[0, 0, 0]} intensity={0.3} color="#22C55E" />

        {/* Simple orbital system */}
        <OrbitalSystem />
        <CircularParticles />

        {/* Subtle fog for depth */}
        <fog
          attach="fog"
          args={[theme === "dark" ? "#0F0E17" : "#F3F4F6", 10, 25]}
        />
      </Canvas>
    </div>
  );
}
