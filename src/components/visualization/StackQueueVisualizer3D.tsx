import React from 'react';
import { RoundedBox, Text } from '@react-three/drei';
import { ExpressionVizState, QueueVizState, StackVizState } from '../../types/visualization';
import { useAppStore } from '../../store/useAppStore';
import { getStudioStyle } from './colorTokens';
import { Arrow3D, GlidingPointer3D } from './primitives3d';

export const StackVisualizer3D: React.FC<{
  state: StackVizState;
  onSelectElement?: (label: string) => void;
  reducedMotion?: boolean;
}> = ({ state, onSelectElement, reducedMotion }) => {
  const theme = useAppStore((s) => s.theme);
  const isDark = theme === 'dark';
  const isList = state.representation === 'linked-list';
  const topY = isList ? 1.8 - Math.max(0, state.items.length - 1) * 1.1 : -1.55 + Math.max(0, state.items.length - 1) * 1.02;

  return (
    <group>
      {!isList && (
        <group>
          {/* Sleek Studio Base & Frosted Glass Side Walls */}
          <RoundedBox args={[2.3, 0.22, 1.55]} position={[0, -2.18, 0]} radius={0.08} receiveShadow>
            <meshStandardMaterial color={isDark ? '#272c36' : '#cbd5e1'} roughness={0.4} metalness={0.15} />
          </RoundedBox>
          <mesh position={[-1.02, 0.1, 0]}>
            <boxGeometry args={[0.08, state.capacity * 1.06 + 0.35, 1.35]} />
            <meshStandardMaterial color={isDark ? '#475569' : '#94a3b8'} transparent opacity={0.32} roughness={0.2} />
          </mesh>
          <mesh position={[1.02, 0.1, 0]}>
            <boxGeometry args={[0.08, state.capacity * 1.06 + 0.35, 1.35]} />
            <meshStandardMaterial color={isDark ? '#475569' : '#94a3b8'} transparent opacity={0.32} roughness={0.2} />
          </mesh>
        </group>
      )}

      {state.items.map((item, idx) => {
        const y = isList ? 1.8 - idx * 1.1 : -1.55 + idx * 1.02;
        const style = getStudioStyle(item.highlight, isDark);
        const isTop = idx === state.items.length - 1;
        return (
          <group key={item.id}>
            <group
              position={[0, y, 0]}
              onClick={(e) => {
                e.stopPropagation();
                onSelectElement?.(`Stack[${idx}] = ${item.value}${isTop ? ' (TOP)' : ''}`);
              }}
            >
              <RoundedBox args={[1.65, 0.82, 1.04]} radius={0.13} smoothness={5} castShadow receiveShadow>
                <meshStandardMaterial color={style.color} roughness={0.35} metalness={0.08} />
              </RoundedBox>
              <Text position={[0, 0, 0.55]} fontSize={0.34} color={style.text} anchorX="center" anchorY="middle">
                {String(item.value)}
              </Text>
            </group>
            {isList && idx < state.items.length - 1 && (
              <Arrow3D from={[0, y - 0.44, 0]} to={[0, y - 0.68, 0]} color="#2563eb" radius={0.03} headRadius={0.08} headLength={0.18} />
            )}
          </group>
        );
      })}

      {state.items.length > 0 && (
        <GlidingPointer3D
          label={`TOP (${state.topIndex})`}
          targetX={1.65}
          targetY={topY + 0.42}
          color="#d97706"
          reducedMotion={reducedMotion}
        />
      )}

      {(state.overflow || state.underflow) && (
        <Text position={[0, 2.65, 0]} fontSize={0.32} color="#dc2626" anchorX="center" anchorY="middle">
          {state.overflow ? 'STACK OVERFLOW!' : 'STACK UNDERFLOW!'}
        </Text>
      )}
    </group>
  );
};

export const ExpressionVisualizer3D: React.FC<{
  state: ExpressionVizState;
  onSelectElement?: (label: string) => void;
}> = ({ state, onSelectElement }) => {
  const theme = useAppStore((s) => s.theme);
  const isDark = theme === 'dark';
  const tokenSpacing = 0.96;
  const tokenStart = -((state.tokens.length - 1) * tokenSpacing) / 2;

  return (
    <group>
      <Text position={[0, 2.62, 0]} fontSize={0.22} color={isDark ? '#cbd5e1' : '#475569'} anchorX="center" anchorY="middle">
        INPUT TOKENS ({state.mode.toUpperCase()})
      </Text>
      {state.tokens.map((tok, idx) => {
        const active = idx === state.currentTokenIndex;
        const done = idx < state.currentTokenIndex;
        const style = getStudioStyle(active ? 'active' : done ? 'eliminated' : 'default', isDark);
        return (
          <group key={idx} position={[tokenStart + idx * tokenSpacing, 2.0, 0]}>
            <RoundedBox args={[0.78, 0.78, 0.56]} radius={0.12} smoothness={5} castShadow>
              <meshStandardMaterial color={style.color} roughness={0.35} />
            </RoundedBox>
            <Text position={[0, 0, 0.31]} fontSize={0.3} color={style.text} anchorX="center" anchorY="middle">
              {tok}
            </Text>
          </group>
        );
      })}

      <Text position={[-2.2, 0.95, 0]} fontSize={0.21} color="#d97706" anchorX="center" anchorY="middle">
        STACK
      </Text>
      {state.stack.map((s, idx) => (
        <group
          key={`${s}-${idx}`}
          position={[-2.2, -1.5 + idx * 0.72, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelectElement?.(`Stack item: ${s}`);
          }}
        >
          <RoundedBox args={[1.25, 0.58, 0.74]} radius={0.1} smoothness={4} castShadow>
            <meshStandardMaterial color="#2563eb" roughness={0.35} />
          </RoundedBox>
          <Text position={[0, 0, 0.4]} fontSize={0.27} color="#ffffff" anchorX="center" anchorY="middle">
            {s}
          </Text>
        </group>
      ))}

      <Text position={[1.9, 0.95, 0]} fontSize={0.21} color="#059669" anchorX="center" anchorY="middle">
        {state.mode === 'postfix-eval' ? 'EVALUATION' : 'OUTPUT'}
      </Text>
      <RoundedBox args={[4.5, 1.05, 0.7]} position={[1.9, -0.1, 0]} radius={0.14} smoothness={5} castShadow receiveShadow>
        <meshStandardMaterial color={isDark ? '#1e242d' : '#ffffff'} roughness={0.4} />
      </RoundedBox>
      <Text position={[1.9, -0.1, 0.38]} fontSize={0.31} color="#059669" anchorX="center" anchorY="middle" maxWidth={4.1}>
        {state.output.length ? state.output.join(' ') : '(empty)'}
      </Text>
    </group>
  );
};

export const QueueVisualizer3D: React.FC<{
  state: QueueVizState;
  onSelectElement?: (label: string) => void;
  reducedMotion?: boolean;
}> = ({ state, onSelectElement, reducedMotion }) => {
  const theme = useAppStore((s) => s.theme);
  const isDark = theme === 'dark';
  const spacing = 1.62;
  const startX = -((Math.max(1, state.items.length) - 1) * spacing) / 2;
  const railColor = isDark ? '#334155' : '#cbd5e1';

  return (
    <group>
      {/* 3D Guide Rails */}
      <mesh position={[0, 0.76, 0]}>
        <boxGeometry args={[9.4, 0.08, 0.22]} />
        <meshStandardMaterial color={railColor} roughness={0.4} metalness={0.2} />
      </mesh>
      <mesh position={[0, -0.76, 0]}>
        <boxGeometry args={[9.4, 0.08, 0.22]} />
        <meshStandardMaterial color={railColor} roughness={0.4} metalness={0.2} />
      </mesh>

      {state.items.map((item, idx) => {
        const x = startX + idx * spacing;
        const style = getStudioStyle(item.highlight, isDark);
        return (
          <group
            key={item.id}
            position={[x, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectElement?.(
                `Queue[${idx}] = ${item.value}${item.priority !== undefined ? ` (Priority ${item.priority})` : ''}`
              );
            }}
          >
            <RoundedBox args={[1.26, 1.02, 0.9]} radius={0.13} smoothness={5} castShadow receiveShadow>
              <meshStandardMaterial color={style.color} roughness={0.35} metalness={0.08} />
            </RoundedBox>
            <Text position={[0, 0.06, 0.48]} fontSize={0.32} color={style.text} anchorX="center" anchorY="middle">
              {String(item.value)}
            </Text>
            {item.priority !== undefined && (
              <Text position={[0, -0.28, 0.48]} fontSize={0.17} color="#d97706" anchorX="center" anchorY="middle">
                P={item.priority}
              </Text>
            )}
          </group>
        );
      })}

      {state.items.length > 0 && (
        <>
          <GlidingPointer3D
            label="FRONT"
            targetX={startX}
            targetY={1.35}
            color="#059669"
            reducedMotion={reducedMotion}
          />
          <GlidingPointer3D
            label="REAR"
            targetX={startX + (state.items.length - 1) * spacing}
            targetY={-1.35}
            color="#2563eb"
            reducedMotion={reducedMotion}
            pointUp
          />
        </>
      )}
    </group>
  );
};
