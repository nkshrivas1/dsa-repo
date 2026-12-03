import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';
import { ElementHighlight, SortingVizState } from '../../types/visualization';
import { useAppStore } from '../../store/useAppStore';
import { getStudioStyle } from './colorTokens';
import { GlidingPointer3D } from './primitives3d';

interface Props {
  state: SortingVizState;
  onSelectElement?: (label: string) => void;
  reducedMotion?: boolean;
}

const Pillar3D: React.FC<{
  value: number;
  index: number;
  maxVal: number;
  x: number;
  isDark: boolean;
  highlight: ElementHighlight;
  onSelect?: (label: string) => void;
  reducedMotion?: boolean;
}> = ({ value, index, maxVal, x, isDark, highlight, onSelect, reducedMotion }) => {
  const groupRef = useRef<THREE.Group>(null);
  const height = Math.max(0.65, (value / Math.max(1, maxVal)) * 3.7);
  const style = getStudioStyle(highlight, isDark);
  const zOffset = highlight === 'swap' ? 0.42 : highlight === 'compare' || highlight === 'pivot' ? 0.2 : 0;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    const targetY = -2.0 + height / 2;
    if (reducedMotion) {
      groupRef.current.position.set(x, targetY, zOffset);
    } else {
      const t = 1 - Math.exp(-10 * delta);
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, x, t);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, t);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, zOffset, t);
    }
  });

  const valColor = isDark ? '#f8fafc' : '#0f172a';
  const idxColor = isDark ? '#94a3b8' : '#64748b';

  return (
    <group
      ref={groupRef}
      position={[x, -2.0 + height / 2, zOffset]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.(`Index [${index}] = ${value} (${style.label})`);
      }}
    >
      <RoundedBox args={[0.94, height, 0.88]} radius={0.12} smoothness={5} castShadow receiveShadow>
        <meshStandardMaterial color={style.color} roughness={0.34} metalness={0.08} />
      </RoundedBox>
      <RoundedBox args={[0.84, 0.08, 0.78]} position={[0, height / 2 - 0.03, 0]} radius={0.03}>
        <meshStandardMaterial color={style.accent} roughness={0.32} metalness={0.15} />
      </RoundedBox>

      <Text position={[0, height / 2 + 0.3, 0]} fontSize={0.28} color={valColor} anchorX="center" anchorY="middle">
        {String(value)}
      </Text>
      <Text position={[0, -height / 2 - 0.26, 0.48]} fontSize={0.19} color={idxColor} anchorX="center" anchorY="middle">
        [{index}]
      </Text>
    </group>
  );
};

export const SortingVisualizer3D: React.FC<Props> = ({ state, onSelectElement, reducedMotion }) => {
  const theme = useAppStore((s) => s.theme);
  const isDark = theme === 'dark';
  const maxVal = Math.max(...state.values, 1);
  const spacing = 1.3;
  const startX = -((state.values.length - 1) * spacing) / 2;

  return (
    <group>
      {state.values.map((val, idx) => (
        <Pillar3D
          key={idx}
          value={val}
          index={idx}
          maxVal={maxVal}
          x={startX + idx * spacing}
          isDark={isDark}
          highlight={state.highlights[idx] ?? 'default'}
          onSelect={onSelectElement}
          reducedMotion={reducedMotion}
        />
      ))}

      {state.pointers &&
        Object.entries(state.pointers).map(([name, pIdx], i) => {
          if (pIdx < 0 || pIdx >= state.values.length) return null;
          const h = Math.max(0.65, (state.values[pIdx] / Math.max(1, maxVal)) * 3.7);
          return (
            <GlidingPointer3D
              key={name}
              label={name}
              targetX={startX + pIdx * spacing}
              targetY={-2.0 + h + 0.85 + i * 0.45}
              color={name === 'pivot' ? '#7c3aed' : '#2563eb'}
              reducedMotion={reducedMotion}
            />
          );
        })}
    </group>
  );
};
