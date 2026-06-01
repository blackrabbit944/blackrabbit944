import { useState } from 'react';
import { PlayerProvider, usePlayer } from './context/PlayerContext';
import HomeScreen from './screens/HomeScreen';
import SearchScreen from './screens/SearchScreen';
import LibraryScreen from './screens/LibraryScreen';
import AlbumScreen from './screens/AlbumScreen';
import NowPlaying from './components/NowPlaying';
import MiniPlayer from './components/MiniPlayer';
import styles from './App.module.css';

const NAV_ITEMS = [
  {
    id: 'home',
    label: 'Home',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/>
      </svg>
    ),
  },
  {
    id: 'search',
    label: 'Search',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
      </svg>
    ),
  },
  {
    id: 'library',
    label: 'Library',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8 12.5v-9l6 4.5-6 4.5z"/>
      </svg>
    ),
  },
];

function AppInner() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedAlbum, setSelectedAlbum] = useState(null);
  const [showNowPlaying, setShowNowPlaying] = useState(false);
  const { currentTrack } = usePlayer();

  const handleAlbumSelect = (album) => setSelectedAlbum(album);
  const handleBack = () => setSelectedAlbum(null);
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSelectedAlbum(null);
  };

  return (
    <div className={styles.app}>
      <div className={styles.screen}>
        {selectedAlbum ? (
          <AlbumScreen album={selectedAlbum} onBack={handleBack} />
        ) : activeTab === 'home' ? (
          <HomeScreen onAlbumSelect={handleAlbumSelect} />
        ) : activeTab === 'search' ? (
          <SearchScreen onAlbumSelect={handleAlbumSelect} />
        ) : (
          <LibraryScreen onAlbumSelect={handleAlbumSelect} />
        )}
      </div>

      <div className={styles.bottomArea}>
        {currentTrack && (
          <div className={styles.miniPlayerWrapper}>
            <MiniPlayer onExpand={() => setShowNowPlaying(true)} />
          </div>
        )}
        <nav className={styles.nav}>
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              className={`${styles.navBtn} ${activeTab === item.id && !selectedAlbum ? styles.navActive : ''}`}
              onClick={() => handleTabChange(item.id)}
              aria-label={item.label}
            >
              <span className={styles.navIcon}>{item.icon}</span>
              <span className={styles.navLabel}>{item.label}</span>
            </button>
          ))}
        </nav>
      </div>

      {showNowPlaying && (
        <NowPlaying onClose={() => setShowNowPlaying(false)} />
      )}
    </div>
  );
}

export default function App() {
  return (
    <PlayerProvider>
      <AppInner />
    </PlayerProvider>
  );
}
