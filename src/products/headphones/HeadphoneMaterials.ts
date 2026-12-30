import * as THREE from 'three';
import {
  ACCENT_MATERIAL_VARIANTS,
  CUSHION_COLOR_VARIANTS,
  HEADBAND_MATERIAL_VARIANTS,
  HEADPHONE_COLOR_VARIANTS,
  type HeadphoneComponentId,
  type HeadphoneCustomization,
} from './headphone.config';

export interface HeadphoneMaterialSet {
  outerHousing: THREE.MeshPhysicalMaterial;
  earCupBody: THREE.MeshStandardMaterial;
  earCushion: THREE.MeshPhysicalMaterial;
  headbandFrame: THREE.MeshStandardMaterial;
  headbandCushion: THREE.MeshPhysicalMaterial;
  adjustmentArms: THREE.MeshStandardMaterial;
  speakerDriver: THREE.MeshStandardMaterial;
  speakerCone: THREE.MeshStandardMaterial;
  controlButtons: THREE.MeshStandardMaterial;
  dispose: () => void;
}

/**
 * Creates a dedicated set of PBR materials for the modular headphone components.
 * Stored separately from the 3D geometry component so materials update cleanly.
 */
export function createHeadphoneMaterials(
  customization: HeadphoneCustomization
): HeadphoneMaterialSet {
  const housing = HEADPHONE_COLOR_VARIANTS[customization.housingColor];
  const cushion = CUSHION_COLOR_VARIANTS[customization.cushionColor];
  const headband = HEADBAND_MATERIAL_VARIANTS[customization.headbandMaterial];
  const accent = ACCENT_MATERIAL_VARIANTS[customization.accentMaterial];

  const outerHousing = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(housing.hex),
    metalness: housing.metalness,
    roughness: housing.roughness,
    clearcoat: housing.clearcoat,
    clearcoatRoughness: 0.18,
  });

  const earCupBody = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#13151a'),
    metalness: 0.55,
    roughness: 0.38,
  });

  const earCushion = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(cushion.hex),
    metalness: 0.04,
    roughness: cushion.roughness,
    sheen: 0.65,
    sheenRoughness: 0.75,
    sheenColor: new THREE.Color('#ffffff'),
  });

  const headbandFrame = new THREE.MeshStandardMaterial({
    color: new THREE.Color(accent.hex),
    metalness: accent.metalness,
    roughness: accent.roughness,
  });

  const headbandCushion = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color(cushion.hex),
    metalness: headband.metalness,
    roughness: headband.roughness,
    sheen: headband.sheen,
    sheenColor: new THREE.Color('#d0d5e0'),
  });

  const adjustmentArms = new THREE.MeshStandardMaterial({
    color: new THREE.Color(accent.hex),
    metalness: 0.94,
    roughness: 0.18,
  });

  const speakerDriver = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#20242d'),
    metalness: 0.85,
    roughness: 0.25,
  });

  const speakerCone = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#b69c6d'),
    metalness: 0.65,
    roughness: 0.32,
  });

  const controlButtons = new THREE.MeshStandardMaterial({
    color: new THREE.Color(accent.hex),
    metalness: 0.95,
    roughness: 0.15,
  });

  const allMaterials = [
    outerHousing,
    earCupBody,
    earCushion,
    headbandFrame,
    headbandCushion,
    adjustmentArms,
    speakerDriver,
    speakerCone,
    controlButtons,
  ];

  return {
    outerHousing,
    earCupBody,
    earCushion,
    headbandFrame,
    headbandCushion,
    adjustmentArms,
    speakerDriver,
    speakerCone,
    controlButtons,
    dispose: () => {
      allMaterials.forEach((m) => m.dispose());
    },
  };
}

/**
 * Updates existing material instances in-place when customization changes,
 * avoiding unnecessary GPU shader recompilation or mesh remounts.
 */
export function updateHeadphoneMaterials(
  materials: HeadphoneMaterialSet,
  customization: HeadphoneCustomization,
  highlightedComponent: HeadphoneComponentId | null
): void {
  const housing = HEADPHONE_COLOR_VARIANTS[customization.housingColor];
  const cushion = CUSHION_COLOR_VARIANTS[customization.cushionColor];
  const headband = HEADBAND_MATERIAL_VARIANTS[customization.headbandMaterial];
  const accent = ACCENT_MATERIAL_VARIANTS[customization.accentMaterial];

  materials.outerHousing.color.set(housing.hex);
  materials.outerHousing.metalness = housing.metalness;
  materials.outerHousing.roughness = housing.roughness;
  materials.outerHousing.clearcoat = housing.clearcoat;

  materials.earCushion.color.set(cushion.hex);
  materials.earCushion.roughness = cushion.roughness;

  materials.headbandFrame.color.set(accent.hex);
  materials.headbandFrame.metalness = accent.metalness;
  materials.headbandFrame.roughness = accent.roughness;

  materials.headbandCushion.color.set(cushion.hex);
  materials.headbandCushion.metalness = headband.metalness;
  materials.headbandCushion.roughness = headband.roughness;
  materials.headbandCushion.sheen = headband.sheen;

  materials.adjustmentArms.color.set(accent.hex);
  materials.controlButtons.color.set(accent.hex);

  // Reset emissive highlights
  const resetEmissive = (mat: THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial) => {
    mat.emissive.set('#000000');
    mat.emissiveIntensity = 0;
  };

  resetEmissive(materials.outerHousing);
  resetEmissive(materials.earCupBody);
  resetEmissive(materials.earCushion);
  resetEmissive(materials.headbandFrame);
  resetEmissive(materials.headbandCushion);
  resetEmissive(materials.adjustmentArms);
  resetEmissive(materials.speakerDriver);
  resetEmissive(materials.controlButtons);

  if (!highlightedComponent) return;

  const highlightColor = '#3b82f6';
  const applyHighlight = (mat: THREE.MeshStandardMaterial | THREE.MeshPhysicalMaterial) => {
    mat.emissive.set(highlightColor);
    mat.emissiveIntensity = 0.28;
  };

  switch (highlightedComponent) {
    case 'Headband':
      applyHighlight(materials.headbandFrame);
      break;
    case 'HeadbandCushion':
      applyHighlight(materials.headbandCushion);
      break;
    case 'AdjustmentArms':
      applyHighlight(materials.adjustmentArms);
      break;
    case 'LeftEarCup':
    case 'RightEarCup':
      applyHighlight(materials.earCupBody);
      break;
    case 'LeftOuterHousing':
    case 'RightOuterHousing':
      applyHighlight(materials.outerHousing);
      break;
    case 'LeftEarCushion':
    case 'RightEarCushion':
      applyHighlight(materials.earCushion);
      break;
    case 'LeftSpeakerDriver':
    case 'RightSpeakerDriver':
      applyHighlight(materials.speakerDriver);
      break;
    case 'ControlButtons':
      applyHighlight(materials.controlButtons);
      break;
  }
}
