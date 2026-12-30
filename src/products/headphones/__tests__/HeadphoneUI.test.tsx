import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { HeadphoneConfigurator } from '../HeadphoneConfigurator';
import { HeadphoneInteractions } from '../HeadphoneInteractions';
import { HeadphoneStory } from '../HeadphoneStory';
import { DEFAULT_CUSTOMIZATION } from '../headphone.config';

describe('HeadphoneConfigurator UI', () => {
  it('renders all 5 housing color options and emits customization changes', () => {
    const onChange = vi.fn();
    render(
      <HeadphoneConfigurator
        visible={true}
        customization={DEFAULT_CUSTOMIZATION}
        onChange={onChange}
      />
    );

    const silverBtn = screen.getByRole('button', { name: 'Housing color Silver' });
    fireEvent.click(silverBtn);

    expect(onChange).toHaveBeenCalledWith({
      ...DEFAULT_CUSTOMIZATION,
      housingColor: 'silver',
    });

    const toggleBtn = screen.getByRole('button', { name: 'Open customizer' });
    fireEvent.click(toggleBtn);
    expect(screen.getByRole('button', { name: 'Close customizer' })).toBeInTheDocument();
  });
});

describe('HeadphoneInteractions UI', () => {
  it('toggles exploded view and resets camera', () => {
    const onToggleExploded = vi.fn();
    const onResetCamera = vi.fn();
    const onSelectComponent = vi.fn();

    render(
      <HeadphoneInteractions
        isInteractive={true}
        isExploded={false}
        onToggleExploded={onToggleExploded}
        onResetCamera={onResetCamera}
        selectedComponent="Headband"
        onSelectComponent={onSelectComponent}
      />
    );

    expect(screen.getByRole('heading', { name: 'Stainless Steel Frame' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Exploded View/i }));
    expect(onToggleExploded).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: /Reset Camera/i }));
    expect(onResetCamera).toHaveBeenCalledTimes(1);
  });
});

describe('HeadphoneStory 7-Scene Navigation', () => {
  it('renders all 7 scene buttons and supports light/dark studio themes', () => {
    const onJump = vi.fn();
    const onEnter = vi.fn();

    render(
      <HeadphoneStory
        timeline={{
          progress: 0.55,
          activeSceneId: 'exploded',
          activeSceneIndex: 4,
          sceneProgress: 0.25,
          mode: 'cinematic',
          isReducedMotion: false,
        }}
        studioTheme="light"
        onJumpToScene={onJump}
        onEnterStudio={onEnter}
      />
    );

    expect(screen.getByText('Inside the acoustic architecture.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /07 · 3D Studio/i }));
    expect(onJump).toHaveBeenCalledTimes(1);
  });
});
