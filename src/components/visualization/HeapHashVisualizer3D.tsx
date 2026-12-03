import React from 'react';
import { RoundedBox, Sphere, Text } from '@react-three/drei';
import { HashTableVizState, HeapVizState } from '../../types/visualization';
import { useAppStore } from '../../store/useAppStore';
import { getStudioStyle } from './colorTokens';
import { Arrow3D, CurvedTubeArrow3D } from './primitives3d';

export const HeapVisualizer3D: React.FC<{
  state: HeapVizState;
  onSelectElement?: (label: string) => void;
}> = ({ state, onSelectElement }) => {
  const theme = useAppStore((s) => s.theme);
  const isDark = theme === 'dark';
  const activeCount = Math.max(0, state.values.length - state.sortedSuffixCount);
  const positions: [number, number][] = [];

  for (let i = 0; i < activeCount; i++) {
    const level = Math.floor(Math.log2(i + 1));
    const levelStart = Math.pow(2, level) - 1;
    const posInLevel = i - levelStart;
    const countInLevel = Math.pow(2, level);
    const width = 6.4 / Math.max(1, countInLevel);
    const x = (posInLevel - (countInLevel - 1) / 2) * width;
    const y = 2.15 - level * 1.15;
    positions.push([x, y]);
  }

  const arrSpacing = 1.14;
  const arrStartX = -((state.values.length - 1) * arrSpacing) / 2;
  const branchColor = isDark ? '#475569' : '#94a3b8';

  return (
    <group>
      {positions.map(([x, y], i) => {
        const hl = state.highlights[i] ?? 'default';
        const style = getStudioStyle(hl, isDark);
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        return (
          <group key={`heap-node-${i}`}>
            {l < activeCount && (
              <Arrow3D from={[x, y, 0]} to={[positions[l][0], positions[l][1], 0]} color={branchColor} radius={0.032} showHead={false} />
            )}
            {r < activeCount && (
              <Arrow3D from={[x, y, 0]} to={[positions[r][0], positions[r][1], 0]} color={branchColor} radius={0.032} showHead={false} />
            )}
            <group
              position={[x, y, 0]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectElement?.(`Heap[${i}] = ${state.values[i]}`);
              }}
            >
              <Sphere args={[0.38, 26, 26]} castShadow receiveShadow>
                <meshStandardMaterial color={style.color} roughness={0.32} metalness={0.08} />
              </Sphere>
              <Text position={[0, 0, 0.42]} fontSize={0.25} color={style.text} anchorX="center" anchorY="middle">
                {String(state.values[i])}
              </Text>
              <Text position={[0, -0.52, 0]} fontSize={0.16} color={isDark ? '#94a3b8' : '#64748b'} anchorX="center" anchorY="middle">
                [{i}]
              </Text>
            </group>
          </group>
        );
      })}

      {state.values.map((val, idx) => {
        const hl = state.highlights[idx] ?? (idx >= activeCount ? 'sorted' : 'default');
        const style = getStudioStyle(hl, isDark);
        return (
          <group key={`heap-arr-${idx}`} position={[arrStartX + idx * arrSpacing, -1.75, 0]}>
            <RoundedBox args={[0.94, 0.72, 0.54]} radius={0.1} smoothness={4} castShadow receiveShadow>
              <meshStandardMaterial color={style.color} roughness={0.36} />
            </RoundedBox>
            <Text position={[0, 0, 0.3]} fontSize={0.25} color={style.text} anchorX="center" anchorY="middle">
              {String(val)}
            </Text>
            <Text position={[0, -0.52, 0]} fontSize={0.16} color={isDark ? '#94a3b8' : '#64748b'} anchorX="center" anchorY="middle">
              [{idx}]
            </Text>
          </group>
        );
      })}
    </group>
  );
};

export const HashTableVisualizer3D: React.FC<{
  state: HashTableVizState;
  onSelectElement?: (label: string) => void;
}> = ({ state, onSelectElement }) => {
  const theme = useAppStore((s) => s.theme);
  const isDark = theme === 'dark';
  const spacing = 1.32;
  const startX = -((state.tableSize - 1) * spacing) / 2;

  return (
    <group>
      {state.hashCalculation && (
        <Text
          position={[0, 2.38, 0]}
          fontSize={0.26}
          color={isDark ? '#93c5fd' : '#1d4ed8'}
          anchorX="center"
          anchorY="middle"
        >
          {state.hashCalculation}
        </Text>
      )}

      {state.buckets.map((bucket) => {
        const x = startX + bucket.index * spacing;
        const style = getStudioStyle(bucket.highlight, isDark);
        const isChaining = state.strategy === 'chaining';

        return (
          <group key={bucket.index}>
            <group
              position={[x, isChaining ? 1.15 : 0, 0]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectElement?.(
                  `Bucket [${bucket.index}]: ${
                    bucket.chain.length ? bucket.chain.map((c) => c.key).join(' -> ') : 'Empty'
                  }`
                );
              }}
            >
              <RoundedBox args={[1.08, 0.92, 0.78]} radius={0.12} smoothness={5} castShadow receiveShadow>
                <meshStandardMaterial color={style.color} roughness={0.36} metalness={0.08} />
              </RoundedBox>
              <Text
                position={[0, 0.65, 0]}
                fontSize={0.19}
                color={isDark ? '#94a3b8' : '#64748b'}
                anchorX="center"
                anchorY="middle"
              >
                [{bucket.index}]
              </Text>
              {!isChaining && (
                <Text position={[0, 0, 0.42]} fontSize={0.27} color={style.text} anchorX="center" anchorY="middle">
                  {bucket.chain[0] ? String(bucket.chain[0].key) : '—'}
                </Text>
              )}
            </group>

            {isChaining &&
              bucket.chain.map((node, cIdx) => {
                const cy = 0.05 - cIdx * 0.98;
                const cStyle = getStudioStyle(node.highlight, isDark);
                return (
                  <group key={`${bucket.index}-${cIdx}`}>
                    <Arrow3D
                      from={[x, cy + 0.72, 0]}
                      to={[x, cy + 0.34, 0]}
                      color="#2563eb"
                      radius={0.03}
                      headRadius={0.075}
                      headLength={0.16}
                    />
                    <group position={[x, cy, 0]}>
                      <RoundedBox args={[0.94, 0.64, 0.68]} radius={0.1} smoothness={4} castShadow>
                        <meshStandardMaterial color={cStyle.color} roughness={0.35} />
                      </RoundedBox>
                      <Text position={[0, 0, 0.37]} fontSize={0.25} color={cStyle.text} anchorX="center" anchorY="middle">
                        {String(node.key)}
                      </Text>
                    </group>
                  </group>
                );
              })}
          </group>
        );
      })}

      {/* Probe Trail Arcs for Open Addressing */}
      {state.strategy !== 'chaining' &&
        state.probeSequence.length > 1 &&
        state.probeSequence.slice(0, -1).map((fromIdx, pIdx) => {
          const toIdx = state.probeSequence[pIdx + 1];
          const x1 = startX + fromIdx * spacing;
          const x2 = startX + toIdx * spacing;
          return (
            <CurvedTubeArrow3D
              key={`probe-${pIdx}`}
              points={[
                [x1, 0.55, 0],
                [(x1 + x2) / 2, 1.45, 0.3],
                [x2, 0.58, 0],
              ]}
              color="#d97706"
              radius={0.028}
              headRadius={0.075}
              headLength={0.18}
            />
          );
        })}
    </group>
  );
};
