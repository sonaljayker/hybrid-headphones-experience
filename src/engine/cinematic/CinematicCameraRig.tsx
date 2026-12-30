import React, { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import type { ControlMode } from '../core/HybridAnimationController';

export interface CameraKeyframe {
  position: [number, number, number];
  target: [number, number, number];
  fov?: number;
}

interface CinematicCameraRigProps {
  mode: ControlMode;
  targetKeyframe: CameraKeyframe;
  isReducedMotion: boolean;
  resetSignal: number;
  defaultInteractiveKeyframe: CameraKeyframe;
}

const tempPos = new THREE.Vector3();
const tempTarget = new THREE.Vector3();

/**
 * Hybrid Camera Rig:
 * - In 'cinematic' mode, smoothly lerps camera position, target, and FOV to GSAP/timeline keyframes.
 * - In 'interactive' mode, yields full transform ownership to OrbitControls (mouse + touch).
 * - Never updates camera position from cinematic logic while OrbitControls owns it.
 */
export const CinematicCameraRig: React.FC<CinematicCameraRigProps> = ({
  mode,
  targetKeyframe,
  isReducedMotion,
  resetSignal,
  defaultInteractiveKeyframe,
}) => {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const currentTargetRef = useRef(new THREE.Vector3(...targetKeyframe.target));
  const prevModeRef = useRef<ControlMode>(mode);

  // Sync OrbitControls target when entering interactive mode
  useEffect(() => {
    if (mode === 'interactive' && prevModeRef.current === 'cinematic' && controlsRef.current) {
      controlsRef.current.target.copy(currentTargetRef.current);
      controlsRef.current.update();
    }
    prevModeRef.current = mode;
  }, [mode]);

  // Handle explicit camera reset inside Interactive 3D Studio
  useEffect(() => {
    if (resetSignal === 0) return;
    camera.position.set(...defaultInteractiveKeyframe.position);
    if (controlsRef.current) {
      controlsRef.current.target.set(...defaultInteractiveKeyframe.target);
      controlsRef.current.update();
    }
  }, [resetSignal, camera, defaultInteractiveKeyframe]);

  useFrame((_, delta) => {
    if (mode === 'interactive') {
      // OrbitControls owns the camera in interactive mode
      return;
    }

    const alpha = isReducedMotion ? 1 : 1 - Math.exp(-delta * 6.5);
    tempPos.set(...targetKeyframe.position);
    tempTarget.set(...targetKeyframe.target);

    camera.position.lerp(tempPos, alpha);
    currentTargetRef.current.lerp(tempTarget, alpha);
    camera.lookAt(currentTargetRef.current);

    if (
      targetKeyframe.fov &&
      camera instanceof THREE.PerspectiveCamera &&
      Math.abs(camera.fov - targetKeyframe.fov) > 0.05
    ) {
      camera.fov = THREE.MathUtils.lerp(camera.fov, targetKeyframe.fov, alpha);
      camera.updateProjectionMatrix();
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enabled={mode === 'interactive'}
      enableDamping
      dampingFactor={0.06}
      enablePan={false}
      minDistance={1.9}
      maxDistance={6.2}
      minPolarAngle={Math.PI * 0.15}
      maxPolarAngle={Math.PI * 0.85}
      rotateSpeed={0.8}
      zoomSpeed={0.85}
    />
  );
};
