import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';
import { LinkedListNodeViz, LinkedListVizState } from '../../types/visualization';
import { useAppStore } from '../../store/useAppStore';
import { getStudioStyle } from './colorTokens';
import { Arrow3D, CurvedTubeArrow3D, GlidingPointer3D } from './primitives3d';

interface Props {
  state: LinkedListVizState;
  onSelectElement?: (label: string) => void;
  reducedMotion?: boolean;
}

const LinkedNode3D: React.FC<{
  node: LinkedListNodeViz;
  targetX: number;
  isDoubly: boolean;
  isDark: boolean;
  onSelect?: (label: string) => void;
  reducedMotion?: boolean;
}> = ({ node, targetX, isDoubly, isDark, onSelect, reducedMotion }) => {
  const groupRef = useRef<THREE.Group>(null);
  const style = node.isHeader
    ? { color: '#4f46e5', accent: '#4338ca', text: '#ffffff' }
    : getStudioStyle(node.highlight, isDark);

  const isHighlighted = node.highlight === 'active' || node.highlight === 'new' || node.highlight === 'found';
  const targetY = node.highlight === 'deleted' ? 0.55 : isHighlighted ? 0.24 : 0;
  const targetScale = node.highlight === 'deleted' ? 0.88 : 1;

  const nodeW = isDoubly ? 2.15 : 1.72;
  const nodeH = 0.96;
  const nodeD = 0.88;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (reducedMotion) {
      groupRef.current.position.set(targetX, targetY, 0);
      groupRef.current.scale.setScalar(targetScale);
    } else {
      const t = 1 - Math.exp(-9 * delta);
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, t);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, t);
      const s = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, t);
      groupRef.current.scale.setScalar(s);
    }
  });

  const dividerColor = isDark ? '#475569' : '#cbd5e1';
  const socketBg = node.highlight === 'default' && !node.isHeader
    ? isDark ? '#1f242d' : '#f1f5f9'
    : style.accent;
  const addrColor = isDark ? '#93c5fd' : '#2563eb';

  return (
    <group
      ref={groupRef}
      position={[targetX, node.highlight === 'new' ? 0.8 : targetY, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.(
          `${node.isHeader ? 'HEADER' : 'Node'}(${node.value}) @ ${node.address} | next: ${
            node.nextAddress ?? 'NULL'
          }${isDoubly ? ` | prev: ${node.prevAddress ?? 'NULL'}` : ''}`
        );
      }}
    >
      {/* Main 3D Beveled Cuboid Shell */}
      <RoundedBox args={[nodeW, nodeH, nodeD]} radius={0.14} smoothness={6} castShadow receiveShadow>
        <meshStandardMaterial color={style.color} roughness={0.36} metalness={0.08} />
      </RoundedBox>

      {/* Subtle Bottom Trim Plate */}
      <RoundedBox
        args={[nodeW - 0.08, 0.08, nodeD - 0.08]}
        position={[0, -nodeH / 2 + 0.03, 0]}
        radius={0.03}
        smoothness={3}
      >
        <meshStandardMaterial color={style.accent} roughness={0.4} metalness={0.15} />
      </RoundedBox>

      {isDoubly ? (
        <>
          {/* Left PREV compartment */}
          <RoundedBox args={[0.46, nodeH - 0.14, nodeD + 0.03]} position={[-0.74, 0, 0]} radius={0.08} smoothness={4}>
            <meshStandardMaterial color={socketBg} roughness={0.42} metalness={0.1} />
          </RoundedBox>
          <mesh position={[-0.47, 0, 0]}>
            <boxGeometry args={[0.04, nodeH - 0.1, nodeD + 0.04]} />
            <meshStandardMaterial color={dividerColor} roughness={0.4} />
          </mesh>
          <Text position={[-0.74, 0, nodeD / 2 + 0.03]} fontSize={0.17} color={style.text} anchorX="center" anchorY="middle">
            {node.prevAddress ? '←' : '∅'}
          </Text>

          {/* Center DATA compartment */}
          <Text position={[0, 0.02, nodeD / 2 + 0.03]} fontSize={0.34} color={style.text} anchorX="center" anchorY="middle">
            {String(node.value)}
          </Text>

          {/* Right NEXT compartment */}
          <mesh position={[0.47, 0, 0]}>
            <boxGeometry args={[0.04, nodeH - 0.1, nodeD + 0.04]} />
            <meshStandardMaterial color={dividerColor} roughness={0.4} />
          </mesh>
          <RoundedBox args={[0.46, nodeH - 0.14, nodeD + 0.03]} position={[0.74, 0, 0]} radius={0.08} smoothness={4}>
            <meshStandardMaterial color={socketBg} roughness={0.42} metalness={0.1} />
          </RoundedBox>
          <Text position={[0.74, 0, nodeD / 2 + 0.03]} fontSize={0.17} color={style.text} anchorX="center" anchorY="middle">
            {node.nextAddress ? '→' : '∅'}
          </Text>
        </>
      ) : (
        <>
          {/* Singly: Left DATA field */}
          <Text position={[-0.28, 0.02, nodeD / 2 + 0.03]} fontSize={0.35} color={style.text} anchorX="center" anchorY="middle">
            {String(node.value)}
          </Text>

          {/* Vertical Divider Bar */}
          <mesh position={[0.24, 0, 0]}>
            <boxGeometry args={[0.045, nodeH - 0.1, nodeD + 0.04]} />
            <meshStandardMaterial color={dividerColor} roughness={0.4} />
          </mesh>

          {/* Right NEXT pointer socket */}
          <RoundedBox args={[0.5, nodeH - 0.14, nodeD + 0.03]} position={[0.55, 0, 0]} radius={0.08} smoothness={4}>
            <meshStandardMaterial color={socketBg} roughness={0.42} metalness={0.1} />
          </RoundedBox>
          <mesh position={[0.55, 0, nodeD / 2 + 0.02]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.09, 0.09, 0.04, 16]} />
            <meshStandardMaterial color={node.nextAddress ? '#2563eb' : '#94a3b8'} roughness={0.3} metalness={0.35} />
          </mesh>
        </>
      )}

      {/* Role label (e.g., HEADER) */}
      {node.roleLabel && (
        <Text position={[0, nodeH / 2 + 0.25, 0]} fontSize={0.18} color="#4f46e5" anchorX="center" anchorY="middle">
          {node.roleLabel}
        </Text>
      )}

      {/* Address Pedestal Tag */}
      <Text position={[0, -nodeH / 2 - 0.28, 0]} fontSize={0.17} color={addrColor} anchorX="center" anchorY="middle">
        {node.address}
      </Text>
    </group>
  );
};

export const LinkedListVisualizer3D: React.FC<Props> = ({ state, onSelectElement, reducedMotion }) => {
  const theme = useAppStore((s) => s.theme);
  const isDark = theme === 'dark';

  const isDoubly = state.variant === 'doubly';
  const isCircular = state.variant === 'circular' || state.variant === 'header-circular';
  const spacing = isDoubly ? 3.1 : 2.65;
  const startX = -((state.nodes.length - 1) * spacing) / 2;
  const nodeW = isDoubly ? 2.15 : 1.72;

  const nodeXById: Record<string, number> = {};
  state.nodes.forEach((n, idx) => {
    nodeXById[n.id] = startX + idx * spacing;
  });

  const headX = startX - 2.05;
  const tailX = startX + (state.nodes.length - 1) * spacing;
  const nullX = tailX + 1.95;

  const pointerEntries = Object.entries(state.pointers).filter(([, id]) => id && nodeXById[id] !== undefined);

  return (
    <group>
      {/* Dedicated HEAD Indicator Badge + 3D Arrow */}
      {state.nodes.length > 0 && (
        <group position={[headX, 0, 0]}>
          <RoundedBox args={[1.05, 0.56, 0.45]} radius={0.1} smoothness={4} castShadow>
            <meshStandardMaterial color="#0f172a" roughness={0.35} metalness={0.15} />
          </RoundedBox>
          <Text position={[0, 0, 0.25]} fontSize={0.19} color="#ffffff" anchorX="center" anchorY="middle">
            {state.nodes[0]?.isHeader ? 'HEADER' : 'HEAD'}
          </Text>
          <Arrow3D
            from={[0.55, 0, 0]}
            to={[startX - headX - nodeW / 2 - 0.04, 0, 0]}
            color="#059669"
          />
        </group>
      )}

      {/* Nodes & Inter-node 3D Arrows */}
      {state.nodes.map((node, idx) => {
        const x = startX + idx * spacing;
        const nextX = idx < state.nodes.length - 1 ? startX + (idx + 1) * spacing : null;
        return (
          <group key={node.id}>
            <LinkedNode3D
              node={node}
              targetX={x}
              isDoubly={isDoubly}
              isDark={isDark}
              onSelect={onSelectElement}
              reducedMotion={reducedMotion}
            />

            {/* Forward 3D Cylinder + Cone Arrow */}
            {nextX !== null && (
              <Arrow3D
                from={[x + nodeW / 2 + 0.04, isDoubly ? 0.16 : 0, 0]}
                to={[nextX - nodeW / 2 - 0.04, isDoubly ? 0.16 : 0, 0]}
                color="#2563eb"
              />
            )}

            {/* Backward 3D Arrow for Doubly Linked List */}
            {isDoubly && idx > 0 && (
              <Arrow3D
                from={[x - nodeW / 2 - 0.04, -0.18, 0]}
                to={[startX + (idx - 1) * spacing + nodeW / 2 + 0.04, -0.18, 0]}
                color="#7c3aed"
              />
            )}
          </group>
        );
      })}

      {/* Grounded NULL Terminator Block */}
      {!isCircular && state.nodes.length > 0 && (
        <group position={[nullX, 0, 0]}>
          <Arrow3D
            from={[tailX - nullX + nodeW / 2 + 0.04, 0, 0]}
            to={[-0.56, 0, 0]}
            color="#64748b"
          />
          <RoundedBox args={[0.96, 0.56, 0.45]} radius={0.1} smoothness={4} castShadow>
            <meshStandardMaterial
              color={isDark ? '#272c36' : '#e2e8f0'}
              roughness={0.5}
              metalness={0.05}
            />
          </RoundedBox>
          <Text
            position={[0, 0, 0.25]}
            fontSize={0.19}
            color={isDark ? '#cbd5e1' : '#334155'}
            anchorX="center"
            anchorY="middle"
          >
            NULL
          </Text>
        </group>
      )}

      {/* Smooth 3D Curved Tube Back-Arc for Circular Lists */}
      {isCircular && state.nodes.length > 1 && (
        <CurvedTubeArrow3D
          points={[
            [tailX + nodeW / 2 - 0.2, -0.45, 0],
            [tailX + 0.3, -1.35, 0.35],
            [0, -1.55, 0.45],
            [startX - 0.3, -1.35, 0.35],
            [startX, -0.54, 0],
          ]}
          color="#059669"
        />
      )}

      {/* Smoothly Gliding 3D Pointer Markers */}
      {pointerEntries.map(([label, targetId], pIdx) => {
        if (!targetId) return null;
        const tx = nodeXById[targetId];
        if (label === 'HEAD' || label === 'HEADER') return null;
        return (
          <GlidingPointer3D
            key={label}
            label={label}
            targetX={tx}
            targetY={1.15 + pIdx * 0.48}
            color={label === 'target' ? '#dc2626' : label === 'newNode' ? '#0284c7' : '#d97706'}
            reducedMotion={reducedMotion}
          />
        );
      })}
    </group>
  );
};
