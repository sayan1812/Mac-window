import { useState } from 'react'
import "./app.scss"
import Dock from './components/Dock'
import Nav from './components/Nav'
import Github from './components/Windows/Github'
import Note from './components/Windows/Note'
import Resume from './components/Windows/Resume'
import Spotify from './components/Windows/Spotify'
import Cli from './components/Windows/Cli'



function App() {
  const [windowsStates, setWindowsStates] = useState({
      github: false,
      note: false,
      resume: false,
      spotify: false,
      cli: false,
      calendar: false,
      mail: false
    })
  return (
    
    <main>
      <Nav />
    
      <Dock windowsStates={windowsStates} setWindowsStates={setWindowsStates} />

      {windowsStates.github && <Github windowName="github" windowsState={windowsStates} setWindowsState={setWindowsStates} />}

      {windowsStates.note && <Note windowName="note" windowsState={windowsStates.note} setWindowsState={setWindowsStates} />}

      {windowsStates.resume && <Resume windowName="resume" windowsState={windowsStates.resume} setWindowsState={setWindowsStates} />}

      {windowsStates.spotify&& <Spotify windowName="spotify" windowsState={windowsStates.spotify} setWindowsState={setWindowsStates} />}

      {windowsStates.cli && <Cli windowName="cli" windowsState={windowsStates.cli} setWindowsState={setWindowsStates} />}


    </main>
  )
}

export default App
