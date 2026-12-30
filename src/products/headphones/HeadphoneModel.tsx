import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useFrame, type ThreeEvent } from '@react-three/fiber';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import {
  HEADPHONE_COMPONENTS,
  type HeadphoneComponentId,
  type HeadphoneCustomization,
} from './headphone.config';
import {
  createHeadphoneMaterials,
  updateHeadphoneMaterials,
  type HeadphoneMaterialSet,
} from './HeadphoneMaterials';
import { disposeObject3D, type QualityTier } from '../../engine/performance/AdaptiveQualityManager';

export const HEADPHONE_GLB_PATH = '/assets/headphones/models/headphones.glb';

const VALID_COMPONENT_IDS = new Set<string>(Object.keys(HEADPHONE_COMPONENTS));

function resolveMaterialForComponent(
  id: HeadphoneComponentId,
  materials: HeadphoneMaterialSet
): THREE.Material {
  switch (id) {
    case 'Headband':
      return materials.headbandFrame;
    case 'HeadbandCushion':
      return materials.headbandCushion;
    case 'AdjustmentArms':
      return materials.adjustmentArms;
    case 'LeftEarCup':
    case 'RightEarCup':
      return materials.earCupBody;
    case 'LeftOuterHousing':
    case 'RightOuterHousing':
      return materials.outerHousing;
    case 'LeftEarCushion':
    case 'RightEarCushion':
      return materials.earCushion;
    case 'LeftSpeakerDriver':
    case 'RightSpeakerDriver':
      return materials.speakerDriver;
    case 'ControlButtons':
      return materials.controlButtons;
  }
}

/**
 * Traverses a loaded GLB scene, binds named component groups/meshes,
 * preserves their original transforms, and assigns live PBR materials.
 */
export function bindGlbNamedComponents(
  root: THREE.Object3D,
  materials: HeadphoneMaterialSet
): {
  refs: Partial<Record<HeadphoneComponentId, THREE.Object3D>>;
  originals: Partial<Record<HeadphoneComponentId, THREE.Vector3>>;
} {
  const refs: Partial<Record<HeadphoneComponentId, THREE.Object3D>> = {};
  const originals: Partial<Record<HeadphoneComponentId, THREE.Vector3>> = {};

  root.traverse((obj) => {
    if (!VALID_COMPONENT_IDS.has(obj.name)) return;
    const id = obj.name as HeadphoneComponentId;
    refs[id] = obj;
    originals[id] = obj.position.clone();
    const mat = resolveMaterialForComponent(id, materials);

    obj.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        child.material = mat;
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  });

  return { refs, originals };
}

export function findComponentIdFromObject(obj: THREE.Object3D | null): HeadphoneComponentId | null {
  let curr: THREE.Object3D | null = obj;
  while (curr) {
    if (VALID_COMPONENT_IDS.has(curr.name)) {
      return curr.name as HeadphoneComponentId;
    }
    curr = curr.parent;
  }
  return null;
}

interface HeadphoneModelProps {
  customization: HeadphoneCustomization;
  targetRotationY: number;
  targetRotationX: number;
  explodeProgress: number;
  highlightedComponent: HeadphoneComponentId | null;
  onSelectComponent: (id: HeadphoneComponentId) => void;
  onHoverComponent: (id: HeadphoneComponentId | null) => void;
  onAssetModeChange?: (isProceduralFallback: boolean) => void;
  qualityTier: QualityTier;
  isReducedMotion: boolean;
}

/**
 * Modular Over-Ear Headphone 3D Model.
 * Attempts to load /assets/headphones/models/headphones.glb first and binds its named meshes.
 * When unavailable, renders a clearly identified procedural placeholder model
 * with separate named meshes for every component and preserved transforms.
 */
export const HeadphoneModel: React.FC<HeadphoneModelProps> = ({
  customization,
  targetRotationY,
  targetRotationX,
  explodeProgress,
  highlightedComponent,
  onSelectComponent,
  onHoverComponent,
  onAssetModeChange,
  qualityTier,
  isReducedMotion,
}) => {
  const rootRef = useRef<THREE.Group>(null);
  const currentExplodeRef = useRef(0);
  const [glbScene, setGlbScene] = useState<THREE.Group | null>(null);

  const componentRefs = useRef<Partial<Record<HeadphoneComponentId, THREE.Object3D | null>>>({});
  const originalPositions = useRef<Partial<Record<HeadphoneComponentId, THREE.Vector3>>>({});

  const materials = useMemo(() => createHeadphoneMaterials(customization), []);

  useEffect(() => {
    updateHeadphoneMaterials(materials, customization, highlightedComponent);
  }, [materials, customization, highlightedComponent]);

  useEffect(() => {
    return () => {
      materials.dispose();
      disposeObject3D(rootRef.current);
    };
  }, [materials]);

  useEffect(() => {
    let cancelled = false;
    const loader = new GLTFLoader();

    fetch(HEADPHONE_GLB_PATH, { method: 'HEAD' })
      .then((res) => {
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || contentType.includes('text/html')) {
          throw new Error('GLB asset not found');
        }
        return new Promise<THREE.Group>((resolve, reject) => {
          loader.load(
            HEADPHONE_GLB_PATH,
            (gltf) => resolve(gltf.scene),
            undefined,
            (err) => reject(err)
          );
        });
      })
      .then((loadedScene) => {
        if (cancelled) return;
        const bound = bindGlbNamedComponents(loadedScene, materials);
        componentRefs.current = bound.refs;
        originalPositions.current = bound.originals;
        setGlbScene(loadedScene);
        onAssetModeChange?.(false);
      })
      .catch(() => {
        if (cancelled) return;
        setGlbScene(null);
        onAssetModeChange?.(true);
      });

    return () => {
      cancelled = true;
    };
  }, [materials, onAssetModeChange]);

  const segments = qualityTier === 'mobile' ? 24 : qualityTier === 'tablet' ? 36 : 56;

  useFrame((_, delta) => {
    const alpha = isReducedMotion ? 1 : 1 - Math.exp(-delta * 7);

    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotationY,
        alpha
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotationX,
        alpha
      );
    }

    currentExplodeRef.current = THREE.MathUtils.lerp(
      currentExplodeRef.current,
      explodeProgress,
      alpha
    );

    const t = currentExplodeRef.current;

    (Object.keys(HEADPHONE_COMPONENTS) as HeadphoneComponentId[]).forEach((id) => {
      const group = componentRefs.current[id];
      if (!group) return;
      if (!originalPositions.current[id]) {
        originalPositions.current[id] = group.position.clone();
      }
      const orig = originalPositions.current[id]!;
      const offset = HEADPHONE_COMPONENTS[id].explodeOffset;
      group.position.set(
        orig.x + offset[0] * t,
        orig.y + offset[1] * t,
        orig.z + offset[2] * t
      );
    });
  });

  const bindComponent = (id: HeadphoneComponentId) => ({
    ref: (el: THREE.Group | null) => {
      componentRefs.current[id] = el;
    },
    name: id,
    onClick: (e: ThreeEvent<MouseEvent>) => {
      e.stopPropagation();
      onSelectComponent(id);
    },
    onPointerOver: (e: ThreeEvent<PointerEvent>) => {
      e.stopPropagation();
      onHoverComponent(id);
      document.body.style.cursor = 'pointer';
    },
    onPointerOut: () => {
      onHoverComponent(null);
      document.body.style.cursor = 'auto';
    },
  });

  if (glbScene) {
    return (
      <group
        ref={rootRef}
        name="HeadphoneRoot"
        onClick={(e: ThreeEvent<MouseEvent>) => {
          const id = findComponentIdFromObject(e.object);
          if (id) {
            e.stopPropagation();
            onSelectComponent(id);
          }
        }}
        onPointerOver={(e: ThreeEvent<PointerEvent>) => {
          const id = findComponentIdFromObject(e.object);
          if (id) {
            e.stopPropagation();
            onHoverComponent(id);
            document.body.style.cursor = 'pointer';
          }
        }}
        onPointerOut={() => {
          onHoverComponent(null);
          document.body.style.cursor = 'auto';
        }}
      >
        <primitive object={glbScene} />
      </group>
    );
  }

  return (
    <group ref={rootRef} name="HeadphoneProceduralPlaceholder" position={[0, -0.05, 0]}>
      {/* Headband Stainless Arch */}
      <group {...bindComponent('Headband')} position={[0, 0.45, 0]}>
        <mesh material={materials.headbandFrame} castShadow>
          <torusGeometry args={[0.78, 0.036, Math.max(12, Math.floor(segments / 2)), segments, Math.PI]} />
        </mesh>
      </group>

      {/* Headband Canopy Cushion */}
      <group {...bindComponent('HeadbandCushion')} position={[0, 0.42, 0]}>
        <mesh material={materials.headbandCushion} castShadow>
          <torusGeometry
            args={[0.71, 0.048, Math.max(12, Math.floor(segments / 2)), segments, Math.PI * 0.86]}
          />
        </mesh>
      </group>

      {/* Telescoping Adjustment Arms + Slider Collars */}
      <group {...bindComponent('AdjustmentArms')} position={[0, 0.16, 0]}>
        {/* Left & right stems */}
        <mesh position={[-0.78, 0.1, 0]} material={materials.adjustmentArms} castShadow>
          <cylinderGeometry args={[0.022, 0.022, 0.46, 20]} />
        </mesh>
        <mesh position={[0.78, 0.1, 0]} material={materials.adjustmentArms} castShadow>
          <cylinderGeometry args={[0.022, 0.022, 0.46, 20]} />
        </mesh>
        {/* Slider collars */}
        <mesh position={[-0.78, 0.28, 0]} material={materials.earCupBody}>
          <cylinderGeometry args={[0.034, 0.034, 0.06, 20]} />
        </mesh>
        <mesh position={[0.78, 0.28, 0]} material={materials.earCupBody}>
          <cylinderGeometry args={[0.034, 0.034, 0.06, 20]} />
        </mesh>
        {/* Left & right yokes */}
        <mesh position={[-0.78, -0.14, 0]} rotation={[0, 0, Math.PI / 2]} material={materials.adjustmentArms}>
          <torusGeometry args={[0.16, 0.016, 12, 28, Math.PI]} />
        </mesh>
        <mesh position={[0.78, -0.14, 0]} rotation={[0, 0, -Math.PI / 2]} material={materials.adjustmentArms}>
          <torusGeometry args={[0.16, 0.016, 12, 28, Math.PI]} />
        </mesh>
      </group>

      {/* Left Ear Cup Inner Chamber */}
      <group {...bindComponent('LeftEarCup')} position={[-0.73, -0.22, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} scale={[1.22, 1, 0.94]} material={materials.earCupBody} castShadow>
          <cylinderGeometry args={[0.36, 0.36, 0.14, segments]} />
        </mesh>
      </group>

      {/* Right Ear Cup Inner Chamber */}
      <group {...bindComponent('RightEarCup')} position={[0.73, -0.22, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} scale={[1.22, 1, 0.94]} material={materials.earCupBody} castShadow>
          <cylinderGeometry args={[0.36, 0.36, 0.14, segments]} />
        </mesh>
      </group>

      {/* Left Outer Anodized Housing + Chamfered Metallic Ring */}
      <group {...bindComponent('LeftOuterHousing')} position={[-0.81, -0.22, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} scale={[1.22, 1, 0.94]} material={materials.outerHousing} castShadow>
          <cylinderGeometry args={[0.37, 0.35, 0.1, segments]} />
        </mesh>
        <mesh position={[0.045, 0, 0]} rotation={[0, Math.PI / 2, 0]} scale={[0.94, 1.22, 1]} material={materials.adjustmentArms}>
          <torusGeometry args={[0.355, 0.01, 12, segments]} />
        </mesh>
        <mesh position={[-0.055, 0, 0]} rotation={[0, -Math.PI / 2, 0]} scale={[0.94, 1.22, 0.22]} material={materials.outerHousing}>
          <sphereGeometry args={[0.35, segments, 24, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        </mesh>
      </group>

      {/* Right Outer Anodized Housing + Chamfered Metallic Ring */}
      <group {...bindComponent('RightOuterHousing')} position={[0.81, -0.22, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} scale={[1.22, 1, 0.94]} material={materials.outerHousing} castShadow>
          <cylinderGeometry args={[0.35, 0.37, 0.1, segments]} />
        </mesh>
        <mesh position={[-0.045, 0, 0]} rotation={[0, Math.PI / 2, 0]} scale={[0.94, 1.22, 1]} material={materials.adjustmentArms}>
          <torusGeometry args={[0.355, 0.01, 12, segments]} />
        </mesh>
        <mesh position={[0.055, 0, 0]} rotation={[0, Math.PI / 2, 0]} scale={[0.94, 1.22, 0.22]} material={materials.outerHousing}>
          <sphereGeometry args={[0.35, segments, 24, 0, Math.PI * 2, 0, Math.PI * 0.5]} />
        </mesh>
      </group>

      {/* Left Ear Cushion + Inner Acoustic Mesh Ring */}
      <group {...bindComponent('LeftEarCushion')} position={[-0.61, -0.22, 0]}>
        <mesh rotation={[0, Math.PI / 2, 0]} scale={[0.92, 1.22, 1.15]} material={materials.earCushion} castShadow>
          <torusGeometry args={[0.28, 0.105, Math.max(16, Math.floor(segments / 2)), segments]} />
        </mesh>
        <mesh position={[-0.03, 0, 0]} rotation={[0, Math.PI / 2, 0]} scale={[0.92, 1.22, 1]} material={materials.earCupBody}>
          <torusGeometry args={[0.21, 0.012, 10, segments]} />
        </mesh>
      </group>

      {/* Right Ear Cushion + Inner Acoustic Mesh Ring */}
      <group {...bindComponent('RightEarCushion')} position={[0.61, -0.22, 0]}>
        <mesh rotation={[0, Math.PI / 2, 0]} scale={[0.92, 1.22, 1.15]} material={materials.earCushion} castShadow>
          <torusGeometry args={[0.28, 0.105, Math.max(16, Math.floor(segments / 2)), segments]} />
        </mesh>
        <mesh position={[0.03, 0, 0]} rotation={[0, Math.PI / 2, 0]} scale={[0.92, 1.22, 1]} material={materials.earCupBody}>
          <torusGeometry args={[0.21, 0.012, 10, segments]} />
        </mesh>
      </group>

      {/* Left Speaker Driver (Illustrative Internal Transducer + Baffle Ring + Dust Cap) */}
      <group {...bindComponent('LeftSpeakerDriver')} position={[-0.68, -0.22, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={materials.speakerDriver}>
          <cylinderGeometry args={[0.22, 0.22, 0.04, 32]} />
        </mesh>
        <mesh position={[0.02, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={materials.adjustmentArms}>
          <torusGeometry args={[0.19, 0.012, 12, 32]} />
        </mesh>
        <mesh position={[0.025, 0, 0]} rotation={[0, 0, -Math.PI / 2]} material={materials.speakerCone}>
          <coneGeometry args={[0.16, 0.05, 32]} />
        </mesh>
        <mesh position={[0.045, 0, 0]} material={materials.speakerDriver}>
          <sphereGeometry args={[0.048, 20, 16]} />
        </mesh>
      </group>

      {/* Right Speaker Driver (Illustrative Internal Transducer + Baffle Ring + Dust Cap) */}
      <group {...bindComponent('RightSpeakerDriver')} position={[0.68, -0.22, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]} material={materials.speakerDriver}>
          <cylinderGeometry args={[0.22, 0.22, 0.04, 32]} />
        </mesh>
        <mesh position={[-0.02, 0, 0]} rotation={[0, Math.PI / 2, 0]} material={materials.adjustmentArms}>
          <torusGeometry args={[0.19, 0.012, 12, 32]} />
        </mesh>
        <mesh position={[-0.025, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={materials.speakerCone}>
          <coneGeometry args={[0.16, 0.05, 32]} />
        </mesh>
        <mesh position={[-0.045, 0, 0]} material={materials.speakerDriver}>
          <sphereGeometry args={[0.048, 20, 16]} />
        </mesh>
      </group>

      {/* Tactile Control Buttons (Rotary Crown + Mode Button on Right Ear Cup) */}
      <group {...bindComponent('ControlButtons')} position={[0.84, 0.12, -0.14]}>
        <mesh rotation={[0, 0, -0.25]} material={materials.controlButtons}>
          <cylinderGeometry args={[0.042, 0.042, 0.05, 24]} />
        </mesh>
        <mesh position={[0.01, -0.04, 0.16]} rotation={[0.4, 0, -0.2]} material={materials.controlButtons}>
          <boxGeometry args={[0.032, 0.022, 0.055]} />
        </mesh>
      </group>
    </group>
  );
};
