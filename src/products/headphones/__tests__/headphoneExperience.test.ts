import { describe, expect, it } from 'vitest';
import * as THREE from 'three';
import { HybridAnimationController } from '../../../engine/core/HybridAnimationController';
import {
  detectQualityTier,
  getQualityProfile,
} from '../../../engine/performance/AdaptiveQualityManager';
import {
  DEFAULT_CUSTOMIZATION,
  HEADPHONE_COLOR_VARIANTS,
  HEADPHONE_SCENE_RANGES,
} from '../headphone.config';
import { computeHeadphoneScenePose } from '../HeadphoneCamera';
import {
  createHeadphoneMaterials,
  updateHeadphoneMaterials,
} from '../HeadphoneMaterials';
import {
  bindGlbNamedComponents,
  findComponentIdFromObject,
} from '../HeadphoneModel';

describe('HybridAnimationController & 7-Scene Timeline', () => {
  it('resolves all 7 scenes across 0.00 - 1.00', () => {
    const controller = new HybridAnimationController(HEADPHONE_SCENE_RANGES);

    const probes: Array<[number, string, 'cinematic' | 'interactive']> = [
      [0.05, 'hero', 'cinematic'],
      [0.18, 'rotation-360', 'cinematic'],
      [0.32, 'ear-cushions', 'cinematic'],
      [0.45, 'headband', 'cinematic'],
      [0.6, 'exploded', 'cinematic'],
      [0.75, 'reassembly', 'cinematic'],
      [0.9, 'interactive-studio', 'interactive'],
    ];

    for (const [progress, expectedId, expectedMode] of probes) {
      controller.setScrollProgress(progress);
      const state = controller.getState();
      expect(state.activeSceneId).toBe(expectedId);
      expect(state.mode).toBe(expectedMode);
    }
  });

  it('supports reverse scrolling and transfers control cleanly back to cinematic', () => {
    const controller = new HybridAnimationController(HEADPHONE_SCENE_RANGES);
    controller.setScrollProgress(0.92);
    expect(controller.getState().mode).toBe('interactive');

    controller.setScrollProgress(0.55);
    expect(controller.getState().activeSceneId).toBe('exploded');
    expect(controller.getState().mode).toBe('cinematic');
  });

  it('supports reduced-motion preference', () => {
    const controller = new HybridAnimationController(HEADPHONE_SCENE_RANGES);
    controller.setReducedMotion(true);
    expect(controller.getState().isReducedMotion).toBe(true);
  });
});

describe('HeadphoneCamera, Exploded View & Reassembly', () => {
  it('expands exploded view in scene 05 and reassembles in scene 06', () => {
    const explodedStart = computeHeadphoneScenePose('exploded', 0, 'desktop', false);
    const explodedEnd = computeHeadphoneScenePose('exploded', 1, 'desktop', false);
    expect(explodedStart.explodeProgress).toBe(0);
    expect(explodedEnd.explodeProgress).toBe(1);

    const reassemblyEnd = computeHeadphoneScenePose('reassembly', 1, 'desktop', false);
    expect(reassemblyEnd.explodeProgress).toBe(0);
  });

  it('supports manual exploded toggle in interactive studio', () => {
    const assembled = computeHeadphoneScenePose('interactive-studio', 0.5, 'desktop', false);
    const exploded = computeHeadphoneScenePose('interactive-studio', 0.5, 'desktop', true);
    expect(assembled.explodeProgress).toBe(0);
    expect(exploded.explodeProgress).toBe(1);
  });
});

describe('HeadphoneMaterials & Component Highlighting', () => {
  it('updates actual Three.js PBR material colors and highlights components', () => {
    const materials = createHeadphoneMaterials(DEFAULT_CUSTOMIZATION);
    expect(materials.outerHousing.color.getHexString()).toBe(
      HEADPHONE_COLOR_VARIANTS['midnight-black'].hex.slice(1).toLowerCase()
    );

    updateHeadphoneMaterials(
      materials,
      { ...DEFAULT_CUSTOMIZATION, housingColor: 'deep-blue' },
      'LeftEarCushion'
    );

    expect(materials.outerHousing.color.getHexString()).toBe(
      HEADPHONE_COLOR_VARIANTS['deep-blue'].hex.slice(1).toLowerCase()
    );
    expect(materials.earCushion.emissiveIntensity).toBeGreaterThan(0);
    expect(materials.outerHousing.emissiveIntensity).toBe(0);

    materials.dispose();
  });
});

describe('AdaptiveQualityManager', () => {
  it('selects appropriate quality profiles for desktop, tablet, and mobile', () => {
    expect(detectQualityTier(1440)).toBe('desktop');
    expect(detectQualityTier(900)).toBe('tablet');
    expect(detectQualityTier(390)).toBe('mobile');

    expect(getQualityProfile('desktop').enableShadows).toBe(true);
    expect(getQualityProfile('mobile').enableShadows).toBe(false);
  });
});

describe('GLB Named-Mesh Binding', () => {
  it('binds named GLB components, preserves transforms, and resolves ancestor IDs', () => {
    const materials = createHeadphoneMaterials(DEFAULT_CUSTOMIZATION);
    const root = new THREE.Group();

    const headbandGroup = new THREE.Group();
    headbandGroup.name = 'Headband';
    headbandGroup.position.set(0, 0.5, 0);
    const headbandMesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1));
    headbandGroup.add(headbandMesh);

    const cushionMesh = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1));
    cushionMesh.name = 'LeftEarCushion';
    cushionMesh.position.set(-0.6, -0.2, 0);

    root.add(headbandGroup, cushionMesh);

    const { refs, originals } = bindGlbNamedComponents(root, materials);
    expect(refs.Headband).toBe(headbandGroup);
    expect(refs.LeftEarCushion).toBe(cushionMesh);
    expect(originals.Headband?.y).toBe(0.5);
    expect(originals.LeftEarCushion?.x).toBe(-0.6);
    expect(headbandMesh.material).toBe(materials.headbandFrame);
    expect(cushionMesh.material).toBe(materials.earCushion);
    expect(findComponentIdFromObject(headbandMesh)).toBe('Headband');

    materials.dispose();
  });
});
