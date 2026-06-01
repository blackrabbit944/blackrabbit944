import styles from './AlbumArt.module.css';

export default function AlbumArt({ gradient = ['#0a1628', '#1a3a6e'], size = 200, spinning = false, title = '' }) {
  const initial = title ? title[0].toUpperCase() : 'J';

  return (
    <div
      className={`${styles.container} ${spinning ? styles.spinning : ''}`}
      style={{
        width: size,
        height: size,
        background: `radial-gradient(circle at 30% 30%, ${gradient[1]}, ${gradient[0]})`,
      }}
    >
      <div className={styles.vinyl}>
        <div className={styles.grooves} />
        <div className={styles.label}>
          <span className={styles.initial}>{initial}</span>
        </div>
        <div className={styles.hole} />
      </div>
    </div>
  );
}
