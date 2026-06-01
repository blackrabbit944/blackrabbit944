import { useState } from 'react';
import { usePlayer } from '../context/PlayerContext';
import AlbumArt from '../components/AlbumArt';
import { albums, artists } from '../data/jazzData';
import styles from './SearchScreen.module.css';

const genres = [
  { name: 'Modal Jazz', gradient: ['#0a1628', '#1a3a6e'] },
  { name: 'Bebop', gradient: ['#1a0a3e', '#3a1a8e'] },
  { name: 'Cool Jazz', gradient: ['#0a2e1a', '#1a6e3a'] },
  { name: 'Hard Bop', gradient: ['#2e1a0a', '#6e3a1a'] },
  { name: 'Free Jazz', gradient: ['#2e0a2e', '#6e1a6e'] },
  { name: 'Bossa Nova', gradient: ['#1a2e0a', '#3a6e1a'] },
  { name: 'Fusion', gradient: ['#0a2e2e', '#1a6e6e'] },
  { name: 'Post-Bop', gradient: ['#1a1a2e', '#3a3a6e'] },
];

export default function SearchScreen({ onAlbumSelect }) {
  const [query, setQuery] = useState('');
  const { playTrack } = usePlayer();

  const q = query.toLowerCase().trim();
  const matchingAlbums = q ? albums.filter(a =>
    a.title.toLowerCase().includes(q) || a.artist.toLowerCase().includes(q)
  ) : [];
  const matchingArtists = q ? artists.filter(a => a.name.toLowerCase().includes(q)) : [];

  const hasResults = matchingAlbums.length > 0 || matchingArtists.length > 0;

  return (
    <div className={styles.screen}>
      <div className={styles.headerArea}>
        <h1 className={styles.title}>Search</h1>
        <div className={styles.searchBox}>
          <svg className={styles.searchIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            className={styles.input}
            type="text"
            placeholder="Artists, albums, tracks…"
            value={query}
            onChange={e => setQuery(e.target.value)}
            autoComplete="off"
            spellCheck={false}
          />
          {query && (
            <button className={styles.clearBtn} onClick={() => setQuery('')} aria-label="Clear">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
            </button>
          )}
        </div>
      </div>

      {!q ? (
        <div className={styles.genreSection}>
          <h2 className={styles.sectionTitle}>Browse by Genre</h2>
          <div className={styles.genreGrid}>
            {genres.map(g => (
              <div
                key={g.name}
                className={styles.genreCard}
                style={{ background: `linear-gradient(135deg, ${g.gradient[0]}, ${g.gradient[1]})` }}
              >
                <span className={styles.genreName}>{g.name}</span>
              </div>
            ))}
          </div>
        </div>
      ) : hasResults ? (
        <div className={styles.results}>
          {matchingAlbums.length > 0 && (
            <section>
              <h2 className={styles.sectionTitle}>Albums</h2>
              {matchingAlbums.map(album => (
                <button key={album.id} className={styles.resultRow} onClick={() => onAlbumSelect(album)}>
                  <AlbumArt gradient={album.gradient} size={50} title={album.title} />
                  <div className={styles.resultInfo}>
                    <span className={styles.resultTitle}>{album.title}</span>
                    <span className={styles.resultSub}>Album · {album.artist}</span>
                  </div>
                  <svg className={styles.chevron} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                </button>
              ))}
            </section>
          )}
          {matchingArtists.length > 0 && (
            <section style={{ marginTop: 16 }}>
              <h2 className={styles.sectionTitle}>Artists</h2>
              {matchingArtists.map(artist => (
                <div key={artist.id} className={styles.resultRow}>
                  <div
                    className={styles.artistCircle}
                    style={{ background: `linear-gradient(135deg, ${artist.gradient[0]}, ${artist.gradient[1]})` }}
                  >
                    {artist.name[0]}
                  </div>
                  <div className={styles.resultInfo}>
                    <span className={styles.resultTitle}>{artist.name}</span>
                    <span className={styles.resultSub}>Artist · {artist.genre}</span>
                  </div>
                </div>
              ))}
            </section>
          )}
        </div>
      ) : (
        <div className={styles.empty}>
          <svg viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5">
            <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <p>No results for "{query}"</p>
        </div>
      )}

      <div className={styles.bottomPad} />
    </div>
  );
}
