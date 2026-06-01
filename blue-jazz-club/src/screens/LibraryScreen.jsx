import { useState } from 'react';
import AlbumArt from '../components/AlbumArt';
import { albums, artists } from '../data/jazzData';
import styles from './LibraryScreen.module.css';

const TABS = ['Albums', 'Artists', 'Playlists'];

const savedPlaylists = [
  { id: 'sp1', name: 'My Jazz Favorites', count: 12, gradient: ['#0a1628', '#1a3a6e'] },
  { id: 'sp2', name: 'Late Night Vibes', count: 8, gradient: ['#1a0a3e', '#3a1a8e'] },
  { id: 'sp3', name: 'Sunday Morning', count: 15, gradient: ['#0a2e1a', '#1a6e3a'] },
];

export default function LibraryScreen({ onAlbumSelect }) {
  const [activeTab, setActiveTab] = useState('Albums');

  return (
    <div className={styles.screen}>
      <div className={styles.header}>
        <h1 className={styles.title}>Your Library</h1>
        <button className={styles.addBtn} aria-label="Create playlist">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
        </button>
      </div>

      <div className={styles.tabs}>
        {TABS.map(tab => (
          <button
            key={tab}
            className={`${styles.tab} ${activeTab === tab ? styles.activeTab : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className={styles.content}>
        {activeTab === 'Albums' && (
          <div className={styles.list}>
            {albums.map(album => (
              <button key={album.id} className={styles.listRow} onClick={() => onAlbumSelect(album)}>
                <AlbumArt gradient={album.gradient} size={56} title={album.title} />
                <div className={styles.rowInfo}>
                  <span className={styles.rowTitle}>{album.title}</span>
                  <span className={styles.rowSub}>{album.artist} · {album.year}</span>
                </div>
                <svg className={styles.chevron} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <polyline points="9 18 15 12 9 6"/>
                </svg>
              </button>
            ))}
          </div>
        )}

        {activeTab === 'Artists' && (
          <div className={styles.artistGrid}>
            {artists.map(artist => (
              <div key={artist.id} className={styles.artistCard}>
                <div
                  className={styles.artistAvatar}
                  style={{ background: `linear-gradient(135deg, ${artist.gradient[0]}, ${artist.gradient[1]})` }}
                >
                  <span>{artist.name.split(' ').map(w => w[0]).join('')}</span>
                </div>
                <p className={styles.artistName}>{artist.name}</p>
                <p className={styles.artistGenre}>{artist.genre}</p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'Playlists' && (
          <div className={styles.list}>
            <button className={styles.createRow}>
              <div className={styles.createIcon}>
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/></svg>
              </div>
              <div className={styles.rowInfo}>
                <span className={styles.rowTitle}>Create Playlist</span>
                <span className={styles.rowSub}>Start a new collection</span>
              </div>
            </button>
            {savedPlaylists.map(pl => (
              <div key={pl.id} className={styles.listRow}>
                <div
                  className={styles.playlistArt}
                  style={{ background: `linear-gradient(135deg, ${pl.gradient[0]}, ${pl.gradient[1]})` }}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5">
                    <path d="M9 18V5l12-2v13"/>
                    <circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
                  </svg>
                </div>
                <div className={styles.rowInfo}>
                  <span className={styles.rowTitle}>{pl.name}</span>
                  <span className={styles.rowSub}>{pl.count} tracks</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className={styles.bottomPad} />
    </div>
  );
}
