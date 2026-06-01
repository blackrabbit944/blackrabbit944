import { usePlayer } from '../context/PlayerContext';
import AlbumArt from '../components/AlbumArt';
import { albums, featuredPlaylists, recentlyPlayed } from '../data/jazzData';
import styles from './HomeScreen.module.css';

function GreetingHeader() {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good Morning' : hour < 18 ? 'Good Afternoon' : 'Good Evening';
  return (
    <div className={styles.header}>
      <div>
        <p className={styles.greeting}>{greeting}</p>
        <h1 className={styles.brand}>Blue Jazz Club</h1>
      </div>
      <div className={styles.avatar}>
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/></svg>
      </div>
    </div>
  );
}

function RecentRow() {
  const { playTrack } = usePlayer();
  const recentAlbums = albums.slice(0, 4);
  return (
    <div className={styles.recentGrid}>
      {recentAlbums.map(album => (
        <button
          key={album.id}
          className={styles.recentCard}
          style={{ background: `linear-gradient(135deg, ${album.gradient[0]}, ${album.gradient[1]})` }}
          onClick={() => playTrack(album.tracks[0], album.gradient)}
        >
          <div className={styles.recentArt}>
            <AlbumArt gradient={album.gradient} size={40} title={album.title} />
          </div>
          <span className={styles.recentTitle}>{album.title}</span>
        </button>
      ))}
    </div>
  );
}

function FeaturedSection({ onAlbumSelect }) {
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>Featured Playlists</h2>
      <div className={styles.horizontalScroll}>
        {featuredPlaylists.map(pl => (
          <div key={pl.id} className={styles.featuredCard} onClick={() => onAlbumSelect(pl)}>
            <div
              className={styles.featuredArt}
              style={{ background: `linear-gradient(145deg, ${pl.gradient[0]}, ${pl.gradient[1]})` }}
            >
              <div className={styles.featuredArtInner}>
                <svg viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5">
                  <path d="M9 18V5l12-2v13"/>
                  <circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
                </svg>
              </div>
              <div className={styles.trackCount}>{pl.tracks} tracks</div>
            </div>
            <p className={styles.featuredTitle}>{pl.title}</p>
            <p className={styles.featuredDesc}>{pl.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function AlbumsSection({ onAlbumSelect }) {
  return (
    <section className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Classic Albums</h2>
        <button className={styles.seeAll}>See all</button>
      </div>
      <div className={styles.horizontalScroll}>
        {albums.map(album => (
          <div key={album.id} className={styles.albumCard} onClick={() => onAlbumSelect(album)}>
            <AlbumArt gradient={album.gradient} size={130} title={album.title} />
            <p className={styles.albumTitle}>{album.title}</p>
            <p className={styles.albumArtist}>{album.artist}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function RecentlyPlayedSection() {
  const { playTrack } = usePlayer();
  return (
    <section className={styles.section}>
      <h2 className={styles.sectionTitle}>Recently Played</h2>
      <div className={styles.trackList}>
        {recentlyPlayed.map((track, i) => {
          const album = albums.find(a => a.id === track.albumId);
          return (
            <button
              key={track.id}
              className={styles.trackRow}
              onClick={() => playTrack(track, album?.gradient)}
            >
              <span className={styles.trackNum}>{i + 1}</span>
              <AlbumArt gradient={album?.gradient} size={44} title={track.title} />
              <div className={styles.trackInfo}>
                <span className={styles.trackTitle}>{track.title}</span>
                <span className={styles.trackMeta}>{track.artist} · {track.album}</span>
              </div>
              <span className={styles.trackDuration}>{track.duration}</span>
            </button>
          );
        })}
      </div>
    </section>
  );
}

export default function HomeScreen({ onAlbumSelect }) {
  return (
    <div className={styles.screen}>
      <GreetingHeader />
      <RecentRow />
      <FeaturedSection onAlbumSelect={onAlbumSelect} />
      <AlbumsSection onAlbumSelect={onAlbumSelect} />
      <RecentlyPlayedSection />
      <div className={styles.bottomPad} />
    </div>
  );
}
