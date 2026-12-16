'use client';

import { useMemo, useRef, useState, type PointerEvent, type RefObject } from 'react';
import { motion } from 'framer-motion';
import { HugeiconsIcon } from '@hugeicons/react';
import {
  AudioWave01Icon,
  HeadphonesIcon,
  NextIcon,
  PauseIcon,
  PlayIcon,
  PreviousIcon
} from '@hugeicons/core-free-icons';
import GlassSurface from './glassy';

export interface GlassSongPlayerProps {
  title: string;
  artist: string;
  duration: string;
  backdrop: RefObject<HTMLImageElement | null>;
  layoutIdTitle?: string;
  className?: string;
  onReady?: () => void;
}

const parseDuration = (value: string) => {
  const parts = value.trim().split(':').map(part => Number.parseInt(part, 10));
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return 0;
};

const formatClock = (seconds: number) => {
  const safe = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${minutes}:${String(secs).padStart(2, '0')}`;
};

const GlassSongPlayer = ({
  title,
  artist,
  duration,
  backdrop,
  layoutIdTitle,
  className = '',
  onReady
}: GlassSongPlayerProps) => {
  const totalSeconds = useMemo(() => parseDuration(duration), [duration]);
  const barRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(() =>
    totalSeconds > 0 ? Math.min(88, Math.max(52, Math.round((225 / totalSeconds) * 100))) : 68
  );
  const [playing, setPlaying] = useState(true);

  const elapsed = (progress / 100) * totalSeconds;
  const remaining = Math.max(0, totalSeconds - elapsed);

  const scrub = (clientX: number) => {
    const bar = barRef.current;
    if (!bar) return;
    const rect = bar.getBoundingClientRect();
    const next = ((clientX - rect.left) / rect.width) * 100;
    setProgress(Math.min(100, Math.max(0, next)));
  };

  const onBarPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    scrub(event.clientX);
  };

  const onBarPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
    scrub(event.clientX);
  };

  return (
    <div className={`glass-song-player w-full ${className}`.trim()} data-tilted-card-no-flip>
      <GlassSurface
        className='glass-song-player__surface w-full max-w-full'
        backdrop={backdrop}
        width='100%'
        height={148}
        borderRadius={20}
        borderWidth={0.09}
        brightness={62}
        opacity={0.78}
        blur={22}
        saturation={1.35}
        displace={0.32}
        distortionScale={-110}
        backgroundOpacity={0.05}
        redOffset={0}
        greenOffset={8}
        blueOffset={16}
        refraction
        renderer='webgl'
        onReady={onReady}
      >
        <div className='flex h-full w-full flex-col justify-between gap-2 px-0.5 py-0 text-white'>
          <div className='flex items-start justify-between gap-2'>
            <div className='min-w-0 flex-1 pr-1'>
              {layoutIdTitle ? (
                <motion.p
                  layoutId={layoutIdTitle}
                  className='truncate text-[13px] font-semibold uppercase leading-tight tracking-[0.05em] text-white'
                  transition={{ type: 'spring', stiffness: 420, damping: 36, mass: 0.85 }}
                >
                  {title.trim()}
                </motion.p>
              ) : (
                <p className='truncate text-[13px] font-semibold uppercase leading-tight tracking-[0.05em] text-white'>
                  {title.trim()}
                </p>
              )}
              <p className='mt-0.5 truncate text-[12px] text-white/65'>{artist}</p>
            </div>
            <span className='grid size-7 shrink-0 place-items-center text-white/80' aria-hidden='true'>
              <HugeiconsIcon icon={AudioWave01Icon} size={18} strokeWidth={1.8} />
            </span>
          </div>

          <div className='space-y-1'>
            <div
              ref={barRef}
              role='slider'
              aria-label='Playback progress'
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
              tabIndex={0}
              className='group/progress flex h-3 cursor-pointer items-center'
              onPointerDown={onBarPointerDown}
              onPointerMove={onBarPointerMove}
            >
              <div className='relative h-[3px] w-full overflow-hidden rounded-full bg-white/25'>
                <div
                  className='absolute inset-y-0 left-0 rounded-full bg-white transition-[width] duration-150 ease-out'
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
            <div className='flex items-center justify-between text-[10px] tabular-nums text-white/70'>
              <span>{formatClock(elapsed)}</span>
              <span>-{formatClock(remaining)}</span>
            </div>
          </div>

          <div className='grid grid-cols-[1fr_auto_1fr] items-end'>
            <span aria-hidden='true' />
            <div className='flex items-center justify-center gap-5'>
              <button
                type='button'
                className='grid size-7 place-items-center text-white/85 transition-colors hover:text-white'
                aria-label='Previous track'
              >
                <HugeiconsIcon icon={PreviousIcon} size={17} strokeWidth={1.85} />
              </button>
              <button
                type='button'
                className='glass-song-player__play grid place-items-center transition-transform hover:scale-[1.04] active:scale-95'
                aria-label={playing ? 'Pause' : 'Play'}
                onClick={() => setPlaying(value => !value)}
              >
                <HugeiconsIcon
                  icon={playing ? PauseIcon : PlayIcon}
                  size={playing ? 20 : 22}
                  strokeWidth={2}
                  className={playing ? '' : 'ml-0.5'}
                />
              </button>
              <button
                type='button'
                className='grid size-7 place-items-center text-white/85 transition-colors hover:text-white'
                aria-label='Next track'
              >
                <HugeiconsIcon icon={NextIcon} size={17} strokeWidth={1.85} />
              </button>
            </div>
            <span className='grid size-6 place-items-center justify-self-end text-white/65' aria-hidden='true'>
              <HugeiconsIcon icon={HeadphonesIcon} size={15} strokeWidth={1.75} />
            </span>
          </div>
        </div>
      </GlassSurface>
    </div>
  );
};

export default GlassSongPlayer;
