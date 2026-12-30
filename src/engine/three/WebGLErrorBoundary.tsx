import React from 'react';

interface WebGLErrorBoundaryProps {
  children: React.ReactNode;
  fallbackTitle?: string;
  fallbackDescription?: string;
}

interface WebGLErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class WebGLErrorBoundary extends React.Component<
  WebGLErrorBoundaryProps,
  WebGLErrorBoundaryState
> {
  constructor(props: WebGLErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): WebGLErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'WebGL rendering context could not be initialized.',
    };
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="flex h-full w-full flex-col items-center justify-center bg-[#07080b] p-8 text-center">
          <div className="glass-panel max-w-md rounded-2xl p-6">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-zinc-400">
              3D Studio Fallback
            </p>
            <h3 className="mt-2 text-xl font-semibold text-white">
              {this.props.fallbackTitle ?? 'Interactive 3D unavailable on this device'}
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              {this.props.fallbackDescription ??
                'Hardware-accelerated WebGL is disabled or unsupported in this browser. You can still explore all product specifications and story chapters.'}
            </p>
            <p className="mt-3 text-xs text-zinc-500">{this.state.errorMessage}</p>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export function isWebGLAvailable(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('webgl2'))
    );
  } catch {
    return false;
  }
}
