import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';
import { ArrayItem, ArrayVizState } from '../../types/visualization';
import { useAppStore } from '../../store/useAppStore';
import { getStudioStyle } from './colorTokens';
import { GlidingPointer3D } from './primitives3d';

interface Props {
  state: ArrayVizState;
  onSelectElement?: (label: string) => void;
  reducedMotion?: boolean;
}

const ArrayBlock3D: React.FC<{
  item: ArrayItem;
  x: number;
  y: number;
  isDark: boolean;
  showAddr?: boolean;
  onSelect?: (label: string) => void;
  reducedMotion?: boolean;
}> = ({ item, x, y, isDark, showAddr, onSelect, reducedMotion }) => {
  const groupRef = useRef<THREE.Group>(null);
  const style = getStudioStyle(item.highlight, isDark);
  const lifted = item.highlight === 'active' || item.highlight === 'new' || item.highlight === 'swap' || item.highlight === 'found';
  const targetY = y + (lifted ? 0.3 : 0);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (reducedMotion) {
      groupRef.current.position.set(x, targetY, 0);
    } else {
      const t = 1 - Math.exp(-10 * delta);
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, x, t);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, t);
    }
  });

  const labelColor = isDark ? '#94a3b8' : '#475569';
  const addrColor = isDark ? '#93c5fd' : '#2563eb';

  return (
    <group
      ref={groupRef}
      position={[x, y, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.(`arr[${item.index}] = ${item.value}${item.address ? ` @ ${item.address}` : ''}`);
      }}
    >
      {/* Main Extruded Block */}
      <RoundedBox args={[1.18, 1.08, 0.92]} radius={0.14} smoothness={6} castShadow receiveShadow>
        <meshStandardMaterial color={style.color} roughness={0.36} metalness={0.08} />
      </RoundedBox>
      {/* Subtle Top Bevel Rim */}
      <RoundedBox args={[1.06, 0.1, 0.8]} position={[0, 0.52, 0]} radius={0.04} smoothness={4}>
        <meshStandardMaterial color={style.accent} roughness={0.35} metalness={0.12} />
      </RoundedBox>

      <Text position={[0, 0.02, 0.49]} fontSize={0.35} color={style.text} anchorX="center" anchorY="middle">
        {String(item.value)}
      </Text>
      <Text position={[0, -0.78, 0]} fontSize={0.2} color={labelColor} anchorX="center" anchorY="middle">
        [{item.index}]
      </Text>
      {showAddr && item.address && (
        <Text position={[0, -1.06, 0]} fontSize={0.16} color={addrColor} anchorX="center" anchorY="middle">
          {item.address}
        </Text>
      )}
    </group>
  );
};

export const ArrayVisualizer3D: React.FC<Props> = ({ state, onSelectElement, reducedMotion }) => {
  const theme = useAppStore((s) => s.theme);
  const isDark = theme === 'dark';
  const isMerge = Boolean(state.secondaryItems || state.mergedItems);
  const spacing = 1.44;

  const renderRow = (items: ArrayItem[], y: number, rowTitle?: string) => {
    const startX = -((items.length - 1) * spacing) / 2;
    return (
      <group>
        {rowTitle && (
          <Text
            position={[startX - 1.25, y, 0]}
            fontSize={0.24}
            color={isDark ? '#cbd5e1' : '#334155'}
            anchorX="right"
            anchorY="middle"
          >
            {rowTitle}
          </Text>
        )}
        {items.map((item, idx) => (
          <ArrayBlock3D
            key={`${item.id}-${idx}`}
            item={item}
            x={startX + idx * spacing}
            y={y}
            isDark={isDark}
            showAddr={state.showMemoryAddresses}
            onSelect={onSelectElement}
            reducedMotion={reducedMotion}
          />
        ))}
        {!rowTitle &&
          state.pointers &&
          Object.entries(state.pointers).map(([name, pIdx], i) => {
            if (pIdx < 0 || pIdx >= items.length) return null;
            return (
              <GlidingPointer3D
                key={name}
                label={name}
                targetX={startX + pIdx * spacing}
                targetY={y + 1.15 + i * 0.46}
                color={name === 'pos' ? '#7c3aed' : '#2563eb'}
                reducedMotion={reducedMotion}
              />
            );
          })}
      </group>
    );
  };

  if (isMerge) {
    return (
      <group>
        {renderRow(state.items, 1.85, 'Array A')}
        {state.secondaryItems && renderRow(state.secondaryItems, 0.15, 'Array B')}
        {state.mergedItems && renderRow(state.mergedItems, -1.55, 'Merged C')}
      </group>
    );
  }

  return <group>{renderRow(state.items, 0.1)}</group>;
};
