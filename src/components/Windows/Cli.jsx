import React from 'react';
import MacWindow from './MacWindow'
import { ReactTerminal } from 'react-terminal'
import "./cli.scss"

const Cli = ({ windowName, setWindowsState }) => {    
    const commands = {
    whoami: "jackharper",
    cd: (directory) => `changed path to ${directory}`
  };

    return (
        <MacWindow  windowName={windowName} setWindowsState={setWindowsState} >
            <div className="cli-window">
                <ReactTerminal
                    commands={commands}
                    welcomeMessage="Welcome to the terminal! Type 'help' for commands."
                    promptStyle={{ color: 'lightgreen' }}
                    promptLevel={'priyanshuhalder:~$' }
                    promptLevelStyle={{ color: "#03861b" }}
                />
            </div>
        </MacWindow>
    );
}

export default Cli;
