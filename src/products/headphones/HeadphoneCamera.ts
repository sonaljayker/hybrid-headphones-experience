import type { CameraKeyframe } from '../../engine/cinematic/CinematicCameraRig';
import type { QualityTier } from '../../engine/performance/AdaptiveQualityManager';

export interface HeadphoneScenePose {
  camera: CameraKeyframe;
  modelRotationY: number;
  modelRotationX: number;
  explodeProgress: number;
  heroRevealProgress: number;
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpTuple3(
  a: [number, number, number],
  b: [number, number, number],
  t: number
): [number, number, number] {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
}

export function getDefaultInteractiveKeyframe(qualityTier: QualityTier): CameraKeyframe {
  const zDist = qualityTier === 'mobile' ? 4.3 : qualityTier === 'tablet' ? 3.8 : 3.35;
  return {
    position: [1.35, 0.45, zDist],
    target: [0, 0.05, 0],
    fov: 38,
  };
}

/**
 * Computes the deterministic camera + model pose for any of the 7 scenes.
 */
export function computeHeadphoneScenePose(
  activeSceneId: string,
  sceneProgress: number,
  qualityTier: QualityTier,
  manualExplode: boolean
): HeadphoneScenePose {
  const zScale = qualityTier === 'mobile' ? 1.28 : qualityTier === 'tablet' ? 1.12 : 1.0;

  switch (activeSceneId) {
    // Scene 01: Cinematic Hero (0.00 - 0.10)
    case 'hero': {
      return {
        camera: {
          position: lerpTuple3([0, 0.25, 4.4 * zScale], [0.55, 0.18, 3.45 * zScale], sceneProgress),
          target: [0, 0.05, 0],
          fov: lerp(42, 36, sceneProgress),
        },
        modelRotationY: lerp(-0.55, 0.25, sceneProgress),
        modelRotationX: lerp(0.12, 0.02, sceneProgress),
        explodeProgress: 0,
        heroRevealProgress: Math.min(1, sceneProgress * 1.4),
      };
    }

    // Scene 02: 360° Product Exploration (0.10 - 0.25)
    case 'rotation-360': {
      return {
        camera: {
          position: [0.35, 0.2, 3.4 * zScale],
          target: [0, 0.05, 0],
          fov: 36,
        },
        modelRotationY: 0.25 + sceneProgress * Math.PI * 2,
        modelRotationX: Math.sin(sceneProgress * Math.PI) * 0.12,
        explodeProgress: 0,
        heroRevealProgress: 1,
      };
    }

    // Scene 03: Ear Cushion Technology (0.25 - 0.40)
    case 'ear-cushions': {
      const zoomIn = Math.sin(Math.min(1, sceneProgress * 1.15) * Math.PI * 0.5);
      return {
        camera: {
          position: lerpTuple3(
            [0.35, 0.2, 3.4 * zScale],
            [-1.35, -0.22, 1.85 * zScale],
            zoomIn
          ),
          target: lerpTuple3([0, 0.05, 0], [-0.52, -0.24, 0.05], zoomIn),
          fov: lerp(36, 31, zoomIn),
        },
        modelRotationY: lerp(0.25, 0.65, zoomIn),
        modelRotationX: lerp(0, -0.06, zoomIn),
        explodeProgress: 0,
        heroRevealProgress: 1,
      };
    }

    // Scene 04: Headband Engineering (0.40 - 0.50)
    case 'headband': {
      return {
        camera: {
          position: lerpTuple3(
            [-1.35, -0.22, 1.85 * zScale],
            [0.75, 1.15, 2.25 * zScale],
            sceneProgress
          ),
          target: lerpTuple3([-0.52, -0.24, 0.05], [0, 0.72, 0], sceneProgress),
          fov: 34,
        },
        modelRotationY: lerp(0.65, -0.35, sceneProgress),
        modelRotationX: lerp(-0.06, 0.14, sceneProgress),
        explodeProgress: 0,
        heroRevealProgress: 1,
      };
    }

    // Scene 05: Exploded View (0.50 - 0.70)
    case 'exploded': {
      const explode = Math.min(1, sceneProgress * 1.25);
      return {
        camera: {
          position: lerpTuple3(
            [0.75, 1.15, 2.25 * zScale],
            [1.65, 0.55, 4.15 * zScale],
            Math.min(1, sceneProgress * 1.3)
          ),
          target: [0, 0.08, 0],
          fov: 38,
        },
        modelRotationY: lerp(-0.35, 0.42, sceneProgress),
        modelRotationX: lerp(0.14, 0.04, sceneProgress),
        explodeProgress: explode,
        heroRevealProgress: 1,
      };
    }

    // Scene 06: Reassembly (0.70 - 0.82)
    case 'reassembly': {
      const reassemble = 1 - Math.min(1, sceneProgress * 1.15);
      return {
        camera: {
          position: lerpTuple3(
            [1.65, 0.55, 4.15 * zScale],
            getDefaultInteractiveKeyframe(qualityTier).position,
            sceneProgress
          ),
          target: [0, 0.05, 0],
          fov: 38,
        },
        modelRotationY: lerp(0.42, 0.0, sceneProgress),
        modelRotationX: lerp(0.04, 0.0, sceneProgress),
        explodeProgress: Math.max(0, reassemble),
        heroRevealProgress: 1,
      };
    }

    // Scene 07: Interactive 3D Studio (0.82 - 1.00)
    case 'interactive-studio':
    default: {
      return {
        camera: getDefaultInteractiveKeyframe(qualityTier),
        modelRotationY: 0,
        modelRotationX: 0,
        explodeProgress: manualExplode ? 1 : 0,
        heroRevealProgress: 1,
      };
    }
  }
}
