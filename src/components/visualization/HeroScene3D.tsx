import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import { isMobileDevice, isWebGLAvailable } from '../../utils/webgl';
import { useAppStore } from '../../store/useAppStore';
import { Arrow3D } from './primitives3d';

const StudioShowcase: React.FC<{ isDark: boolean }> = ({ isDark }) => {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useAppStore((s) => s.reducedMotion);

  useFrame(({ clock }) => {
    if (!groupRef.current || reducedMotion) return;
    groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.2) * 0.16;
  });

  const nodeColor = isDark ? '#2b3240' : '#ffffff';

  return (
    <group ref={groupRef}>
      {/* Clean 3D Linked List Sculpture on Right */}
      <Float speed={1.2} rotationIntensity={0.08} floatIntensity={0.25}>
        <group position={[2.6, 0.2, -0.5]} rotation={[0.12, -0.32, 0]}>
          {[0, 1, 2].map((i) => (
            <group key={i} position={[(i - 1) * 2.1, 0, 0]}>
              <RoundedBox args={[1.4, 0.78, 0.72]} radius={0.12} smoothness={5} castShadow>
                <meshStandardMaterial
                  color={i === 1 ? '#2563eb' : nodeColor}
                  roughness={0.35}
                  metalness={0.08}
                />
              </RoundedBox>
              {i < 2 && <Arrow3D from={[0.74, 0, 0]} to={[1.36, 0, 0]} color="#2563eb" />}
            </group>
          ))}
        </group>
      </Float>

      {/* Clean 3D Tree Sculpture on Lower Right */}
      <Float speed={1} rotationIntensity={0.06} floatIntensity={0.2}>
        <group position={[-3.4, -0.9, -1.2]}>
          <Arrow3D from={[0, 1.1, 0]} to={[-0.9, 0, 0]} color="#94a3b8" radius={0.03} showHead={false} />
          <Arrow3D from={[0, 1.1, 0]} to={[0.9, 0, 0]} color="#94a3b8" radius={0.03} showHead={false} />
          <Sphere args={[0.3, 22, 22]} position={[0, 1.1, 0]}>
            <meshStandardMaterial color="#059669" roughness={0.32} />
          </Sphere>
          <Sphere args={[0.28, 22, 22]} position={[-0.9, 0, 0]}>
            <meshStandardMaterial color={nodeColor} roughness={0.35} />
          </Sphere>
          <Sphere args={[0.28, 22, 22]} position={[0.9, 0, 0]}>
            <meshStandardMaterial color="#2563eb" roughness={0.32} />
          </Sphere>
        </group>
      </Float>
    </group>
  );
};

export const HeroScene3D: React.FC = () => {
  const { lowPowerMode, theme } = useAppStore();
  if (lowPowerMode || !isWebGLAvailable()) return null;
  const isDark = theme === 'dark';

  return (
    <div className="pointer-events-none absolute inset-0 opacity-85">
      <Canvas dpr={isMobileDevice() ? 1 : [1, 1.5]} camera={{ position: [0, 0.8, 8.5], fov: 42 }}>
        <hemisphereLight args={[isDark ? '#cbd5e1' : '#ffffff', '#94a3b8', 0.85]} />
        <directionalLight position={[6, 10, 8]} intensity={1.0} color="#ffffff" />
        <StudioShowcase isDark={isDark} />
      </Canvas>
    </div>
  );
};
