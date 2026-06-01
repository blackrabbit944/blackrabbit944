import { useState, useCallback } from 'react';
import { usePlayer } from '../context/PlayerContext';
import AlbumArt from './AlbumArt';
import styles from './NowPlaying.module.css';

function formatTime(ratio, totalSecs = 340) {
  const secs = Math.floor(ratio * totalSecs);
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function NowPlaying({ onClose }) {
  const {
    currentTrack,
    isPlaying,
    progress,
    setProgress,
    isShuffled,
    repeatMode,
    togglePlay,
    toggleShuffle,
    cycleRepeat,
  } = usePlayer();

  const [liked, setLiked] = useState(false);
  const [dragging, setDragging] = useState(false);

  const handleSeek = useCallback((e) => {
    const bar = e.currentTarget;
    const rect = bar.getBoundingClientRect();
    const x = (e.type === 'touchmove' || e.type === 'touchstart')
      ? e.touches[0].clientX
      : e.clientX;
    const ratio = Math.max(0, Math.min(1, (x - rect.left) / rect.width));
    setProgress(ratio);
  }, [setProgress]);

  if (!currentTrack) return null;

  const g0 = currentTrack.gradient?.[0] ?? '#0a1628';
  const g1 = currentTrack.gradient?.[1] ?? '#1a3a6e';

  return (
    <div className={styles.overlay} style={{ background: `linear-gradient(180deg, ${g0} 0%, #0a0a14 100%)` }}>
      <div className={styles.ambience} style={{ background: `radial-gradient(ellipse at 50% 0%, ${g1}55 0%, transparent 70%)` }} />

      <div className={styles.header}>
        <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="6 9 12 15 18 9"/>
          </svg>
        </button>
        <div className={styles.headerText}>
          <span className={styles.headerLabel}>Now Playing</span>
          <span className={styles.headerSub}>{currentTrack.album || 'Blue Jazz Club'}</span>
        </div>
        <button className={styles.moreBtn} aria-label="More options">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/>
          </svg>
        </button>
      </div>

      <div className={styles.artContainer}>
        <AlbumArt
          gradient={currentTrack.gradient}
          size={260}
          spinning={isPlaying}
          title={currentTrack.title}
        />
        <div className={styles.artGlow} style={{ background: `radial-gradient(circle, ${g1}60 0%, transparent 70%)` }} />
      </div>

      <div className={styles.trackInfo}>
        <div className={styles.titleRow}>
          <div>
            <h2 className={styles.trackTitle}>{currentTrack.title}</h2>
            <p className={styles.trackArtist}>{currentTrack.artist}</p>
          </div>
          <button
            className={`${styles.likeBtn} ${liked ? styles.liked : ''}`}
            onClick={() => setLiked(l => !l)}
            aria-label={liked ? 'Unlike' : 'Like'}
          >
            <svg viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
        </div>
      </div>

      <div className={styles.seekArea}>
        <div
          className={styles.progressBar}
          onClick={handleSeek}
          onMouseDown={() => setDragging(true)}
          onMouseUp={() => setDragging(false)}
          onMouseMove={e => dragging && handleSeek(e)}
          onTouchStart={handleSeek}
          onTouchMove={handleSeek}
        >
          <div className={styles.progressTrack}>
            <div className={styles.progressFill} style={{ width: `${progress * 100}%` }} />
            <div className={styles.progressThumb} style={{ left: `${progress * 100}%` }} />
          </div>
        </div>
        <div className={styles.timeRow}>
          <span>{formatTime(progress)}</span>
          <span>{formatTime(1)}</span>
        </div>
      </div>

      <div className={styles.controls}>
        <button
          className={`${styles.secondaryBtn} ${isShuffled ? styles.active : ''}`}
          onClick={toggleShuffle}
          aria-label="Shuffle"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="16 3 21 3 21 8"/>
            <line x1="4" y1="20" x2="21" y2="3"/>
            <polyline points="21 16 21 21 16 21"/>
            <line x1="15" y1="15" x2="21" y2="21"/>
          </svg>
          {isShuffled && <span className={styles.dot} />}
        </button>

        <button className={styles.prevBtn} aria-label="Previous">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <polygon points="19,20 9,12 19,4"/>
            <rect x="5" y="4" width="3" height="16"/>
          </svg>
        </button>

        <button className={styles.playBtn} onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'}>
          {isPlaying ? (
            <svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
          )}
        </button>

        <button className={styles.nextBtn} aria-label="Next">
          <svg viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5,4 15,12 5,20"/>
            <rect x="16" y="4" width="3" height="16"/>
          </svg>
        </button>

        <button
          className={`${styles.secondaryBtn} ${repeatMode !== 'off' ? styles.active : ''}`}
          onClick={cycleRepeat}
          aria-label="Repeat"
        >
          {repeatMode === 'one' ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="17 1 21 5 17 9"/>
              <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
              <polyline points="7 23 3 19 7 15"/>
              <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
              <text x="10" y="17" fontSize="7" fill="currentColor" stroke="none" fontWeight="bold">1</text>
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="17 1 21 5 17 9"/>
              <path d="M3 11V9a4 4 0 0 1 4-4h14"/>
              <polyline points="7 23 3 19 7 15"/>
              <path d="M21 13v2a4 4 0 0 1-4 4H3"/>
            </svg>
          )}
          {repeatMode !== 'off' && <span className={styles.dot} />}
        </button>
      </div>

      <div className={styles.footer}>
        <button className={styles.footerBtn} aria-label="Queue">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="8" y1="6" x2="21" y2="6"/>
            <line x1="8" y1="12" x2="21" y2="12"/>
            <line x1="8" y1="18" x2="21" y2="18"/>
            <line x1="3" y1="6" x2="3.01" y2="6"/>
            <line x1="3" y1="12" x2="3.01" y2="12"/>
            <line x1="3" y1="18" x2="3.01" y2="18"/>
          </svg>
        </button>
        <button className={styles.footerBtn} aria-label="Airplay">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 17H3a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-2"/>
            <polygon points="12 15 17 21 7 21"/>
          </svg>
        </button>
        <button className={styles.footerBtn} aria-label="Share">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
