import type { SceneRange } from '../../engine/core/HybridAnimationController';

export type HeadphoneColorId =
  | 'midnight-black'
  | 'silver'
  | 'space-gray'
  | 'deep-blue'
  | 'white';

export type CushionColorId =
  | 'obsidian'
  | 'cloud-silver'
  | 'midnight-navy'
  | 'warm-stone';

export type HeadbandMaterialId = 'knit-mesh' | 'satin-weave' | 'anodized-frame';

export type AccentMaterialId = 'brushed-aluminum' | 'titanium-pvd' | 'champagne-steel';

export type HeadphoneComponentId =
  | 'Headband'
  | 'HeadbandCushion'
  | 'AdjustmentArms'
  | 'LeftEarCup'
  | 'RightEarCup'
  | 'LeftOuterHousing'
  | 'RightOuterHousing'
  | 'LeftEarCushion'
  | 'RightEarCushion'
  | 'LeftSpeakerDriver'
  | 'RightSpeakerDriver'
  | 'ControlButtons';

export interface HeadphoneCustomization {
  housingColor: HeadphoneColorId;
  cushionColor: CushionColorId;
  headbandMaterial: HeadbandMaterialId;
  accentMaterial: AccentMaterialId;
}

export const DEFAULT_CUSTOMIZATION: HeadphoneCustomization = {
  housingColor: 'midnight-black',
  cushionColor: 'obsidian',
  headbandMaterial: 'knit-mesh',
  accentMaterial: 'brushed-aluminum',
};

export const HEADPHONE_COLOR_VARIANTS: Record<
  HeadphoneColorId,
  {
    name: string;
    hex: string;
    metalness: number;
    roughness: number;
    clearcoat: number;
  }
> = {
  'midnight-black': {
    name: 'Midnight Black',
    hex: '#17191f',
    metalness: 0.82,
    roughness: 0.28,
    clearcoat: 0.45,
  },
  silver: {
    name: 'Silver',
    hex: '#d7dbe2',
    metalness: 0.9,
    roughness: 0.2,
    clearcoat: 0.55,
  },
  'space-gray': {
    name: 'Space Gray',
    hex: '#4f545e',
    metalness: 0.86,
    roughness: 0.24,
    clearcoat: 0.5,
  },
  'deep-blue': {
    name: 'Deep Blue',
    hex: '#1d324d',
    metalness: 0.84,
    roughness: 0.25,
    clearcoat: 0.5,
  },
  white: {
    name: 'White',
    hex: '#f1f1ed',
    metalness: 0.35,
    roughness: 0.3,
    clearcoat: 0.7,
  },
};

export const CUSHION_COLOR_VARIANTS: Record<
  CushionColorId,
  { name: string; hex: string; roughness: number }
> = {
  obsidian: { name: 'Obsidian Knit', hex: '#1e2026', roughness: 0.88 },
  'cloud-silver': { name: 'Cloud Silver', hex: '#c8cdd5', roughness: 0.85 },
  'midnight-navy': { name: 'Midnight Navy', hex: '#233246', roughness: 0.86 },
  'warm-stone': { name: 'Warm Stone', hex: '#aba49a', roughness: 0.86 },
};

export const HEADBAND_MATERIAL_VARIANTS: Record<
  HeadbandMaterialId,
  { name: string; roughness: number; metalness: number; sheen: number }
> = {
  'knit-mesh': { name: 'Breathable Knit Mesh', roughness: 0.9, metalness: 0.05, sheen: 0.65 },
  'satin-weave': { name: 'Acoustic Satin Weave', roughness: 0.68, metalness: 0.12, sheen: 0.8 },
  'anodized-frame': { name: 'Anodized Soft-Touch', roughness: 0.42, metalness: 0.45, sheen: 0.2 },
};

export const ACCENT_MATERIAL_VARIANTS: Record<
  AccentMaterialId,
  { name: string; hex: string; metalness: number; roughness: number }
> = {
  'brushed-aluminum': { name: 'Brushed Aluminum', hex: '#cfd4dc', metalness: 0.95, roughness: 0.18 },
  'titanium-pvd': { name: 'Titanium PVD', hex: '#7c818a', metalness: 0.94, roughness: 0.22 },
  'champagne-steel': { name: 'Champagne Steel', hex: '#d3c4ad', metalness: 0.92, roughness: 0.2 },
};

/**
 * Configurable 7-scene scroll timeline.
 * Scene ranges can be adjusted here without modifying individual components.
 */
export const HEADPHONE_SCENE_RANGES: SceneRange[] = [
  { id: 'hero', index: 0, label: '01 · Cinematic Hero', start: 0.0, end: 0.1 },
  { id: 'rotation-360', index: 1, label: '02 · 360° Exploration', start: 0.1, end: 0.25 },
  { id: 'ear-cushions', index: 2, label: '03 · Ear Cushion Tech', start: 0.25, end: 0.4 },
  { id: 'headband', index: 3, label: '04 · Headband Engineering', start: 0.4, end: 0.5 },
  { id: 'exploded', index: 4, label: '05 · Exploded View', start: 0.5, end: 0.7 },
  { id: 'reassembly', index: 5, label: '06 · Reassembly', start: 0.7, end: 0.82 },
  { id: 'interactive-studio', index: 6, label: '07 · 3D Studio', start: 0.82, end: 1.0 },
];

export interface ComponentMetadata {
  id: HeadphoneComponentId;
  title: string;
  subtitle: string;
  description: string;
  explodeOffset: [number, number, number];
  labelAnchor: [number, number, number];
}

export const HEADPHONE_COMPONENTS: Record<HeadphoneComponentId, ComponentMetadata> = {
  Headband: {
    id: 'Headband',
    title: 'Stainless Steel Frame',
    subtitle: 'Structural Arch',
    description: 'Precision-formed flexible arch engineered for balanced clamping distribution.',
    explodeOffset: [0, 0.55, 0],
    labelAnchor: [0, 1.38, 0],
  },
  HeadbandCushion: {
    id: 'HeadbandCushion',
    title: 'Knit Canopy Cushion',
    subtitle: 'Weight Dispersion',
    description: 'Breathable woven canopy designed to reduce crown pressure during long sessions.',
    explodeOffset: [0, 0.34, 0.08],
    labelAnchor: [0, 1.12, 0.15],
  },
  AdjustmentArms: {
    id: 'AdjustmentArms',
    title: 'Telescoping Arms',
    subtitle: 'Stepless Fit Mechanism',
    description: 'Smooth-gliding anodized arms that lock into position without detents.',
    explodeOffset: [0, 0.18, 0],
    labelAnchor: [-0.95, 0.65, 0],
  },
  LeftEarCup: {
    id: 'LeftEarCup',
    title: 'Left Acoustic Chamber',
    subtitle: 'Sealed Enclosure',
    description: 'Machined left ear cup housing the acoustic baffle and isolation chamber.',
    explodeOffset: [-0.52, -0.05, 0],
    labelAnchor: [-1.15, -0.15, 0.1],
  },
  RightEarCup: {
    id: 'RightEarCup',
    title: 'Right Acoustic Chamber',
    subtitle: 'Sealed Enclosure',
    description: 'Machined right ear cup housing the acoustic baffle and control module.',
    explodeOffset: [0.52, -0.05, 0],
    labelAnchor: [1.15, -0.15, 0.1],
  },
  LeftOuterHousing: {
    id: 'LeftOuterHousing',
    title: 'Left Anodized Shell',
    subtitle: 'Outer Housing',
    description: 'Sculpted outer shell finished in multi-stage anodized aluminum.',
    explodeOffset: [-0.95, -0.05, 0],
    labelAnchor: [-1.45, 0.12, 0],
  },
  RightOuterHousing: {
    id: 'RightOuterHousing',
    title: 'Right Anodized Shell',
    subtitle: 'Outer Housing',
    description: 'Sculpted outer shell with integrated acoustic vent geometry.',
    explodeOffset: [0.95, -0.05, 0],
    labelAnchor: [1.45, 0.12, 0],
  },
  LeftEarCushion: {
    id: 'LeftEarCushion',
    title: 'Left Memory Cushion',
    subtitle: 'Acoustic Seal',
    description: 'Viscoelastic foam wrapped in acoustically transparent knit textile.',
    explodeOffset: [-0.2, -0.05, 0.12],
    labelAnchor: [-0.72, -0.35, 0.35],
  },
  RightEarCushion: {
    id: 'RightEarCushion',
    title: 'Right Memory Cushion',
    subtitle: 'Acoustic Seal',
    description: 'Contoured cushion engineered to form a consistent passive seal.',
    explodeOffset: [0.2, -0.05, 0.12],
    labelAnchor: [0.72, -0.35, 0.35],
  },
  LeftSpeakerDriver: {
    id: 'LeftSpeakerDriver',
    title: 'Left Transducer Module',
    subtitle: 'Illustrative Driver Assembly',
    description: 'Illustrative dynamic transducer assembly positioned inside the left chamber.',
    explodeOffset: [-0.72, -0.05, 0.22],
    labelAnchor: [-1.18, -0.42, 0.35],
  },
  RightSpeakerDriver: {
    id: 'RightSpeakerDriver',
    title: 'Right Transducer Module',
    subtitle: 'Illustrative Driver Assembly',
    description: 'Illustrative dynamic transducer assembly positioned inside the right chamber.',
    explodeOffset: [0.72, -0.05, 0.22],
    labelAnchor: [1.18, -0.42, 0.35],
  },
  ControlButtons: {
    id: 'ControlButtons',
    title: 'Tactile Controls',
    subtitle: 'Dial & Mode Button',
    description: 'Precision rotary crown and dedicated acoustic mode control.',
    explodeOffset: [0.95, 0.16, 0.12],
    labelAnchor: [1.35, 0.38, 0.18],
  },
};

export interface ProductSpecSection {
  id: string;
  category: string;
  title: string;
  summary: string;
  details: { label: string; value: string }[];
}

/**
 * Supplied demonstration product specifications.
 * Marked explicitly as demonstration model data (no fabricated hardware claims).
 */
export const PRODUCT_SPEC_SECTIONS: ProductSpecSection[] = [
  {
    id: 'design',
    category: 'Design',
    title: 'Sculpted anodized architecture.',
    summary:
      'Every surface transitions seamlessly from the stainless arch to the articulated ear cups, designed for balanced weight and minimal visual clutter.',
    details: [
      { label: 'Chassis', value: 'Anodized aluminum shells & steel arch' },
      { label: 'Finishes', value: '5 studio colorways' },
      { label: 'Articulation', value: 'Dual-axis pivoting yokes' },
    ],
  },
  {
    id: 'comfort',
    category: 'Comfort',
    title: 'Engineered for hours of wear.',
    summary:
      'A breathable knit canopy disperses crown pressure while contoured memory-foam cushions maintain a gentle acoustic seal.',
    details: [
      { label: 'Canopy', value: 'Breathable tensioned knit mesh' },
      { label: 'Cushions', value: 'Viscoelastic acoustic foam' },
      { label: 'Fit System', value: 'Stepless telescoping arms' },
    ],
  },
  {
    id: 'acoustic',
    category: 'Acoustic Engineering',
    title: 'Balanced chamber geometry.',
    summary:
      'Custom-modeled acoustic chambers isolate the driver assembly, pairing a sealed inner baffle with precision-tuned outer vents.',
    details: [
      { label: 'Architecture', value: 'Over-ear closed-back chamber' },
      { label: 'Transducer', value: 'Dual dynamic driver modules (illustrative)' },
      { label: 'Isolation', value: 'Passive + active seal geometry' },
    ],
  },
  {
    id: 'anc',
    category: 'Noise Cancellation',
    title: 'Silence on demand.',
    summary:
      'Designed around an acoustic seal and multi-microphone array layout to separate studio audio from ambient distractions.',
    details: [
      { label: 'Modes', value: 'Active Isolation / Transparency' },
      { label: 'Control', value: 'Dedicated tactile mode button' },
      { label: 'Seal', value: 'Contoured memory cushion interface' },
    ],
  },
  {
    id: 'connectivity',
    category: 'Connectivity',
    title: 'Wireless freedom, wired precision.',
    summary:
      'Built for low-latency wireless listening with seamless multi-device handoff and digital USB-C audio support.',
    details: [
      { label: 'Wireless', value: 'Bluetooth wireless audio (demo spec)' },
      { label: 'Wired', value: 'USB-C digital audio & charging' },
      { label: 'Pairing', value: 'Instant proximity pairing' },
    ],
  },
  {
    id: 'battery',
    category: 'Battery Information',
    title: 'All-day studio endurance.',
    summary:
      'Optimized power architecture supports extended listening sessions with rapid top-up charging via USB-C.',
    details: [
      { label: 'Charging Port', value: 'USB-C fast charge' },
      { label: 'Power State', value: 'Ultra-low-power standby' },
      { label: 'Spec Note', value: 'Demonstration product profile' },
    ],
  },
  {
    id: 'controls',
    category: 'Controls',
    title: 'Tactile precision.',
    summary:
      'A weighted rotary dial controls volume and playback, paired with a single-press button for switching listening modes.',
    details: [
      { label: 'Rotary Dial', value: 'Volume, play/pause, track skip' },
      { label: 'Mode Button', value: 'Toggle isolation & transparency' },
      { label: 'Placement', value: 'Right ear cup upper edge' },
    ],
  },
  {
    id: 'specifications',
    category: 'Specifications',
    title: 'Technical overview.',
    summary:
      'Complete demonstration specifications for the Hybrid Cinematic + Interactive 3D Headphone showcase.',
    details: [
      { label: 'Form Factor', value: 'Over-ear wireless headphones' },
      { label: '3D Asset Path', value: '/assets/headphones/models/headphones.glb' },
      { label: 'Engine Mode', value: 'Hybrid GSAP + Three.js R3F' },
    ],
  },
];
