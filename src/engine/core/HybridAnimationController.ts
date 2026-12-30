export type ControlMode = 'cinematic' | 'interactive';

export interface SceneRange {
  id: string;
  index: number;
  label: string;
  start: number;
  end: number;
}

export interface TimelineState {
  progress: number;
  activeSceneId: string;
  activeSceneIndex: number;
  sceneProgress: number;
  mode: ControlMode;
  isReducedMotion: boolean;
}

export type TimelineListener = (state: TimelineState) => void;

/**
 * Central Hybrid Animation Controller.
 * Coordinates ownership between GSAP/ScrollTrigger cinematic transforms
 * and user-driven OrbitControls so they never write conflicting transforms.
 */
export class HybridAnimationController {
  private scenes: SceneRange[];
  private state: TimelineState;
  private listeners: Set<TimelineListener> = new Set();
  private interactiveThreshold: number;
  private manualInteractiveOverride = false;

  constructor(scenes: SceneRange[], interactiveSceneId = 'interactive-studio') {
    this.scenes = [...scenes].sort((a, b) => a.start - b.start);
    const interactiveScene = this.scenes.find((s) => s.id === interactiveSceneId);
    this.interactiveThreshold = interactiveScene ? interactiveScene.start : 0.82;

    const isReducedMotion =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const initialScene = this.scenes[0] ?? {
      id: 'hero',
      index: 0,
      label: 'Hero',
      start: 0,
      end: 1,
    };

    this.state = {
      progress: 0,
      activeSceneId: initialScene.id,
      activeSceneIndex: initialScene.index,
      sceneProgress: 0,
      mode: 'cinematic',
      isReducedMotion,
    };
  }

  public subscribe(listener: TimelineListener): () => void {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getState(): TimelineState {
    return { ...this.state };
  }

  public getScenes(): SceneRange[] {
    return this.scenes;
  }

  public setReducedMotion(enabled: boolean): void {
    if (this.state.isReducedMotion !== enabled) {
      this.state = { ...this.state, isReducedMotion: enabled };
      this.emit();
    }
  }

  /**
   * Explicitly transfer control to interactive mode or return to cinematic mode.
   * Used when user clicks "Enter 3D Studio" or scrolls back into cinematic scenes.
   */
  public setManualInteractive(enabled: boolean): void {
    this.manualInteractiveOverride = enabled;
    const nextMode: ControlMode =
      enabled || this.state.progress >= this.interactiveThreshold ? 'interactive' : 'cinematic';
    if (nextMode !== this.state.mode) {
      this.state = { ...this.state, mode: nextMode };
      this.emit();
    }
  }

  /**
   * Update global scroll progress [0..1].
   * Supports forward, reverse scrolling, and smooth mode handoff.
   */
  public setScrollProgress(rawProgress: number): void {
    const progress = Math.max(0, Math.min(1, rawProgress));
    const scene = this.resolveScene(progress);
    const span = Math.max(0.0001, scene.end - scene.start);
    const sceneProgress = Math.max(0, Math.min(1, (progress - scene.start) / span));

    // Automatically release manual override if user scrolls back up into cinematic range
    if (progress < this.interactiveThreshold && this.manualInteractiveOverride) {
      this.manualInteractiveOverride = false;
    }

    const mode: ControlMode =
      this.manualInteractiveOverride || progress >= this.interactiveThreshold
        ? 'interactive'
        : 'cinematic';

    this.state = {
      ...this.state,
      progress,
      activeSceneId: scene.id,
      activeSceneIndex: scene.index,
      sceneProgress,
      mode,
    };

    this.emit();
  }

  private resolveScene(progress: number): SceneRange {
    for (let i = 0; i < this.scenes.length; i++) {
      const s = this.scenes[i];
      const isLast = i === this.scenes.length - 1;
      if (progress >= s.start && (progress < s.end || (isLast && progress <= s.end))) {
        return s;
      }
    }
    return this.scenes[this.scenes.length - 1];
  }

  private emit(): void {
    const snapshot = this.getState();
    this.listeners.forEach((listener) => listener(snapshot));
  }
}
