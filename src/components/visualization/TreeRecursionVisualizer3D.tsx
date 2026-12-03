import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Cylinder, RoundedBox, Sphere, Text } from '@react-three/drei';
import * as THREE from 'three';
import { HanoiVizState, RecursionVizState, TreeVizState } from '../../types/visualization';
import { useAppStore } from '../../store/useAppStore';
import { getStudioStyle } from './colorTokens';
import { Arrow3D } from './primitives3d';

export const RecursionVisualizer3D: React.FC<{
  state: RecursionVizState;
  onSelectElement?: (label: string) => void;
}> = ({ state, onSelectElement }) => {
  const theme = useAppStore((s) => s.theme);
  const isDark = theme === 'dark';
  const nodeMap = Object.fromEntries(state.treeNodes.map((n) => [n.id, n]));
  const branchColor = isDark ? '#475569' : '#94a3b8';

  return (
    <group>
      <Text position={[-3.4, 2.5, 0]} fontSize={0.23} color="#d97706" anchorX="center" anchorY="middle">
        CALL STACK
      </Text>
      {state.frames.map((frame, idx) => {
        const style = getStudioStyle(frame.active ? 'active' : 'default', isDark);
        return (
          <group key={frame.id} position={[-3.4, -1.4 + idx * 0.78, 0]}>
            <RoundedBox args={[2.2, 0.62, 0.78]} radius={0.11} smoothness={4} castShadow>
              <meshStandardMaterial color={style.color} roughness={0.36} />
            </RoundedBox>
            <Text position={[0, 0, 0.41]} fontSize={0.22} color={style.text} anchorX="center" anchorY="middle">
              {frame.label}
            </Text>
          </group>
        );
      })}

      <Text position={[1.4, 2.5, 0]} fontSize={0.23} color="#4f46e5" anchorX="center" anchorY="middle">
        RECURSION TREE
      </Text>
      {state.treeNodes.map((node) => {
        const parent = node.parentId ? nodeMap[node.parentId] : null;
        const style = getStudioStyle(node.highlight, isDark);
        const nx = 1.4 + node.x * 0.75;
        const ny = 1.8 + node.y * 0.72;
        return (
          <group key={node.id}>
            {parent && (
              <Arrow3D
                from={[1.4 + parent.x * 0.75, 1.8 + parent.y * 0.72, 0]}
                to={[nx, ny, 0]}
                color={branchColor}
                radius={0.025}
                showHead={false}
              />
            )}
            <group
              position={[nx, ny, 0]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectElement?.(`${node.label}${node.result !== undefined ? ` = ${node.result}` : ''}`);
              }}
            >
              <RoundedBox args={[1.22, 0.56, 0.54]} radius={0.11} smoothness={4} castShadow>
                <meshStandardMaterial color={style.color} roughness={0.36} />
              </RoundedBox>
              <Text position={[0, 0, 0.29]} fontSize={0.19} color={style.text} anchorX="center" anchorY="middle">
                {node.result !== undefined ? `${node.label}=${node.result}` : node.label}
              </Text>
            </group>
          </group>
        );
      })}
    </group>
  );
};

const DISK_COLORS = ['#2563eb', '#059669', '#d97706', '#7c3aed', '#e11d48'];

const HanoiDisk3D: React.FC<{
  diskSize: number;
  targetX: number;
  targetY: number;
  reducedMotion?: boolean;
  onSelect?: () => void;
}> = ({ diskSize, targetX, targetY, reducedMotion, onSelect }) => {
  const ref = useRef<THREE.Group>(null);
  const radius = 0.42 + diskSize * 0.21;
  const color = DISK_COLORS[(diskSize - 1) % DISK_COLORS.length];

  useFrame((_, delta) => {
    if (!ref.current) return;
    if (reducedMotion) {
      ref.current.position.set(targetX, targetY, 0);
    } else {
      const t = 1 - Math.exp(-9 * delta);
      ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, targetX, t);
      ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, targetY, t);
    }
  });

  return (
    <group
      ref={ref}
      position={[targetX, targetY, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.();
      }}
    >
      <Cylinder args={[radius, radius * 1.04, 0.34, 32]} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={0.32} metalness={0.12} />
      </Cylinder>
      <Text position={[0, 0, radius + 0.05]} fontSize={0.21} color="#ffffff" anchorX="center" anchorY="middle">
        {String(diskSize)}
      </Text>
    </group>
  );
};

export const HanoiVisualizer3D: React.FC<{
  state: HanoiVizState;
  onSelectElement?: (label: string) => void;
  reducedMotion?: boolean;
}> = ({ state, onSelectElement, reducedMotion }) => {
  const theme = useAppStore((s) => s.theme);
  const isDark = theme === 'dark';
  const pegXs = [-3.2, 0, 3.2];
  const pegNames = ['Peg A (Src)', 'Peg B (Aux)', 'Peg C (Dst)'];

  const diskPositions: { size: number; pegIdx: number; levelIdx: number }[] = [];
  state.pegs.forEach((peg, pegIdx) => {
    peg.forEach((size, levelIdx) => {
      diskPositions.push({ size, pegIdx, levelIdx });
    });
  });

  return (
    <group>
      <RoundedBox args={[9.4, 0.34, 2.3]} position={[0, -1.9, 0]} radius={0.1} smoothness={4} receiveShadow castShadow>
        <meshStandardMaterial color={isDark ? '#272c36' : '#cbd5e1'} roughness={0.45} metalness={0.15} />
      </RoundedBox>

      {pegXs.map((px, pIdx) => (
        <group key={pIdx}>
          <Cylinder args={[0.1, 0.11, 3.2, 20]} position={[px, -0.2, 0]} castShadow>
            <meshStandardMaterial color={isDark ? '#64748b' : '#475569'} roughness={0.35} metalness={0.35} />
          </Cylinder>
          <Text position={[px, -2.32, 0.85]} fontSize={0.22} color={isDark ? '#cbd5e1' : '#334155'} anchorX="center" anchorY="middle">
            {pegNames[pIdx]}
          </Text>
        </group>
      ))}

      {diskPositions
        .sort((a, b) => a.size - b.size)
        .map(({ size, pegIdx, levelIdx }) => (
          <HanoiDisk3D
            key={size}
            diskSize={size}
            targetX={pegXs[pegIdx]}
            targetY={-1.54 + levelIdx * 0.39}
            reducedMotion={reducedMotion}
            onSelect={() => onSelectElement?.(`Disk ${size} on ${pegNames[pegIdx]}`)}
          />
        ))}
    </group>
  );
};

export const TreeVisualizer3D: React.FC<{
  state: TreeVizState;
  onSelectElement?: (label: string) => void;
}> = ({ state, onSelectElement }) => {
  const theme = useAppStore((s) => s.theme);
  const isDark = theme === 'dark';
  const nodeMap = Object.fromEntries(state.nodes.map((n) => [n.id, n]));
  const internalNodes = state.nodes.filter((n) => !n.isExternal);
  const branchColor = isDark ? '#475569' : '#94a3b8';

  return (
    <group>
      {state.nodes.map((node) => {
        const style = getStudioStyle(node.highlight, isDark);
        const leftChild = node.leftId ? nodeMap[node.leftId] : null;
        const rightChild = node.rightId ? nodeMap[node.rightId] : null;
        // Depth-separated subtle Z tiering for visual richness
        const nodeZ = ((2.2 - node.y) / 1.5) * 0.12;
        const leftZ = leftChild ? ((2.2 - leftChild.y) / 1.5) * 0.12 : 0;
        const rightZ = rightChild ? ((2.2 - rightChild.y) / 1.5) * 0.12 : 0;

        return (
          <group key={node.id}>
            {leftChild && (
              <Arrow3D
                from={[node.x, node.y, nodeZ]}
                to={[leftChild.x, leftChild.y, leftZ]}
                color={leftChild.isExternal ? (isDark ? '#334155' : '#cbd5e1') : branchColor}
                radius={leftChild.isExternal ? 0.02 : 0.036}
                showHead={false}
              />
            )}
            {rightChild && (
              <Arrow3D
                from={[node.x, node.y, nodeZ]}
                to={[rightChild.x, rightChild.y, rightZ]}
                color={rightChild.isExternal ? (isDark ? '#334155' : '#cbd5e1') : branchColor}
                radius={rightChild.isExternal ? 0.02 : 0.036}
                showHead={false}
              />
            )}

            <group
              position={[node.x, node.y, nodeZ]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectElement?.(
                  node.isExternal
                    ? `External Null Node (array idx ${node.arrayIndex})`
                    : `Node ${node.value} (array idx ${node.arrayIndex})`
                );
              }}
            >
              {node.isExternal ? (
                <RoundedBox args={[0.42, 0.42, 0.42]} radius={0.07} castShadow>
                  <meshStandardMaterial color={isDark ? '#334155' : '#cbd5e1'} roughness={0.5} />
                </RoundedBox>
              ) : (
                <Sphere args={[0.42, 28, 28]} castShadow receiveShadow>
                  <meshStandardMaterial color={style.color} roughness={0.3} metalness={0.08} />
                </Sphere>
              )}
              <Text
                position={[0, 0, 0.46]}
                fontSize={node.isExternal ? 0.2 : 0.27}
                color={node.isExternal ? (isDark ? '#94a3b8' : '#475569') : style.text}
                anchorX="center"
                anchorY="middle"
              >
                {String(node.value)}
              </Text>
              {state.showArrayView && !node.isExternal && node.arrayIndex !== undefined && (
                <Text
                  position={[0, -0.58, 0.1]}
                  fontSize={0.17}
                  color={isDark ? '#93c5fd' : '#2563eb'}
                  anchorX="center"
                  anchorY="middle"
                >
                  i={node.arrayIndex}
                </Text>
              )}
            </group>
          </group>
        );
      })}

      {state.showArrayView && (
        <group position={[0, -1.85, 0]}>
          {internalNodes
            .slice()
            .sort((a, b) => (a.arrayIndex ?? 0) - (b.arrayIndex ?? 0))
            .map((n, idx) => (
              <group key={n.id} position={[-((internalNodes.length - 1) * 0.98) / 2 + idx * 0.98, 0, 0]}>
                <RoundedBox args={[0.82, 0.62, 0.45]} radius={0.09} castShadow>
                  <meshStandardMaterial color={isDark ? '#272c36' : '#ffffff'} roughness={0.4} />
                </RoundedBox>
                <Text position={[0, 0.04, 0.25]} fontSize={0.23} color={isDark ? '#f8fafc' : '#0f172a'} anchorX="center" anchorY="middle">
                  {String(n.value)}
                </Text>
                <Text position={[0, -0.46, 0]} fontSize={0.16} color={isDark ? '#93c5fd' : '#2563eb'} anchorX="center" anchorY="middle">
                  [{n.arrayIndex}]
                </Text>
              </group>
            ))}
        </group>
      )}
    </group>
  );
};
