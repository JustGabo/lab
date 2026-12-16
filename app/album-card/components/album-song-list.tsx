'use client';

import { motion } from 'framer-motion';
import AnimatedList, { type AnimatedListEntry, type AnimatedListItem } from './animated-list';

export type AlbumSong = {
  title: string;
  duration: string;
};

type AlbumSongListProps = {
  songs: AlbumSong[];
  onSongSelect?: (song: AlbumSong, index: number) => void;
  layoutIdForSong?: (title: string) => string;
};

const toItems = (songs: AlbumSong[]): AnimatedListEntry[] =>
  songs.map(song => ({
    id: song.title,
    title: song.title,
    meta: song.duration
  }));

const AlbumSongList = ({ songs, onSongSelect, layoutIdForSong }: AlbumSongListProps) => {
  const items = toItems(songs);

  const handleSelect = (item: AnimatedListItem, index: number) => {
    const song = songs[index];
    if (song) onSongSelect?.(song, index);
  };

  return (
    <div className='h-full min-h-0' data-tilted-card-no-flip>
      <AnimatedList
        items={items}
        onItemSelect={handleSelect}
        renderItem={(item, index) => {
          const entry: AnimatedListEntry =
            item !== null && typeof item === 'object' ? item : { title: item };
          return (
            <>
              <div className='flex min-w-0 flex-1 items-center gap-5'>
                <span className='text-sm text-neutral-400'>{index + 1}</span>
                {layoutIdForSong && typeof entry.title === 'string' ? (
                  <motion.span
                    layoutId={layoutIdForSong(entry.title)}
                    className='album-card-track-title truncate text-sm text-neutral-400'
                    transition={{ type: 'spring', stiffness: 420, damping: 36, mass: 0.85 }}
                  >
                    {entry.title}
                  </motion.span>
                ) : (
                  <span className='album-card-track-title truncate text-sm text-neutral-400'>{entry.title}</span>
                )}
              </div>
              {entry.meta ? (
                <span className='shrink-0 text-sm tabular-nums text-neutral-400'>{entry.meta}</span>
              ) : null}
            </>
          );
        }}
        animation='slide'
        theme='dark'
        width='100%'
        maxHeight='100%'
        radius={0}
        gap={12}
        stagger={0.05}
        fadeSize={40}
        frame={false}
        showGradients
        displayScrollbar
        enableSelection={false}
        selectOnHover={false}
        enableArrowNavigation={false}
        loop={false}
        animateOnce={false}
        initialSelectedIndex={-1}
        className='album-card-animated-list h-full min-h-0'
        itemClassName='album-card-track-item'
      />
    </div>
  );
};

export default AlbumSongList;
