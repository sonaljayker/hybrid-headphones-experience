import React from 'react';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import type { QualityTier } from '../performance/AdaptiveQualityManager';

export type StudioTheme = 'dark' | 'light';

interface StudioEnvironmentProps {
  qualityTier: QualityTier;
  studioTheme: StudioTheme;
  heroRevealProgress?: number;
}

/**
 * Dark & Light Apple-inspired studio lighting and procedural HDRI reflections.
 * Uses Drei Lightformers so no external HDRI network asset is required.
 */
export const StudioEnvironment: React.FC<StudioEnvironmentProps> = ({
  qualityTier,
  studioTheme,
  heroRevealProgress = 1,
}) => {
  const isLight = studioTheme === 'light';
  const reveal = isLight ? 1 : 0.25 + 0.75 * Math.max(0, Math.min(1, heroRevealProgress));
  const bgColor = isLight ? '#f4f5f7' : '#050507';

  return (
    <>
      <color attach="background" args={[bgColor]} />
      <fog attach="fog" args={[bgColor, 7, 17]} />

      {/* Dramatic studio key, fill, and rim lighting */}
      <ambientLight intensity={(isLight ? 0.55 : 0.2) * reveal} />
      <spotLight
        position={[3.8, 4.5, 3.5]}
        angle={0.42}
        penumbra={0.85}
        intensity={(isLight ? 2.2 : 2.6) * reveal}
        color="#ffffff"
        castShadow={qualityTier === 'desktop'}
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <spotLight
        position={[-4.2, 2.8, -2.5]}
        angle={0.5}
        penumbra={0.9}
        intensity={(isLight ? 1.5 : 1.9) * reveal}
        color={isLight ? '#dbeafe' : '#b8d0ff'}
      />
      <pointLight
        position={[0, -2.2, 2.8]}
        intensity={(isLight ? 0.9 : 0.7) * reveal}
        color={isLight ? '#e2e8f0' : '#8ea6d8'}
      />

      {/* Procedural studio softbox reflections */}
      <Environment resolution={qualityTier === 'mobile' ? 128 : 256}>
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="rect"
            intensity={2.8 * reveal}
            color="#ffffff"
            scale={[6, 2, 1]}
            position={[0, 4, -2]}
          />
          <Lightformer
            form="rect"
            intensity={1.4 * reveal}
            color="#c8dcff"
            scale={[5, 1.5, 1]}
            position={[-4, 1.5, 2]}
            rotation={[0, Math.PI / 2, 0]}
          />
          <Lightformer
            form="ring"
            intensity={1.2 * reveal}
            color="#e4e8f0"
            scale={[3, 3, 1]}
            position={[4, 0.5, 1]}
            rotation={[0, -Math.PI / 2, 0]}
          />
        </group>
      </Environment>

      {qualityTier !== 'mobile' && (
        <ContactShadows
          position={[0, -1.55, 0]}
          opacity={(isLight ? 0.32 : 0.45) * reveal}
          scale={7}
          blur={2.4}
          far={3.5}
          resolution={qualityTier === 'desktop' ? 512 : 256}
          color={isLight ? '#18181b' : '#000000'}
        />
      )}
    </>
  );
};
