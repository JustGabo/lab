'use client';

import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowLeft01Icon, PlayIcon } from '@hugeicons/core-free-icons';
import CircularCarousel from './circular-carousel';
import TiltedCard, { TiltedCardLayer } from './tilted-card';
import AlbumCardBack from './album-card-back';

export type AlbumSong = {
  title: string;
  duration: string;
};

export type Album = {
  id: string;
  coverSrc: string;
  artist: string;
  albumTitle: string;
  pageBackground: string;
  carouselBackground: string;
  songs: AlbumSong[];
};

const coverLayoutId = (id: string) => `album-cover-${id}`;

type AlbumCardExperienceProps = {
  albums: Album[];
};

const AlbumCardExperience = ({ albums }: AlbumCardExperienceProps) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [cardFlipped, setCardFlipped] = useState(false);

  useEffect(() => {
    setCardFlipped(false);
  }, [selectedId]);

  const selected = useMemo(
    () => albums.find(album => album.id === selectedId) ?? null,
    [albums, selectedId]
  );

  const carouselItems = useMemo(
    () =>
      albums.map(album => ({
        src: album.coverSrc,
        alt: album.albumTitle,
        title: album.artist,
        subtitle: album.albumTitle
      })),
    [albums]
  );

  const background = selected?.pageBackground ?? albums[0]?.carouselBackground ?? '#050505';

  return (
    <motion.div
      className='relative h-screen w-full overflow-hidden'
      animate={{ backgroundColor: background }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <LayoutGroup id='album-card-root'>
        <AnimatePresence mode='popLayout' initial={false}>
          {!selected ? (
            <motion.div
              key='carousel-stage'
              className='absolute inset-0 flex items-center justify-center'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className='relative h-[min(560px,78vh)] w-full max-w-[1280px] px-4'>
                <CircularCarousel
                  items={carouselItems}
                  preset='cylinder'
                  intro='rise'
                  cardWidth={220}
                  aspectRatio={1}
                  speed={14}
                  captions={false}
                  gap={25}
                  tilt={-5}
                  curve={1}
                  perspective={2500}
                  autoplay='drift'
                  interval={3}
                  direction='left'
                  momentum={0.6}
                  snap
                  pauseOnHover
                  focusOnClick
                  draggable
                  parallax={0.35}
                  stretch={0.5}
                  fadeColor='#000000'
                  depthFade={0.55}
                  innerShade={0.6}
                  cornerRadius={12}
                  imageLayoutId={(_, index) => coverLayoutId(albums[index]?.id ?? `${index}`)}
                  onItemClick={(_, index) => {
                    const album = albums[index];
                    if (album) setSelectedId(album.id);
                  }}
                />
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={`album-${selected.id}`}
              className='absolute inset-0 flex items-center justify-center'
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                type='button'
                className='absolute left-5 top-5 z-[4] inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/35 px-3 py-1.5 text-sm text-white/90 backdrop-blur-md transition-colors hover:bg-black/50 hover:text-white'
                onClick={() => setSelectedId(null)}
              >
                <HugeiconsIcon icon={ArrowLeft01Icon} size={17} strokeWidth={1.85} />
                <span>Albums</span>
              </button>

              <TiltedCard
                imageSrc={selected.coverSrc}
                altText={selected.albumTitle}
                coverLayoutId={coverLayoutId(selected.id)}
                containerHeight='420px'
                containerWidth='420px'
                imageHeight='420px'
                imageWidth='420px'
                rotateAmplitude={16}
                scaleOnHover={1.05}
                glare={0.5}
                shadow={0.5}
                flipped={cardFlipped}
                onFlip={setCardFlipped}
                backContent={
                  <AlbumCardBack
                    songs={selected.songs}
                    artist={selected.artist}
                    albumTitle={selected.albumTitle}
                    coverSrc={selected.coverSrc}
                  />
                }
              >
                <TiltedCardLayer depth={30}>
                  <div className='relative flex h-full w-full flex-col justify-end'>
                    <div
                      className='pointer-events-none absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-black/80 via-black/30 to-transparent'
                      aria-hidden='true'
                    />
                    <div className='relative flex w-full items-end justify-between gap-4 p-5'>
                      <div className='min-w-0 flex flex-col gap-0.5'>
                        <h2 className='truncate text-lg font-semibold text-white'>{selected.artist}</h2>
                        <h3 className='truncate text-sm font-semibold text-neutral-300/90'>{selected.albumTitle}</h3>
                      </div>
                      <button
                        type='button'
                        data-tilted-card-no-flip
                        className='album-play-fab grid shrink-0 place-items-center rounded-full bg-white text-neutral-950 shadow-[0_6px_28px_rgba(0,0,0,0.38)] transition-transform hover:scale-[1.04] active:scale-95'
                        aria-label='Ver canciones del álbum'
                        onClick={event => {
                          event.stopPropagation();
                          setCardFlipped(true);
                        }}
                      >
                        <HugeiconsIcon icon={PlayIcon} size={25} strokeWidth={2.1} className='ml-0.5' />
                      </button>
                    </div>
                  </div>
                </TiltedCardLayer>
              </TiltedCard>
            </motion.div>
          )}
        </AnimatePresence>
      </LayoutGroup>
    </motion.div>
  );
};

export default AlbumCardExperience;
