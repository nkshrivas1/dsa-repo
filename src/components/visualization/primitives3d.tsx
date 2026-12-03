import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Real 3D cylindrical arrow with tapered cone tip between any two 3D points.
 */
export const Arrow3D: React.FC<{
  from: [number, number, number];
  to: [number, number, number];
  color?: string;
  radius?: number;
  headRadius?: number;
  headLength?: number;
  showHead?: boolean;
}> = ({
  from,
  to,
  color = '#3b82f6',
  radius = 0.038,
  headRadius = 0.095,
  headLength = 0.24,
  showHead = true,
}) => {
  const { mid, quat, shaftLen, headPos } = useMemo(() => {
    const p1 = new THREE.Vector3(...from);
    const p2 = new THREE.Vector3(...to);
    const diff = p2.clone().sub(p1);
    const totalLen = diff.length();
    if (totalLen < 0.05) {
      return {
        mid: p1,
        quat: new THREE.Quaternion(),
        shaftLen: 0.01,
        headPos: p2,
      };
    }
    const dir = diff.clone().normalize();
    const actualHead = showHead ? Math.min(headLength, totalLen * 0.45) : 0;
    const sLen = Math.max(0.01, totalLen - actualHead);
    const shaftMid = p1.clone().add(dir.clone().multiplyScalar(sLen / 2));
    const hPos = p1.clone().add(dir.clone().multiplyScalar(sLen + actualHead / 2));
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    return { mid: shaftMid, quat: q, shaftLen: sLen, headPos: hPos };
  }, [from, to, headLength, showHead]);

  return (
    <group>
      <mesh position={[mid.x, mid.y, mid.z]} quaternion={quat} castShadow>
        <cylinderGeometry args={[radius, radius, shaftLen, 12]} />
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.2} />
      </mesh>
      {showHead && (
        <mesh position={[headPos.x, headPos.y, headPos.z]} quaternion={quat} castShadow>
          <coneGeometry args={[headRadius, headLength, 14]} />
          <meshStandardMaterial color={color} roughness={0.3} metalness={0.25} />
        </mesh>
      )}
    </group>
  );
};

/**
 * Smooth 3D curved tube arrow using CatmullRomCurve3 (for circular links, doubly back-arcs, probe arcs).
 */
export const CurvedTubeArrow3D: React.FC<{
  points: [number, number, number][];
  color?: string;
  radius?: number;
  headRadius?: number;
  headLength?: number;
}> = ({ points, color = '#059669', radius = 0.036, headRadius = 0.09, headLength = 0.22 }) => {
  const { tubeGeo, headPos, headQuat } = useMemo(() => {
    const vectors = points.map((p) => new THREE.Vector3(...p));
    const curve = new THREE.CatmullRomCurve3(vectors, false, 'catmullrom', 0.35);
    const geo = new THREE.TubeGeometry(curve, 36, radius, 10, false);
    const endPt = curve.getPoint(1);
    const tangent = curve.getTangent(1).normalize();
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent);
    return { tubeGeo: geo, headPos: endPt, headQuat: q };
  }, [points, radius]);

  useEffect(() => {
    return () => {
      tubeGeo.dispose();
    };
  }, [tubeGeo]);

  return (
    <group>
      <mesh geometry={tubeGeo} castShadow>
        <meshStandardMaterial color={color} roughness={0.35} metalness={0.18} />
      </mesh>
      <mesh position={[headPos.x, headPos.y, headPos.z]} quaternion={headQuat} castShadow>
        <coneGeometry args={[headRadius, headLength, 14]} />
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.22} />
      </mesh>
    </group>
  );
};

/**
 * Smoothly gliding 3D pointer pill with downward indicator cone.
 */
export const GlidingPointer3D: React.FC<{
  label: string;
  targetX: number;
  targetY: number;
  targetZ?: number;
  color?: string;
  reducedMotion?: boolean;
  pointUp?: boolean;
}> = ({ label, targetX, targetY, targetZ = 0, color = '#2563eb', reducedMotion, pointUp = false }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (reducedMotion) {
      groupRef.current.position.set(targetX, targetY, targetZ);
    } else {
      const t = 1 - Math.exp(-10 * delta);
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, t);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, t);
      groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, targetZ, t);
    }
  });

  const width = Math.max(0.85, label.length * 0.14 + 0.35);

  return (
    <group ref={groupRef} position={[targetX, targetY, targetZ]}>
      <RoundedBox args={[width, 0.36, 0.24]} radius={0.1} smoothness={4} castShadow>
        <meshStandardMaterial color={color} roughness={0.3} metalness={0.1} />
      </RoundedBox>
      <Text position={[0, 0, 0.14]} fontSize={0.17} color="#ffffff" anchorX="center" anchorY="middle">
        {label}
      </Text>
      <mesh
        position={[0, pointUp ? 0.28 : -0.28, 0]}
        rotation={[0, 0, pointUp ? 0 : Math.PI]}
        castShadow
      >
        <coneGeometry args={[0.08, 0.2, 12]} />
        <meshStandardMaterial color={color} roughness={0.3} />
      </mesh>
    </group>
  );
};
