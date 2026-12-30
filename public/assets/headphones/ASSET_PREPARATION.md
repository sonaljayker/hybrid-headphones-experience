# Headphone 3D Asset Preparation Guide

To replace the procedural placeholder with a production Blender-authored GLB model, export your model to:

```text
public/assets/headphones/models/headphones.glb
```

Vite serves `public/` at `/`, so the runtime path `/assets/headphones/models/headphones.glb` will automatically load your GLB.

## Required Semantic Mesh / Group Names

Do **not** join the headphones into one combined mesh. Keep each component as a separate named object in Blender (preserving local transforms and origins):

- `Headband`
- `HeadbandCushion`
- `AdjustmentArms`
- `LeftEarCup`
- `RightEarCup`
- `LeftOuterHousing`
- `RightOuterHousing`
- `LeftEarCushion`
- `RightEarCushion`
- `LeftSpeakerDriver`
- `RightSpeakerDriver`
- `ControlButtons`

## Blender Export Checklist

1. Apply scale (`Ctrl+A` -> Scale) while keeping each component's origin centered on its assembly axis.
2. Export as **glTF Binary (`.glb`)** with `+Y Up`, `Apply Modifiers`, and `Draco` or `Meshopt` compression enabled if desired.
3. Keep textures <= 2048px (KTX2/WebP/PNG) for smooth mobile and tablet performance.
