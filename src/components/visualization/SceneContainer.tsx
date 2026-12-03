import React, { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { useAppStore } from '../../store/useAppStore';
import { isMobileDevice } from '../../utils/webgl';

interface SceneContainerProps {
  children: React.ReactNode;
  cameraPosition?: [number, number, number];
  focusTarget?: [number, number, number] | null;
  resetTrigger?: number;
}

const CameraFocusRig: React.FC<{
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
  focusTarget?: [number, number, number] | null;
  reducedMotion: boolean;
}> = ({ controlsRef, focusTarget, reducedMotion }) => {
  const desired = useRef(new THREE.Vector3(0, 0, 0));
  const userDragging = useRef(false);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) return;
    const onStart = () => {
      userDragging.current = true;
    };
    const onEnd = () => {
      userDragging.current = false;
    };
    controls.addEventListener('start', onStart);
    controls.addEventListener('end', onEnd);
    return () => {
      controls.removeEventListener('start', onStart);
      controls.removeEventListener('end', onEnd);
    };
  }, [controlsRef]);

  useFrame((_, delta) => {
    const controls = controlsRef.current;
    if (!controls || userDragging.current) return;
    if (focusTarget) {
      desired.current.set(focusTarget[0] * 0.45, focusTarget[1] * 0.35, focusTarget[2] * 0.35);
    } else {
      desired.current.set(0, 0, 0);
    }
    if (reducedMotion) {
      controls.target.copy(desired.current);
    } else {
      controls.target.lerp(desired.current, 1 - Math.exp(-4.5 * delta));
    }
    controls.update();
  });

  return null;
};

export const SceneContainer: React.FC<SceneContainerProps> = ({
  children,
  cameraPosition = [0, 2.8, 10.6],
  focusTarget = null,
  resetTrigger = 0,
}) => {
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const { theme, renderQuality, reducedMotion } = useAppStore();
  const isDark = theme === 'dark';
  const mobile = isMobileDevice();

  const dpr: [number, number] | number =
    renderQuality === 'low' || mobile ? [1, 1.25] : renderQuality === 'high' ? [1, 2] : [1, 1.5];

  const bgHex = isDark ? '#14171f' : '#eef2f6';
  const floorHex = isDark ? '#191d27' : '#e6ebf2';

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.reset();
    }
  }, [resetTrigger]);

  return (
    <Canvas
      shadows={renderQuality === 'high'}
      dpr={dpr}
      camera={{ position: cameraPosition, fov: 40, near: 0.1, far: 120 }}
      gl={{ antialias: renderQuality !== 'low', powerPreference: 'high-performance' }}
      className="h-full w-full touch-none"
    >
      <color attach="background" args={[bgHex]} />
      <fog attach="fog" args={[bgHex, 20, 48]} />

      {/* Studio Three-Point Illumination */}
      <hemisphereLight
        args={[isDark ? '#cbd5e1' : '#ffffff', isDark ? '#1e293b' : '#cbd5e1', isDark ? 0.65 : 0.85]}
      />
      <directionalLight
        position={[7, 13, 9]}
        intensity={isDark ? 1.15 : 1.05}
        color="#ffffff"
        castShadow={renderQuality === 'high'}
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-8, 6, -6]} intensity={0.42} color={isDark ? '#93c5fd' : '#e0f2fe'} />

      {/* Subtle studio stage surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.35, 0]} receiveShadow>
        <planeGeometry args={[48, 48]} />
        <meshStandardMaterial color={floorHex} roughness={0.95} metalness={0} />
      </mesh>

      {renderQuality !== 'low' && (
        <ContactShadows
          position={[0, -2.33, 0]}
          opacity={isDark ? 0.42 : 0.24}
          scale={22}
          blur={2.2}
          far={6}
          resolution={renderQuality === 'high' ? 512 : 256}
          color={isDark ? '#000000' : '#334155'}
        />
      )}

      {children}

      <OrbitControls
        ref={controlsRef}
        enableDamping
        dampingFactor={0.07}
        minDistance={4.2}
        maxDistance={23}
        maxPolarAngle={Math.PI * 0.48}
        minPolarAngle={0.18}
      />
      <CameraFocusRig
        controlsRef={controlsRef}
        focusTarget={focusTarget}
        reducedMotion={reducedMotion}
      />
    </Canvas>
  );
};
