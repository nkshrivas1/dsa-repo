import React, { useEffect, useMemo } from 'react';
import { RoundedBox, Sphere, Text } from '@react-three/drei';
import * as THREE from 'three';
import { ComplexityVizState } from '../../types/visualization';
import { useAppStore } from '../../store/useAppStore';
import { Arrow3D } from './primitives3d';

const CURVES: {
  name: string;
  color: string;
  z: number;
  fn: (n: number) => number;
}[] = [
  { name: 'O(1)', color: '#059669', z: -1.5, fn: () => 1 },
  { name: 'O(log n)', color: '#0284c7', z: -0.9, fn: (n) => Math.log2(Math.max(1, n)) },
  { name: 'O(n)', color: '#2563eb', z: -0.3, fn: (n) => n },
  { name: 'O(n log n)', color: '#d97706', z: 0.3, fn: (n) => n * Math.log2(Math.max(1, n)) },
  { name: 'O(n²)', color: '#7c3aed', z: 0.9, fn: (n) => n * n },
  { name: 'O(2ⁿ)', color: '#dc2626', z: 1.5, fn: (n) => Math.min(300, Math.pow(2, Math.min(n, 9))) },
];

const CurveTube: React.FC<{ pts: [number, number, number][]; color: string }> = ({ pts, color }) => {
  const geo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    return new THREE.TubeGeometry(curve, 24, 0.045, 8, false);
  }, [pts]);

  useEffect(() => () => geo.dispose(), [geo]);

  return (
    <mesh geometry={geo} castShadow>
      <meshStandardMaterial color={color} roughness={0.35} metalness={0.12} />
    </mesh>
  );
};

export const ComplexityVisualizer3D: React.FC<{
  state: ComplexityVizState;
  onSelectElement?: (label: string) => void;
}> = ({ state, onSelectElement }) => {
  const theme = useAppStore((s) => s.theme);
  const isDark = theme === 'dark';

  if (state.mode === 'data-structures') {
    const linear = ['Array', 'Linked List', 'Stack', 'Queue'];
    const nonLinear = ['Binary Tree', 'Heap', 'Hash Table', 'Graph'];
    return (
      <group>
        <Text position={[-2.4, 2.1, 0]} fontSize={0.26} color="#2563eb" anchorX="center" anchorY="middle">
          LINEAR STRUCTURES
        </Text>
        {linear.map((name, i) => {
          const active = state.highlightedConcept === 'linear';
          return (
            <group
              key={name}
              position={[-2.4, 1.1 - i * 0.95, 0]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectElement?.(`${name} (Linear Data Structure)`);
              }}
            >
              <RoundedBox args={[2.5, 0.66, 0.65]} radius={0.12} castShadow>
                <meshStandardMaterial color={active ? '#2563eb' : isDark ? '#272c36' : '#ffffff'} roughness={0.38} />
              </RoundedBox>
              <Text position={[0, 0, 0.36]} fontSize={0.22} color={active ? '#ffffff' : isDark ? '#f3f4f6' : '#111827'} anchorX="center" anchorY="middle">
                {name}
              </Text>
            </group>
          );
        })}

        <Text position={[2.4, 2.1, 0]} fontSize={0.26} color="#7c3aed" anchorX="center" anchorY="middle">
          NON-LINEAR &amp; HASH
        </Text>
        {nonLinear.map((name, i) => {
          const active = state.highlightedConcept === 'non-linear';
          return (
            <group
              key={name}
              position={[2.4, 1.1 - i * 0.95, 0]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectElement?.(`${name} (Non-Linear / Hash Structure)`);
              }}
            >
              <RoundedBox args={[2.5, 0.66, 0.65]} radius={0.12} castShadow>
                <meshStandardMaterial color={active ? '#7c3aed' : isDark ? '#272c36' : '#ffffff'} roughness={0.38} />
              </RoundedBox>
              <Text position={[0, 0, 0.36]} fontSize={0.22} color={active ? '#ffffff' : isDark ? '#f3f4f6' : '#111827'} anchorX="center" anchorY="middle">
                {name}
              </Text>
            </group>
          );
        })}
      </group>
    );
  }

  const maxCap = Math.max(32, state.nValue * state.nValue * 0.35);
  const axisColor = isDark ? '#475569' : '#94a3b8';

  return (
    <group>
      <Arrow3D from={[-3.5, -1.8, 0]} to={[3.6, -1.8, 0]} color={axisColor} radius={0.03} />
      <Arrow3D from={[-3.5, -1.8, 0]} to={[-3.5, 2.4, 0]} color={axisColor} radius={0.03} />
      <Text position={[3.8, -1.8, 0]} fontSize={0.21} color={isDark ? '#cbd5e1' : '#334155'} anchorX="left" anchorY="middle">
        n={state.nValue}
      </Text>

      {CURVES.map((curve) => {
        const pts: [number, number, number][] = [];
        const samples = 12;
        for (let s = 0; s <= samples; s++) {
          const n = 1 + (s / samples) * (state.nValue - 1);
          const x = -3.3 + (s / samples) * 6.6;
          const val = curve.fn(n);
          const y = -1.7 + Math.min(3.8, (val / maxCap) * 3.8);
          pts.push([x, y, curve.z]);
        }
        const last = pts[pts.length - 1];
        const endVal = Math.round(curve.fn(state.nValue));
        return (
          <group key={curve.name}>
            <CurveTube pts={pts} color={curve.color} />
            <Sphere
              args={[0.14, 16, 16]}
              position={last}
              onClick={(e) => {
                e.stopPropagation();
                onSelectElement?.(`${curve.name} at n=${state.nValue} ≈ ${endVal} ops`);
              }}
            >
              <meshStandardMaterial color={curve.color} roughness={0.3} />
            </Sphere>
            <Text position={[last[0] + 0.25, last[1], curve.z]} fontSize={0.19} color={curve.color} anchorX="left" anchorY="middle">
              {curve.name} ({endVal})
            </Text>
          </group>
        );
      })}
    </group>
  );
};
