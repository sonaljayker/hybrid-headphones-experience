import * as THREE from 'three';

export type QualityTier = 'desktop' | 'tablet' | 'mobile';

export interface QualityProfile {
  tier: QualityTier;
  dpr: [number, number];
  geometrySegments: number;
  enableShadows: boolean;
}

export function detectQualityTier(viewportWidth?: number): QualityTier {
  const width =
    viewportWidth ?? (typeof window !== 'undefined' ? window.innerWidth : 1440);
  if (width < 768) return 'mobile';
  if (width < 1180) return 'tablet';
  return 'desktop';
}

export function getQualityProfile(tier: QualityTier): QualityProfile {
  switch (tier) {
    case 'mobile':
      return {
        tier: 'mobile',
        dpr: [1, 1.35],
        geometrySegments: 24,
        enableShadows: false,
      };
    case 'tablet':
      return {
        tier: 'tablet',
        dpr: [1, 1.75],
        geometrySegments: 36,
        enableShadows: false,
      };
    case 'desktop':
    default:
      return {
        tier: 'desktop',
        dpr: [1, 2],
        geometrySegments: 56,
        enableShadows: true,
      };
  }
}

/**
 * Disposes all geometries and materials inside a Three.js Object3D subtree.
 */
export function disposeObject3D(root: THREE.Object3D | null): void {
  if (!root) return;
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.geometry?.dispose();
      const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
      materials.forEach((mat) => {
        if (!mat) return;
        Object.values(mat).forEach((val) => {
          if (val && typeof val === 'object' && 'dispose' in val && typeof val.dispose === 'function') {
            val.dispose();
          }
        });
        mat.dispose();
      });
    }
  });
}
