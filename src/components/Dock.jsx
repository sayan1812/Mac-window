import React from 'react'
import "./dock.scss"

function Dock({ windowsStates, setWindowsStates }) {
  return (
    <footer className="dock" >
      <div
        onClick={() => { setWindowsStates(state => ({ ...state, github: true })) }}
        className={`icon github ${windowsStates.github ? 'active' : ''}`}><img src="/doc-icons/github.svg" alt="" /></div>
      <div
        onClick={() => { setWindowsStates(state => ({ ...state, note: true })) }}
        className={`icon note ${windowsStates.note ? 'active' : ''}`}><img src="/doc-icons/note.svg" alt="" /></div>
      <div
        onClick={() => { setWindowsStates(state => ({ ...state, resume: true })) }}
        className={`icon pdf ${windowsStates.resume ? 'active' : ''}`}><img src="/doc-icons/pdf.svg" alt="" /></div>
      <div
        onClick={() => { window.open("https://calendar.google.com/", "_blank") }}

        className="icon calender"><img src="/doc-icons/calender.svg" alt="" /></div>
      <div
        onClick={() => { setWindowsStates(state => ({ ...state, spotify: true })) }}
        className={`icon spotify ${windowsStates.spotify ? 'active' : ''}`}><img src="/doc-icons/spotify.svg" alt="" /></div>
      <div
        onClick={() => { window.open("mailto:ankur@example.com", "_blank") }}
        className="icon mail"><img src="/doc-icons/mail.svg" alt="" /></div>
      <div
        onClick={() => { window.open("https://www.google.com/search?q=priyanshu-halder-849933278", "_blank") }}

        className="icon link"><img src="/doc-icons/link.svg" alt="" /></div>
      <div
        onClick={() => { setWindowsStates(state => ({ ...state, cli: true })) }}
        className="icon cli"><img src="/doc-icons/cli.svg" alt="" /></div>
    </footer>
  )
}

export default Dock
