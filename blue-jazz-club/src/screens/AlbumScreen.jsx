import { usePlayer } from '../context/PlayerContext';
import AlbumArt from '../components/AlbumArt';
import styles from './AlbumScreen.module.css';

export default function AlbumScreen({ album, onBack }) {
  const { playTrack, currentTrack, isPlaying } = usePlayer();

  if (!album) return null;

  return (
    <div className={styles.screen}>
      <div
        className={styles.hero}
        style={{ background: `linear-gradient(180deg, ${album.gradient[0]} 0%, #0a0a14 100%)` }}
      >
        <div className={styles.ambience} style={{ background: `radial-gradient(ellipse at 50% 0%, ${album.gradient[1]}50 0%, transparent 70%)` }} />

        <div className={styles.topBar}>
          <button className={styles.backBtn} onClick={onBack} aria-label="Go back">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
          <button className={styles.moreBtn} aria-label="More">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/>
            </svg>
          </button>
        </div>

        <div className={styles.artWrapper}>
          <AlbumArt gradient={album.gradient} size={200} title={album.title} />
        </div>

        <div className={styles.heroInfo}>
          <h1 className={styles.albumTitle}>{album.title}</h1>
          <p className={styles.albumArtist}>{album.artist}</p>
          {album.year && <p className={styles.albumMeta}>Album · {album.year} · {album.tracks.length} tracks</p>}
        </div>
      </div>

      <div className={styles.actions}>
        <div className={styles.actionLeft}>
          <button className={styles.likeBtn} aria-label="Like">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
          <button className={styles.downloadBtn} aria-label="Download">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="7 10 12 15 17 10"/>
              <line x1="12" y1="15" x2="12" y2="3"/>
            </svg>
          </button>
        </div>
        <button
          className={styles.playAllBtn}
          onClick={() => playTrack(album.tracks[0], album.gradient)}
        >
          <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5,3 19,12 5,21"/></svg>
        </button>
      </div>

      <div className={styles.tracklist}>
        {album.tracks.map((track, i) => {
          const isActive = currentTrack?.id === track.id;
          return (
            <button
              key={track.id}
              className={`${styles.trackRow} ${isActive ? styles.activeTrack : ''}`}
              onClick={() => playTrack(track, album.gradient)}
            >
              <div className={styles.trackLeft}>
                {isActive && isPlaying ? (
                  <div className={styles.equalizer}>
                    <span /><span /><span />
                  </div>
                ) : (
                  <span className={styles.trackNum}>{i + 1}</span>
                )}
              </div>
              <div className={styles.trackInfo}>
                <span className={styles.trackTitle}>{track.title}</span>
                <span className={styles.trackArtist}>{track.artist}</span>
              </div>
              <span className={styles.trackDuration}>{track.duration}</span>
              <button
                className={styles.trackMore}
                onClick={e => e.stopPropagation()}
                aria-label="Track options"
              >
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/>
                </svg>
              </button>
            </button>
          );
        })}
      </div>

      <div className={styles.bottomPad} />
    </div>
  );
}
