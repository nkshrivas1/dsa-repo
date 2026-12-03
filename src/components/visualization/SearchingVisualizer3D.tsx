import React from 'react';
import { RoundedBox, Text } from '@react-three/drei';
import { SearchingVizState } from '../../types/visualization';
import { useAppStore } from '../../store/useAppStore';
import { getStudioStyle } from './colorTokens';
import { GlidingPointer3D } from './primitives3d';

interface Props {
  state: SearchingVizState;
  onSelectElement?: (label: string) => void;
  reducedMotion?: boolean;
}

export const SearchingVisualizer3D: React.FC<Props> = ({ state, onSelectElement, reducedMotion }) => {
  const theme = useAppStore((s) => s.theme);
  const isDark = theme === 'dark';
  const spacing = 1.38;
  const startX = -((state.values.length - 1) * spacing) / 2;

  return (
    <group>
      <Text
        position={[0, 2.35, 0]}
        fontSize={0.32}
        color={isDark ? '#93c5fd' : '#1d4ed8'}
        anchorX="center"
        anchorY="middle"
      >
        Target: {state.target}
      </Text>

      {state.values.map((val, idx) => {
        const hl = state.highlights[idx] ?? 'default';
        const style = getStudioStyle(hl, isDark);
        const isElim = hl === 'eliminated';
        const y = hl === 'found' || hl === 'active' ? 0.28 : 0;

        return (
          <group
            key={idx}
            position={[startX + idx * spacing, y, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectElement?.(`arr[${idx}] = ${val}`);
            }}
          >
            <RoundedBox args={[1.12, 1.06, 0.86]} radius={0.13} smoothness={5} castShadow receiveShadow>
              <meshStandardMaterial
                color={style.color}
                roughness={0.38}
                metalness={0.08}
                transparent={isElim}
                opacity={isElim ? 0.38 : 1}
              />
            </RoundedBox>
            <Text position={[0, 0, 0.46]} fontSize={0.34} color={style.text} anchorX="center" anchorY="middle">
              {String(val)}
            </Text>
            <Text
              position={[0, -0.76, 0]}
              fontSize={0.2}
              color={isDark ? '#94a3b8' : '#64748b'}
              anchorX="center"
              anchorY="middle"
            >
              [{idx}]
            </Text>
          </group>
        );
      })}

      {Object.entries(state.pointers).map(([name, pIdx], i) => {
        if (pIdx < 0 || pIdx >= state.values.length) return null;
        return (
          <GlidingPointer3D
            key={name}
            label={name}
            targetX={startX + pIdx * spacing}
            targetY={1.15 + i * 0.45}
            color={name === 'mid' ? '#059669' : '#2563eb'}
            reducedMotion={reducedMotion}
          />
        );
      })}

      {state.mode === 'compare' && (
        <group position={[0, -1.65, 0]}>
          <Text position={[-2.3, 0.2, 0]} fontSize={0.23} color="#dc2626" anchorX="center" anchorY="middle">
            Linear Search Steps: {state.linearComparisons ?? 0}
          </Text>
          <Text position={[2.3, 0.2, 0]} fontSize={0.23} color="#059669" anchorX="center" anchorY="middle">
            Binary Search Steps: {state.binaryComparisons ?? 0}
          </Text>
        </group>
      )}
    </group>
  );
};
