import React from 'react';
import { Sphere, Text } from '@react-three/drei';
import * as THREE from 'three';
import { GraphVizState } from '../../types/visualization';
import { useAppStore } from '../../store/useAppStore';
import { getStudioStyle } from './colorTokens';
import { Arrow3D } from './primitives3d';

interface Props {
  state: GraphVizState;
  onSelectElement?: (label: string) => void;
}

export const GraphVisualizer3D: React.FC<Props> = ({ state, onSelectElement }) => {
  const theme = useAppStore((s) => s.theme);
  const isDark = theme === 'dark';
  const vMap = Object.fromEntries(state.vertices.map((v) => [v.id, v]));

  return (
    <group>
      {state.edges.map((edge) => {
        const u = vMap[edge.from];
        const v = vMap[edge.to];
        if (!u || !v) return null;

        const p1 = new THREE.Vector3(u.x, u.y, u.z);
        const p2 = new THREE.Vector3(v.x, v.y, v.z);
        const dir = p2.clone().sub(p1);
        const len = dir.length();
        if (len < 0.05) return null;
        const unit = dir.clone().normalize();
        const start = p1.clone().add(unit.clone().multiplyScalar(0.46));
        const end = p2.clone().sub(unit.clone().multiplyScalar(0.48));
        const mid = p1.clone().add(p2).multiplyScalar(0.5);
        mid.y += 0.25;

        const eColor =
          edge.highlight === 'found'
            ? '#059669'
            : edge.highlight === 'swap'
            ? '#d97706'
            : isDark
            ? '#475569'
            : '#94a3b8';

        return (
          <group key={edge.id}>
            <Arrow3D
              from={[start.x, start.y, start.z]}
              to={[end.x, end.y, end.z]}
              color={eColor}
              radius={edge.highlight === 'default' ? 0.032 : 0.052}
              headRadius={0.095}
              headLength={0.24}
              showHead={edge.directed}
            />
            {state.weighted && (
              <Text
                position={[mid.x, mid.y, mid.z]}
                fontSize={0.22}
                color={edge.weight < 0 ? '#dc2626' : isDark ? '#e2e8f0' : '#1e293b'}
                anchorX="center"
                anchorY="middle"
              >
                {String(edge.weight)}
              </Text>
            )}
          </group>
        );
      })}

      {state.vertices.map((v) => {
        const style = getStudioStyle(v.highlight, isDark);
        return (
          <group
            key={v.id}
            position={[v.x, v.y, v.z]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectElement?.(
                `Vertex ${v.label}${v.distance !== undefined ? ` | dist = ${v.distance}` : ''}`
              );
            }}
          >
            <Sphere args={[0.42, 28, 28]} castShadow receiveShadow>
              <meshStandardMaterial color={style.color} roughness={0.3} metalness={0.08} />
            </Sphere>
            <Text position={[0, 0, 0.46]} fontSize={0.27} color={style.text} anchorX="center" anchorY="middle">
              {v.label}
            </Text>
            {v.distance !== undefined && (
              <Text position={[0, 0.64, 0]} fontSize={0.2} color="#d97706" anchorX="center" anchorY="middle">
                d={String(v.distance)}
              </Text>
            )}
          </group>
        );
      })}
    </group>
  );
};
