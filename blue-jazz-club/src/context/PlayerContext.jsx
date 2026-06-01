import { createContext, useContext, useState, useCallback } from 'react';
import { albums, recentlyPlayed } from '../data/jazzData';

const PlayerContext = createContext(null);

export function PlayerProvider({ children }) {
  const defaultTrack = recentlyPlayed[0];
  const defaultAlbum = albums.find(a => a.id === defaultTrack.albumId);

  const [currentTrack, setCurrentTrack] = useState({
    ...defaultTrack,
    gradient: defaultAlbum?.gradient,
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0.33);
  const [isShuffled, setIsShuffled] = useState(false);
  const [repeatMode, setRepeatMode] = useState('off'); // 'off' | 'all' | 'one'
  const [isMiniPlayerVisible, setIsMiniPlayerVisible] = useState(true);

  const playTrack = useCallback((track, albumGradient) => {
    setCurrentTrack({ ...track, gradient: albumGradient });
    setIsPlaying(true);
    setProgress(0);
    setIsMiniPlayerVisible(true);
  }, []);

  const togglePlay = useCallback(() => setIsPlaying(p => !p), []);

  const toggleShuffle = useCallback(() => setIsShuffled(s => !s), []);

  const cycleRepeat = useCallback(() => {
    setRepeatMode(m => m === 'off' ? 'all' : m === 'all' ? 'one' : 'off');
  }, []);

  return (
    <PlayerContext.Provider value={{
      currentTrack,
      isPlaying,
      progress,
      setProgress,
      isShuffled,
      repeatMode,
      isMiniPlayerVisible,
      setIsMiniPlayerVisible,
      playTrack,
      togglePlay,
      toggleShuffle,
      cycleRepeat,
    }}>
      {children}
    </PlayerContext.Provider>
  );
}

export const usePlayer = () => useContext(PlayerContext);
