import { usePlayer } from '../context/PlayerContext';
import AlbumArt from './AlbumArt';
import styles from './MiniPlayer.module.css';

export default function MiniPlayer({ onExpand }) {
  const { currentTrack, isPlaying, togglePlay } = usePlayer();
  if (!currentTrack) return null;

  return (
    <div className={styles.container} onClick={onExpand}>
      <div
        className={styles.bg}
        style={{
          background: `linear-gradient(135deg, ${currentTrack.gradient?.[0] ?? '#0a1628'}, ${currentTrack.gradient?.[1] ?? '#1a3a6e'})`,
        }}
      />
      <div className={styles.progress} />
      <div className={styles.inner}>
        <AlbumArt
          gradient={currentTrack.gradient}
          size={44}
          spinning={isPlaying}
          title={currentTrack.title}
        />
        <div className={styles.info}>
          <span className={styles.title}>{currentTrack.title}</span>
          <span className={styles.artist}>{currentTrack.artist}</span>
        </div>
        <div className={styles.controls}>
          <button
            className={styles.btn}
            onClick={e => { e.stopPropagation(); togglePlay(); }}
            aria-label={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? (
              <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
            )}
          </button>
          <button className={styles.btn} onClick={e => e.stopPropagation()} aria-label="Next">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <polygon points="5,4 15,12 5,20"/>
              <rect x="16" y="4" width="3" height="16"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
