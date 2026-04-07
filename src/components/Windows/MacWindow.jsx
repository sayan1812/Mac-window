import React from 'react'
import { Rnd } from 'react-rnd'
import "./macwindow.scss"

function MacWindow({ children, width = "40vw", height = "75vh" ,windowName,setWindowsState}) {
  return (
    <Rnd
      default={{
        height: height,
        width: width,
        x: 50,
        y: 100,
      }}
    >
      <div className="window">

        <div className="nav">
          <div className="dots">
            <div onClick={() => setWindowsState(state => ({ ...state, [windowName]: false }))} className="dot red"></div>
            <div className="dot yellow"></div>
            <div className="dot green"></div>
          </div>
          <div className="title"><p>priyanshuhalder ~ disk : c</p></div>
        </div>
        <div className="main-content">
          {children}
        </div>
      </div>
    </Rnd>
  )
}

export default MacWindow
