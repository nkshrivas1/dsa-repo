import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';
import { OopBoxViz, OopLinkViz, OopVizState } from '../../types/visualization';
import { useAppStore } from '../../store/useAppStore';
import { getStudioStyle } from './colorTokens';
import { Arrow3D } from './primitives3d';

interface Props {
  state: OopVizState;
  onSelectElement?: (label: string) => void;
  reducedMotion?: boolean;
}

const KIND_ACCENT: Record<string, string> = {
  class: '#2563eb',
  object: '#059669',
  'smart-ptr': '#7c3aed',
  vtable: '#d97706',
  template: '#0284c7',
};

const KIND_TAG: Record<string, string> = {
  class: 'CLASS',
  object: 'OBJECT',
  'smart-ptr': 'PTR',
  vtable: 'VTABLE',
  template: 'TEMPLATE',
};

function getBoxDimensions(box: OopBoxViz): [number, number, number] {
  const memberCount = box.members?.length ?? 0;
  const maxTextLen = Math.max(
    box.label.length,
    ...(box.members?.map((m) => m.name.length + (m.value ? m.value.length + 3 : 0)) ?? [10])
  );
  const w = Math.min(3.5, Math.max(2.15, maxTextLen * 0.088 + 0.7));
  const h = Math.max(1.08, 0.72 + Math.max(1, memberCount) * 0.28 + (box.subtitle ? 0.22 : 0));
  return [w, h, 0.44];
}

const OopNode3D: React.FC<{
  box: OopBoxViz;
  dims: [number, number, number];
  isDark: boolean;
  onSelect?: (label: string) => void;
  reducedMotion?: boolean;
}> = ({ box, dims, isDark, onSelect, reducedMotion }) => {
  const groupRef = useRef<THREE.Group>(null);
  const [w, h, d] = dims;
  const style = getStudioStyle(box.highlight, isDark);
  const kindColor = KIND_ACCENT[box.kind] ?? '#2563eb';
  const kindTag = KIND_TAG[box.kind] ?? box.kind.toUpperCase();

  const isElevated =
    box.highlight === 'active' ||
    box.highlight === 'found' ||
    box.highlight === 'new' ||
    box.highlight === 'pivot';
  const targetZ = (box.z ?? 0) + (isElevated ? 0.28 : 0);
  const targetScale = box.highlight === 'deleted' || box.highlight === 'eliminated' ? 0.9 : 1;

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (reducedMotion) {
      groupRef.current.position.set(box.x, box.y, targetZ);
      groupRef.current.scale.setScalar(targetScale);
    } else {
      const t = 1 - Math.exp(-9 * delta);
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, box.x, t);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, box.y, t);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, t);
      const s = THREE.MathUtils.lerp(groupRef.current.scale.x, targetScale, t);
      groupRef.current.scale.setScalar(s);
    }
  });

  const bodyColor =
    box.highlight === 'default'
      ? isDark
        ? '#1f2532'
        : '#ffffff'
      : style.color;
  const titleColor = box.highlight === 'default' ? (isDark ? '#f8fafc' : '#0f172a') : style.text;
  const subTextColor =
    box.highlight === 'default' ? (isDark ? '#94a3b8' : '#475569') : 'rgba(255,255,255,0.88)';
  const rowBgColor =
    box.highlight === 'default'
      ? isDark
        ? '#161b24'
        : '#f1f5f9'
      : style.accent;
  const addrColor = box.highlight === 'default' ? (isDark ? '#60a5fa' : '#2563eb') : '#e0f2fe';

  const headerY = h / 2 - 0.24;
  const membersStartY = headerY - (box.subtitle ? 0.42 : 0.3);

  return (
    <group
      ref={groupRef}
      position={[box.x, box.y, targetZ]}
      onClick={(e) => {
        e.stopPropagation();
        const memSummary = (box.members ?? [])
          .map((m) => `${m.name}${m.value ? ` = ${m.value}` : ''}`)
          .join(', ');
        onSelect?.(
          `${box.label}${box.address ? ` @ ${box.address}` : ''}${memSummary ? ` | ${memSummary}` : ''}`
        );
      }}
    >
      {/* Main 3D Beveled Card Block */}
      <RoundedBox args={[w, h, d]} radius={0.11} smoothness={5} castShadow receiveShadow>
        <meshStandardMaterial color={bodyColor} roughness={0.34} metalness={0.08} />
      </RoundedBox>

      {/* Top Kind Accent Bar */}
      <RoundedBox
        args={[w - 0.1, 0.08, d + 0.02]}
        position={[0, h / 2 - 0.05, 0]}
        radius={0.03}
        smoothness={3}
      >
        <meshStandardMaterial color={kindColor} roughness={0.28} metalness={0.14} />
      </RoundedBox>

      {/* Kind Pill */}
      <Text
        position={[-w / 2 + 0.14, headerY, d / 2 + 0.02]}
        fontSize={0.09}
        color={box.highlight === 'default' ? kindColor : '#e2e8f0'}
        anchorX="left"
        anchorY="middle"
      >
        {kindTag}
      </Text>

      {/* Optional Memory Address */}
      {box.address && (
        <Text
          position={[w / 2 - 0.14, headerY, d / 2 + 0.02]}
          fontSize={0.095}
          color={addrColor}
          anchorX="right"
          anchorY="middle"
        >
          {box.address}
        </Text>
      )}

      {/* Box Title */}
      <Text
        position={[0, headerY - 0.16, d / 2 + 0.02]}
        fontSize={0.145}
        maxWidth={w - 0.24}
        color={titleColor}
        anchorX="center"
        anchorY="middle"
      >
        {box.label}
      </Text>

      {/* Optional Subtitle */}
      {box.subtitle && (
        <Text
          position={[0, headerY - 0.34, d / 2 + 0.02]}
          fontSize={0.105}
          maxWidth={w - 0.24}
          color={subTextColor}
          anchorX="center"
          anchorY="middle"
        >
          {box.subtitle}
        </Text>
      )}

      {/* Member Rows Inside Raised Slot Plate */}
      {(box.members ?? []).map((member, idx) => {
        const y = membersStartY - 0.14 - idx * 0.27;
        const visPrefix =
          member.visibility === 'private' ? '-' : member.visibility === 'protected' ? '#' : '+';
        const visColor =
          member.visibility === 'private'
            ? '#f87171'
            : member.visibility === 'protected'
            ? '#fbbf24'
            : '#34d399';
        const label = `${member.isVirtual ? 'v ' : member.isStatic ? 'static ' : ''}${member.name}`;

        return (
          <group key={`${box.id}-m-${idx}`} position={[0, y, d / 2 - 0.02]}>
            <RoundedBox args={[w - 0.22, 0.22, 0.06]} radius={0.04} smoothness={3}>
              <meshStandardMaterial color={rowBgColor} roughness={0.42} metalness={0.05} />
            </RoundedBox>
            <Text
              position={[-w / 2 + 0.18, 0, 0.04]}
              fontSize={0.105}
              color={visColor}
              anchorX="left"
              anchorY="middle"
            >
              {visPrefix}
            </Text>
            <Text
              position={[-w / 2 + 0.32, 0, 0.04]}
              fontSize={0.1}
              maxWidth={member.value ? w * 0.52 : w - 0.48}
              color={titleColor}
              anchorX="left"
              anchorY="middle"
            >
              {label}
            </Text>
            {member.value && (
              <Text
                position={[w / 2 - 0.18, 0, 0.04]}
                fontSize={0.1}
                maxWidth={w * 0.42}
                color={addrColor}
                anchorX="right"
                anchorY="middle"
              >
                {member.value}
              </Text>
            )}
          </group>
        );
      })}
    </group>
  );
};

function computeConnectorEndpoints(
  fromBox: OopBoxViz,
  fromDims: [number, number, number],
  toBox: OopBoxViz,
  toDims: [number, number, number]
): { start: [number, number, number]; end: [number, number, number]; mid: [number, number, number] } {
  const dx = toBox.x - fromBox.x;
  const dy = toBox.y - fromBox.y;
  const dist = Math.hypot(dx, dy) || 1;
  const ux = dx / dist;
  const uy = dy / dist;

  const fromTrim = Math.min(dist * 0.35, Math.abs(ux) * (fromDims[0] / 2) + Math.abs(uy) * (fromDims[1] / 2) + 0.08);
  const toTrim = Math.min(dist * 0.35, Math.abs(ux) * (toDims[0] / 2) + Math.abs(uy) * (toDims[1] / 2) + 0.08);

  const sx = fromBox.x + ux * fromTrim;
  const sy = fromBox.y + uy * fromTrim;
  const ex = toBox.x - ux * toTrim;
  const ey = toBox.y - uy * toTrim;

  return {
    start: [sx, sy, (fromBox.z ?? 0) + 0.05],
    end: [ex, ey, (toBox.z ?? 0) + 0.05],
    mid: [(sx + ex) / 2, (sy + ey) / 2 + 0.22, 0.24],
  };
}

export const OopVisualizer3D: React.FC<Props> = ({ state, onSelectElement, reducedMotion }) => {
  const theme = useAppStore((s) => s.theme);
  const isDark = theme === 'dark';

  const { boxesById, dimsById } = useMemo(() => {
    const bMap = new Map<string, OopBoxViz>();
    const dMap = new Map<string, [number, number, number]>();
    state.boxes.forEach((b) => {
      bMap.set(b.id, b);
      dMap.set(b.id, getBoxDimensions(b));
    });
    return { boxesById: bMap, dimsById: dMap };
  }, [state.boxes]);

  return (
    <group>
      {state.boxes.map((box) => (
        <OopNode3D
          key={box.id}
          box={box}
          dims={dimsById.get(box.id) ?? [2.4, 1.4, 0.44]}
          isDark={isDark}
          onSelect={onSelectElement}
          reducedMotion={reducedMotion}
        />
      ))}

      {state.links.map((link: OopLinkViz) => {
        const fromBox = boxesById.get(link.from);
        const toBox = boxesById.get(link.to);
        if (!fromBox || !toBox) return null;
        const fromDims = dimsById.get(link.from) ?? [2.2, 1.2, 0.44];
        const toDims = dimsById.get(link.to) ?? [2.2, 1.2, 0.44];
        const { start, end, mid } = computeConnectorEndpoints(fromBox, fromDims, toBox, toDims);

        const defaultColor =
          link.kind === 'inherits'
            ? '#059669'
            : link.kind === 'vptr'
            ? '#d97706'
            : link.kind === 'friend'
            ? '#7c3aed'
            : '#2563eb';
        const color = link.highlight
          ? getStudioStyle(link.highlight, isDark).color
          : defaultColor;

        return (
          <group key={link.id}>
            <Arrow3D from={start} to={end} color={color} radius={0.036} headRadius={0.09} headLength={0.22} />
            {link.label && (
              <Text
                position={mid}
                fontSize={0.125}
                color={isDark ? '#e2e8f0' : '#1e293b'}
                anchorX="center"
                anchorY="middle"
              >
                {link.label}
              </Text>
            )}
          </group>
        );
      })}
    </group>
  );
};
