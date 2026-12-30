import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import {
  HybridAnimationController,
  type TimelineState,
} from '../../engine/core/HybridAnimationController';
import {
  attachScrollTimeline,
  scrollToProgress,
} from '../../engine/scroll/ScrollTimelineManager';
import { CinematicCameraRig } from '../../engine/cinematic/CinematicCameraRig';
import {
  StudioEnvironment,
  type StudioTheme,
} from '../../engine/three/StudioEnvironment';
import {
  WebGLErrorBoundary,
  isWebGLAvailable,
} from '../../engine/three/WebGLErrorBoundary';
import {
  detectQualityTier,
  getQualityProfile,
  type QualityTier,
} from '../../engine/performance/AdaptiveQualityManager';
import {
  CUSHION_COLOR_VARIANTS,
  DEFAULT_CUSTOMIZATION,
  HEADPHONE_COLOR_VARIANTS,
  HEADPHONE_SCENE_RANGES,
  type HeadphoneComponentId,
  type HeadphoneCustomization,
} from './headphone.config';
import { HELIOS_FLAGSHIP_PRICE } from './store.config';
import { useCart } from '../../store/CartContext';
import {
  computeHeadphoneScenePose,
  getDefaultInteractiveKeyframe,
} from './HeadphoneCamera';
import { HeadphoneModel } from './HeadphoneModel';
import { HeadphoneAnnotations } from './HeadphoneExplodedView';
import { HeadphoneStory } from './HeadphoneStory';
import { HeadphoneConfigurator } from './HeadphoneConfigurator';
import { HeadphoneInteractions } from './HeadphoneInteractions';

interface HeadphoneExperienceProps {
  studioTheme: StudioTheme;
}

const EXPLODED_LABELS: HeadphoneComponentId[] = [
  'Headband',
  'HeadbandCushion',
  'AdjustmentArms',
  'LeftOuterHousing',
  'LeftEarCup',
  'LeftSpeakerDriver',
  'LeftEarCushion',
  'ControlButtons',
];

const CUSHION_LABELS: HeadphoneComponentId[] = ['LeftEarCushion', 'LeftEarCup'];
const HEADBAND_LABELS: HeadphoneComponentId[] = ['Headband', 'HeadbandCushion', 'AdjustmentArms'];

export const HeadphoneExperience: React.FC<HeadphoneExperienceProps> = ({ studioTheme }) => {
  const { addItem } = useCart();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const controller = useMemo(
    () => new HybridAnimationController(HEADPHONE_SCENE_RANGES, 'interactive-studio'),
    []
  );

  const [timeline, setTimeline] = useState<TimelineState>(() => controller.getState());
  const [customization, setCustomization] = useState<HeadphoneCustomization>(
    DEFAULT_CUSTOMIZATION
  );
  const [selectedComponent, setSelectedComponent] = useState<HeadphoneComponentId | null>(null);
  const [hoveredComponent, setHoveredComponent] = useState<HeadphoneComponentId | null>(null);
  const [manualExplode, setManualExplode] = useState(false);
  const [resetSignal, setResetSignal] = useState(0);
  const [qualityTier, setQualityTier] = useState<QualityTier>(() => detectQualityTier());
  const [isProceduralFallback, setIsProceduralFallback] = useState(true);
  const [hudVisible, setHudVisible] = useState(true);
  const webglSupported = useMemo(() => isWebGLAvailable(), []);

  useEffect(() => controller.subscribe(setTimeline), [controller]);

  useEffect(() => {
    if (!scrollContainerRef.current) return;
    return attachScrollTimeline({
      triggerElement: scrollContainerRef.current,
      controller,
    });
  }, [controller]);

  useEffect(() => {
    const handleScroll = () => {
      if (!scrollContainerRef.current) return;
      const rect = scrollContainerRef.current.getBoundingClientRect();
      setHudVisible(rect.bottom > window.innerHeight * 0.35);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onResize = () => setQualityTier(detectQualityTier());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleJumpToScene = useCallback((targetProgress: number) => {
    if (!scrollContainerRef.current) return;
    scrollToProgress(scrollContainerRef.current, targetProgress);
  }, []);

  // Keyboard shortcuts: 1-7 jump to scenes; ArrowUp/ArrowDown step scenes
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        !hudVisible
      ) {
        return;
      }
      if (e.key >= '1' && e.key <= '7') {
        const idx = Number(e.key) - 1;
        const scene = HEADPHONE_SCENE_RANGES[idx];
        if (scene) {
          handleJumpToScene(scene.start + 0.01);
        }
      } else if (e.key === 'ArrowDown' && e.altKey) {
        e.preventDefault();
        const nextIdx = Math.min(HEADPHONE_SCENE_RANGES.length - 1, timeline.activeSceneIndex + 1);
        handleJumpToScene(HEADPHONE_SCENE_RANGES[nextIdx].start + 0.01);
      } else if (e.key === 'ArrowUp' && e.altKey) {
        e.preventDefault();
        const prevIdx = Math.max(0, timeline.activeSceneIndex - 1);
        handleJumpToScene(HEADPHONE_SCENE_RANGES[prevIdx].start + 0.01);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hudVisible, timeline.activeSceneIndex, handleJumpToScene]);

  const qualityProfile = useMemo(() => getQualityProfile(qualityTier), [qualityTier]);
  const defaultInteractiveKeyframe = useMemo(
    () => getDefaultInteractiveKeyframe(qualityTier),
    [qualityTier]
  );

  const pose = useMemo(
    () =>
      computeHeadphoneScenePose(
        timeline.activeSceneId,
        timeline.sceneProgress,
        qualityTier,
        manualExplode
      ),
    [timeline.activeSceneId, timeline.sceneProgress, qualityTier, manualExplode]
  );

  const highlightedComponent = useMemo<HeadphoneComponentId | null>(() => {
    if (hoveredComponent) return hoveredComponent;
    if (selectedComponent) return selectedComponent;
    if (timeline.activeSceneId === 'ear-cushions') return 'LeftEarCushion';
    if (timeline.activeSceneId === 'headband') return 'HeadbandCushion';
    return null;
  }, [hoveredComponent, selectedComponent, timeline.activeSceneId]);

  const annotationComponents = useMemo<HeadphoneComponentId[]>(() => {
    if (timeline.activeSceneId === 'ear-cushions') return CUSHION_LABELS;
    if (timeline.activeSceneId === 'headband') return HEADBAND_LABELS;
    if (timeline.activeSceneId === 'exploded' || (timeline.mode === 'interactive' && manualExplode)) {
      return EXPLODED_LABELS;
    }
    return [];
  }, [timeline.activeSceneId, timeline.mode, manualExplode]);

  const handleEnterStudio = () => {
    if (!scrollContainerRef.current) return;
    scrollToProgress(scrollContainerRef.current, 0.88);
    controller.setManualInteractive(true);
  };

  const isLight = studioTheme === 'light';

  return (
    <section
      ref={scrollContainerRef}
      aria-label="Hybrid Cinematic and Interactive 3D Headphone Experience"
      className={`relative h-[680vh] w-full transition-colors duration-300 ${
        isLight ? 'bg-[#f4f5f7]' : 'bg-[#050507]'
      }`}
    >
      {/* Sticky 100vh 3D Studio Viewport (works across all 7 scenes thanks to overflow-x: clip) */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Subtle studio radial backdrop */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: isLight
              ? 'radial-gradient(circle at 50% 45%, rgba(255, 255, 255, 0.9) 0%, rgba(236, 238, 243, 0.95) 72%)'
              : 'radial-gradient(circle at 50% 45%, rgba(36, 46, 72, 0.22) 0%, rgba(5, 5, 7, 0.96) 68%)',
          }}
        />

        {/* Asset Status, Engine Mode & Reduced Motion Pills */}
        {hudVisible && (
          <div className="pointer-events-auto fixed left-4 top-[112px] z-30 hidden items-center gap-2 sm:flex">
            <span
              className={`glass-panel rounded-full px-3 py-1 text-[10px] font-medium tracking-wide ${
                isLight ? 'text-zinc-700' : 'text-zinc-300'
              }`}
            >
              {timeline.mode === 'interactive' ? 'Mode: Interactive 3D' : 'Mode: Cinematic Scroll'}
            </span>
            <button
              type="button"
              onClick={() => controller.setReducedMotion(!timeline.isReducedMotion)}
              className={`glass-panel rounded-full px-3 py-1 text-[10px] font-medium tracking-wide transition ${
                timeline.isReducedMotion
                  ? 'text-blue-500 ring-1 ring-blue-500/40'
                  : isLight
                    ? 'text-zinc-600 hover:text-zinc-900'
                    : 'text-zinc-400 hover:text-white'
              }`}
            >
              Motion: {timeline.isReducedMotion ? 'Reduced' : 'Smooth'}
            </button>
            {isProceduralFallback && (
              <span
                className={`glass-panel rounded-full px-3 py-1 text-[10px] font-medium tracking-wide ${
                  isLight ? 'text-amber-700' : 'text-amber-300/90'
                }`}
              >
                Procedural 3D Placeholder (GLB ready)
              </span>
            )}
          </div>
        )}

        {webglSupported ? (
          <WebGLErrorBoundary>
            <Canvas
              shadows={qualityProfile.enableShadows}
              dpr={qualityProfile.dpr}
              camera={{ position: [0, 0.25, 4.2], fov: 38, near: 0.1, far: 40 }}
              gl={{ antialias: true, powerPreference: 'high-performance' }}
              onPointerMissed={() => setSelectedComponent(null)}
            >
              <StudioEnvironment
                qualityTier={qualityTier}
                studioTheme={studioTheme}
                heroRevealProgress={pose.heroRevealProgress}
              />

              <CinematicCameraRig
                mode={timeline.mode}
                targetKeyframe={pose.camera}
                isReducedMotion={timeline.isReducedMotion}
                resetSignal={resetSignal}
                defaultInteractiveKeyframe={defaultInteractiveKeyframe}
              />

              <HeadphoneModel
                customization={customization}
                targetRotationY={pose.modelRotationY}
                targetRotationX={pose.modelRotationX}
                explodeProgress={pose.explodeProgress}
                highlightedComponent={highlightedComponent}
                onSelectComponent={setSelectedComponent}
                onHoverComponent={setHoveredComponent}
                onAssetModeChange={setIsProceduralFallback}
                qualityTier={qualityTier}
                isReducedMotion={timeline.isReducedMotion}
              />

              <HeadphoneAnnotations
                visible={annotationComponents.length > 0 && hudVisible}
                componentsToShow={annotationComponents}
                selectedComponent={selectedComponent}
                onSelectComponent={setSelectedComponent}
                explodeProgress={pose.explodeProgress}
              />
            </Canvas>
          </WebGLErrorBoundary>
        ) : (
          <div className="flex h-full w-full items-center justify-center p-6 text-center">
            <div className="glass-panel max-w-md rounded-2xl p-6">
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400">Static Fallback</p>
              <h3 className="mt-2 text-lg font-semibold">WebGL is not available</h3>
              <p className="mt-2 text-sm text-zinc-400">
                Scroll down to read the full engineering story and product specifications.
              </p>
            </div>
          </div>
        )}

        {/* Fixed Cinematic Story, Configurator & Interactive Studio HUD */}
        {hudVisible && (
          <>
            <HeadphoneStory
              timeline={timeline}
              studioTheme={studioTheme}
              onJumpToScene={handleJumpToScene}
              onEnterStudio={handleEnterStudio}
            />

            <HeadphoneConfigurator
              visible={timeline.mode === 'interactive'}
              studioTheme={studioTheme}
              customization={customization}
              onChange={setCustomization}
              onAddToBag={() =>
                addItem({
                  key: `helios-studio-one-${customization.housingColor}-${customization.cushionColor}-${customization.headbandMaterial}-${customization.accentMaterial}`,
                  productId: 'helios-studio-one',
                  name: 'HELIOS Studio One',
                  subtitle: `${HEADPHONE_COLOR_VARIANTS[customization.housingColor].name} · ${CUSHION_COLOR_VARIANTS[customization.cushionColor].name}`,
                  unitPrice: HELIOS_FLAGSHIP_PRICE,
                  customization,
                })
              }
            />

            <HeadphoneInteractions
              isInteractive={timeline.mode === 'interactive'}
              studioTheme={studioTheme}
              isExploded={manualExplode}
              onToggleExploded={() => setManualExplode((prev) => !prev)}
              onResetCamera={() => {
                setSelectedComponent(null);
                setResetSignal((n) => n + 1);
              }}
              selectedComponent={selectedComponent}
              onSelectComponent={setSelectedComponent}
            />
          </>
        )}
      </div>
    </section>
  );
};
