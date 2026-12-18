import styles from './VideoCard.module.css'

function VideoCard({ title, channel, thumbnail }) {
  return (
    <article className={styles.videoCard}>
      {thumbnail ? (
        <img className={styles.thumbnail} src={thumbnail} alt="" loading="lazy" />
      ) : (
        <div className={styles.thumbnail} aria-hidden="true" />
      )}
      <div className={styles.details}>
        <h2>{title}</h2>
        <p>{channel}</p>
      </div>
    </article>
  )
}

export default VideoCard
