import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';
import { DpCellViz, DpVizState } from '../../types/visualization';
import { useAppStore } from '../../store/useAppStore';
import { getStudioStyle } from './colorTokens';

interface Props {
  state: DpVizState;
  onSelectElement?: (label: string) => void;
  reducedMotion?: boolean;
}

const DpTile3D: React.FC<{
  cell: DpCellViz;
  posX: number;
  posY: number;
  isDependency: boolean;
  isDark: boolean;
  onSelect?: (label: string) => void;
  reducedMotion?: boolean;
}> = ({ cell, posX, posY, isDependency, isDark, onSelect, reducedMotion }) => {
  const groupRef = useRef<THREE.Group>(null);
  const style = getStudioStyle(cell.highlight, isDark);
  const elevated = cell.highlight === 'active' || cell.highlight === 'found' || cell.highlight === 'new';
  const targetZ = elevated ? 0.22 : isDependency ? 0.1 : 0;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (reducedMotion) {
      groupRef.current.position.set(posX, posY, targetZ);
    } else {
      const t = 1 - Math.exp(-10 * delta);
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, posX, t);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, posY, t);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, t);
    }
  });

  const valStr = String(cell.value);
  const fontSize = valStr.length > 10 ? 0.125 : valStr.length > 6 ? 0.15 : 0.19;

  return (
    <group
      ref={groupRef}
      position={[posX, posY, targetZ]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect?.(`Cell[${cell.row}][${cell.col}] = ${valStr}`);
      }}
    >
      <RoundedBox args={[1.56, 0.86, 0.34]} radius={0.1} smoothness={5} castShadow receiveShadow>
        <meshStandardMaterial color={style.color} roughness={0.35} metalness={0.08} />
      </RoundedBox>
      {isDependency && (
        <RoundedBox args={[1.64, 0.94, 0.12]} position={[0, 0, -0.14]} radius={0.11} smoothness={3}>
          <meshStandardMaterial color="#f59e0b" roughness={0.4} metalness={0.1} />
        </RoundedBox>
      )}
      <Text
        position={[0, 0.04, 0.19]}
        fontSize={fontSize}
        maxWidth={1.4}
        color={style.text}
        anchorX="center"
        anchorY="middle"
      >
        {valStr}
      </Text>
      <Text
        position={[0, -0.26, 0.19]}
        fontSize={0.095}
        color={cell.highlight === 'default' ? (isDark ? '#94a3b8' : '#64748b') : 'rgba(255,255,255,0.85)'}
        anchorX="center"
        anchorY="middle"
      >
        [{cell.row},{cell.col}]
      </Text>
    </group>
  );
};

export const DpVisualizer3D: React.FC<Props> = ({ state, onSelectElement, reducedMotion }) => {
  const theme = useAppStore((s) => s.theme);
  const isDark = theme === 'dark';

  const spacingX = 1.76;
  const spacingY = 1.12;
  const startX = -((state.cols - 1) * spacingX) / 2;
  const startY = ((state.rows - 1) * spacingY) / 2;

  const depSet = useMemo(() => {
    const s = new Set<string>();
    (state.dependencyCells ?? []).forEach(([r, c]) => s.add(`${r}-${c}`));
    return s;
  }, [state.dependencyCells]);

  const labelColor = isDark ? '#94a3b8' : '#475569';

  return (
    <group>
      {/* Column Labels */}
      {(state.colLabels ?? []).map((lbl, c) => (
        <Text
          key={`col-${c}`}
          position={[startX + c * spacingX, startY + 0.78, 0]}
          fontSize={0.14}
          color={labelColor}
          anchorX="center"
          anchorY="middle"
        >
          {lbl}
        </Text>
      ))}

      {/* Row Labels */}
      {(state.rowLabels ?? []).map((lbl, r) => (
        <Text
          key={`row-${r}`}
          position={[startX - 1.32, startY - r * spacingY, 0]}
          fontSize={0.14}
          color={labelColor}
          anchorX="right"
          anchorY="middle"
        >
          {lbl}
        </Text>
      ))}

      {state.cells.map((cell) => (
        <DpTile3D
          key={`${cell.row}-${cell.col}`}
          cell={cell}
          posX={startX + cell.col * spacingX}
          posY={startY - cell.row * spacingY}
          isDependency={depSet.has(`${cell.row}-${cell.col}`)}
          isDark={isDark}
          onSelect={onSelectElement}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  );
};
