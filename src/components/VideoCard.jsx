import styles from './VideoCard.module.css'

function VideoCard({ title, channel, thumbnail }){
    return (
        <div className={styles.videoCard}>
            <img src={thumbnail} alt={`Thumbnail til ${title}`}/>
        <h2>{title}</h2>
        <p>{channel}</p>
        </div>

    )
}

export default VideoCard;