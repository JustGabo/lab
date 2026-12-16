'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowLeft01Icon } from '@hugeicons/core-free-icons';
import AlbumSongList, { type AlbumSong } from './album-song-list';
import GlassSongPlayer from './song-card';

const songLayoutId = (title: string) => `album-song-${title.trim()}`;

type AlbumCardBackProps = {
  songs: AlbumSong[];
  artist: string;
  albumTitle: string;
  coverSrc: string;
};

const AlbumCardBack = ({ songs, artist, albumTitle, coverSrc }: AlbumCardBackProps) => {
  const [selected, setSelected] = useState<{ song: AlbumSong; index: number } | null>(null);
  const [backdropReady, setBackdropReady] = useState(false);
  const [playerReady, setPlayerReady] = useState(false);
  const backdropRef = useRef<HTMLImageElement>(null);

  const openSong = (song: AlbumSong, index: number) => {
    setBackdropReady(false);
    setPlayerReady(false);
    setSelected({ song, index });
  };

  const closeSong = () => {
    setSelected(null);
    setBackdropReady(false);
    setPlayerReady(false);
  };

  const handlePlayerReady = useCallback(() => {
    setPlayerReady(true);
  }, []);

  useEffect(() => {
    if (!selected) return;
    const img = backdropRef.current;
    if (img?.complete && img.naturalWidth > 0) setBackdropReady(true);
  }, [selected, coverSrc]);

  if (selected) {
    return (
      <div className='relative h-full w-full overflow-hidden bg-black' data-tilted-card-no-flip>
        <motion.img
          ref={backdropRef}
          src={coverSrc}
          alt=''
          className='pointer-events-none absolute inset-0 h-full w-full object-cover'
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1.02 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          draggable={false}
          onLoad={() => setBackdropReady(true)}
        />
        <div className='pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/10 to-black/65' />

        <button
          type='button'
          className='absolute left-3 top-3 z-[3] inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/35 px-3 py-1.5 text-[13px] text-white/92 backdrop-blur-md transition-colors hover:bg-black/45 hover:text-white'
          onClick={closeSong}
        >
          <HugeiconsIcon icon={ArrowLeft01Icon} size={17} strokeWidth={1.85} />
          <span>All tracks</span>
        </button>

        <LayoutGroup id='album-card-tracks'>
          <div className='absolute inset-x-0 bottom-0 z-[2] min-h-[148px] px-3 pb-3.5 pt-14'>
            {backdropReady ? (
              <motion.div
                initial={false}
                animate={{
                  opacity: playerReady ? 1 : 0,
                  y: playerReady ? 0 : 12
                }}
                transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                className={playerReady ? '' : 'pointer-events-none'}
              >
                <GlassSongPlayer
                  key={selected.song.title}
                  title={selected.song.title}
                  artist={artist}
                  duration={selected.song.duration}
                  backdrop={backdropRef}
                  layoutIdTitle={playerReady ? songLayoutId(selected.song.title) : undefined}
                  onReady={handlePlayerReady}
                />
              </motion.div>
            ) : null}
          </div>
        </LayoutGroup>
      </div>
    );
  }

  return (
    <div className='flex h-full w-full min-h-0 flex-col overflow-hidden bg-neutral-950/50 p-5'>
      <motion.header
        className='flex shrink-0 items-center gap-4'
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.24 }}
      >
        <div className='relative aspect-square w-16 overflow-hidden rounded-lg border border-neutral-600'>
          <Image src={coverSrc} className='rounded-lg object-cover' fill alt={albumTitle} />
        </div>
        <div className='flex min-w-0 flex-col gap-1'>
          <h2 className='truncate font-semibold text-white'>{artist}</h2>
          <h3 className='truncate text-sm font-semibold text-neutral-400'>{albumTitle}</h3>
        </div>
      </motion.header>

      <div className='relative mt-5 min-h-0 flex-1'>
        <LayoutGroup id='album-card-tracks'>
          <AnimatePresence initial={false} mode='popLayout'>
            <motion.div
              key='track-list'
              className='absolute inset-0'
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8, transition: { duration: 0.22, ease: [0.4, 0, 0.2, 1] } }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <AlbumSongList songs={songs} onSongSelect={openSong} layoutIdForSong={songLayoutId} />
            </motion.div>
          </AnimatePresence>
        </LayoutGroup>
      </div>
    </div>
  );
};

export default AlbumCardBack;
