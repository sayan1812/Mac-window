import React from 'react'
import MacWindow from './MacWindow'
import "./spotify.scss"

function Spotify( { windowName, setWindowsState }) {
  return (
    <MacWindow windowName={windowName} setWindowsState={setWindowsState}>
        <div className="spotify-window">
          <iframe 
          data-testid="embed-iframe" 
          style={{ borderRadius: "12px" }} 
          src="https://open.spotify.com/embed/playlist/2T1eYZQWts1hWSz4OBES20?utm_source=generator=0" 
          width="80%" 
          height="152" 
          frameBorder={0} 
          allowfullscreen=""
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
          loading="lazy"
          ></iframe>
        </div>
    </MacWindow>
  )
}

export default Spotify
