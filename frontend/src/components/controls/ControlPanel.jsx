/**
 * ControlPanel Component
 * Playback controls for visualizations.
 * Renders controls only - does NOT implement playback logic.
 */

export default function ControlPanel({
  isPlaying = false,
  speed = 50,
  onPlay,
  onPause,
  onStepForward,
  onStepBackward,
  onReset,
  onSpeedChange,
  onGenerateNew,
}) {
  return (
    <div className="flex items-center gap-4 bg-surface/60 backdrop-blur-xl border border-outline-variant/30 rounded-full px-6 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.5)]">
      {/* Step Backward */}
      <button
        onClick={onStepBackward}
        className="text-on-surface-variant hover:text-primary transition-colors"
        title="Step Backward"
      >
        <span className="material-symbols-outlined text-[24px]">skip_previous</span>
      </button>

      {/* Play/Pause */}
      <button
        onClick={isPlaying ? onPause : onPlay}
        className="bg-primary/10 text-primary p-2 rounded-full hover:bg-primary/20 transition-colors border border-primary/20"
        title={isPlaying ? 'Pause' : 'Play'}
      >
        <span className="material-symbols-outlined text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
          {isPlaying ? 'pause' : 'play_arrow'}
        </span>
      </button>

      {/* Step Forward */}
      <button
        onClick={onStepForward}
        className="text-on-surface-variant hover:text-primary transition-colors"
        title="Step Forward"
      >
        <span className="material-symbols-outlined text-[24px]">skip_next</span>
      </button>

      {/* Divider */}
      <div className="w-px h-6 bg-outline-variant/50 mx-2" />

      {/* Speed Control */}
      <div className="flex items-center gap-2 w-32">
        <span className="material-symbols-outlined text-on-surface-variant text-sm">speed</span>
        <input
          className="w-full accent-primary h-1 bg-surface-variant rounded-lg appearance-none cursor-pointer"
          max="100"
          min="1"
          type="range"
          value={speed}
          onChange={(e) => onSpeedChange?.(Number(e.target.value))}
        />
      </div>

      {/* Divider */}
      <div className="w-px h-6 bg-outline-variant/50 mx-2" />

      {/* Reset */}
      <button
        onClick={onReset}
        className="text-on-surface-variant hover:text-error transition-colors flex items-center gap-1"
        title="Reset"
      >
        <span className="material-symbols-outlined text-[20px]">restart_alt</span>
      </button>

      {/* Generate New */}
      {onGenerateNew && (
        <>
          <div className="w-px h-6 bg-outline-variant/50 mx-2" />
          <button
            onClick={onGenerateNew}
            className="text-on-surface-variant hover:text-tertiary transition-colors flex items-center gap-1"
            title="Generate New Array"
          >
            <span className="material-symbols-outlined text-[20px]">shuffle</span>
          </button>
        </>
      )}
    </div>
  )
}
