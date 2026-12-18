import styles from './AddVideoForm.module.css'
import { useState } from 'react'

function AddVideoForm( {onAddVideo} ){

    const [videoUrl, setVideoUrl] = useState('');

    function handleSaveVideo(event){
    event.preventDefault();
    onAddVideo(videoUrl);

    }
    
    return (
        <form className={styles.addVideoForm} onSubmit={handleSaveVideo}>
            <label htmlFor="videoUrl">Youtube-link</label>
            <input id="videoUrl" name="videoUrl" type="url" placeholder="Indsæt et YouTube-link" value={videoUrl} onChange={(event) => setVideoUrl(event.target.value)}/>
            <button type="submit">Gem video</button>
        </form>
    )
};



export default AddVideoForm