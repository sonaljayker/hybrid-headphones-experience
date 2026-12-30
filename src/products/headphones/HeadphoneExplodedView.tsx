import React from 'react';
import { Html } from '@react-three/drei';
import {
  HEADPHONE_COMPONENTS,
  type HeadphoneComponentId,
} from './headphone.config';

interface HeadphoneAnnotationsProps {
  visible: boolean;
  componentsToShow: HeadphoneComponentId[];
  selectedComponent: HeadphoneComponentId | null;
  onSelectComponent: (id: HeadphoneComponentId) => void;
  explodeProgress: number;
}

/**
 * 3D-anchored component annotations for Exploded View, Ear Cushion,
 * Headband Engineering, and Interactive Inspection.
 */
export const HeadphoneAnnotations: React.FC<HeadphoneAnnotationsProps> = ({
  visible,
  componentsToShow,
  selectedComponent,
  onSelectComponent,
  explodeProgress,
}) => {
  if (!visible) return null;

  return (
    <group>
      {componentsToShow.map((id) => {
        const meta = HEADPHONE_COMPONENTS[id];
        if (!meta) return null;
        const pos: [number, number, number] = [
          meta.labelAnchor[0] + meta.explodeOffset[0] * explodeProgress * 0.45,
          meta.labelAnchor[1] + meta.explodeOffset[1] * explodeProgress * 0.45,
          meta.labelAnchor[2] + meta.explodeOffset[2] * explodeProgress * 0.45,
        ];
        const isSelected = selectedComponent === id;

        return (
          <Html key={id} position={pos} center distanceFactor={6} zIndexRange={[20, 0]}>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectComponent(id);
              }}
              className={`group flex items-center gap-2 rounded-full border px-2.5 py-1 text-left transition-all duration-200 ${
                isSelected
                  ? 'border-blue-400/80 bg-blue-950/85 text-white shadow-[0_0_20px_rgba(59,130,246,0.35)]'
                  : 'border-white/20 bg-black/75 text-zinc-200 hover:border-white/50 hover:bg-black/90'
              } backdrop-blur-md`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isSelected ? 'bg-blue-400' : 'bg-white/75 group-hover:bg-white'
                }`}
              />
              <span className="whitespace-nowrap text-[11px] font-medium tracking-wide">
                {meta.title}
              </span>
            </button>
          </Html>
        );
      })}
    </group>
  );
};
