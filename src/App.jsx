import { API_BASE } from './api';
import VideoCard from './components/VideoCard'
import styles from './App.module.css'
import AddVideoForm from './components/AddVideoForm'
import Login from './components/Login';
import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router'

function App() {
  const [token, setToken] = useState(null);

  const [videos, setVideos] = useState([]);

  const [search, setSearch] = useState('');

  const [isLoading, setIsLoading] = useState(false);

  const [error, setError] = useState('');
   
  async function handleAddVideo(url) {
  try {
    const response = await fetch(`${API_BASE}/saved-videos/`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          youtubeUrl: url,
        }),
      }
    );

    if (!response.ok) {
      throw new Error('Kunne ikke hente videoen');
    }

    const video = await response.json();

    const newVideo = {
      id: crypto.randomUUID(),
      title: video.title,
      channel: video.channelTitle,
      thumbnail: video.thumbnailUrl,
    };

    setVideos((previousVideos) => [...previousVideos, newVideo]);
  } catch (error) {
    alert(error.message);
  }
}

useEffect(() => {
  if (!token) {
    setVideos([]);
    return;
  }

  const controller = new AbortController();

  async function fetchVideos() {
    setIsLoading(true);
    setError('');
    try {
      const response = await fetch(
        `${API_BASE}/saved-videos/`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          signal: controller.signal,
        }
      );

      if (!response.ok) {
        throw new Error('Kunne ikke hente dine gemte videoer');
      }

      const savedVideos = await response.json();

      setVideos(
        savedVideos.map((savedVideo) => ({
          id: savedVideo.id,
          title: savedVideo.videoTitle,
          channel: savedVideo.channelTitle,
          thumbnail: savedVideo.thumbnailUrl,
        }))
      );
    } catch (error) {
      if (error.name !== 'AbortError') {
        setError(error.message);
      }
    } finally {
      if(!controller.signal.aborted){
        setIsLoading(false);
      }
    }
  }

  fetchVideos();

  return () => controller.abort();
}, [token]);


const filteredVideos = videos.filter((video) => video.title.toLowerCase().includes(search.trim().toLowerCase()));

  return (
  <main className={styles.page}>
    <header className={styles.header}>
      <h1>Mine gemte videoer</h1>
      {token && (
        <button className={styles.logout} onClick={() => setToken(null)}>
          Log ud
        </button>
      )}
    </header>

    <Routes>
      <Route
        path="/"
        element={<Navigate to="/videos" replace />}
      />

      <Route
        path="/login"
        element={
          token
            ? <Navigate to="/videos" replace />
            : <Login onLogin={setToken} />
        }
      />

      <Route
        path="/videos"
        element={
          token ? (
            <section className={styles.library} aria-label="Gemte videoer">
              <AddVideoForm onAddVideo={handleAddVideo} />

              <input
                className={styles.searchInput}
                type="search"
                aria-label="Søg i dine gemte videoer"
                placeholder="Søg efter titel"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />

              {isLoading && <p role="status">Henter videoer…</p>}
              {error && <p role="alert">{error}</p>}

              {!isLoading && videos.length > 0 && filteredVideos.length === 0 && (
                <p>Ingen videoer matcher din søgning.</p>
              )}
              <div className={styles.videoGrid}>
                {filteredVideos.map((video) => (
                  <VideoCard
                    key={video.id}
                    title={video.title}
                    channel={video.channel}
                    thumbnail={video.thumbnail}
                  />
                ))}
              </div>
            </section>
          ) : (
            <Navigate to="/login" replace />
          )
        }
      />

      <Route
        path="*"
        element={<p>Siden findes ikke.</p>}
      />
    </Routes>
  </main>
);

};

export default App;
