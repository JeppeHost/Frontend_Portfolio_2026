import VideoCard from './components/VideoCard'
import styles from './App.module.css'

function App() {

  return (
    <main>
    <h1>Mit videobibliotek</h1>
    <div className={styles.videoGrid}>
    <VideoCard
    title="It's Not Them, It's YOU (Sorry...)" 
    channel="JulienHimself"
    thumbnail="/thumbnail.avif"
    />

    <VideoCard 
    title="The Craziest Drive Thru Moments In My 600lb Life" 
    channel="Big Craig"
    thumbnail="/thumbnail2.avif"
    />
    </div>
    </main>
    
  )
}

export default App
