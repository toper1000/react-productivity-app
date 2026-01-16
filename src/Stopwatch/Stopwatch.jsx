import styles from "./Stopwatch.module.css";
import React, { useState, useEffect, useRef } from "react";

function Stopwatch() {

    const [date, setDate] = useState(new Date());
    let startTime = useRef(null);
    let interval = useRef(null);
    let isRunning = useRef(false);
    let elapsedTime = useRef(0);

    useEffect(() => {
        return () => clearInterval(interval.current);
    }, []);

    function startStopwatch() {
        if (isRunning.current === false) {
            startTime.current = Date.now() - elapsedTime.current;
            interval.current = setInterval(() => {
                elapsedTime.current = Date.now() - startTime.current;
                setDate(new Date());
            }, 10);
            isRunning.current = true;
        }
    }
    function stopStopwatch() {
        if (isRunning.current === true) {
            clearInterval(interval.current);
            isRunning.current = false;
        }
    }
    function resetStopwatch() {
        stopStopwatch();
        elapsedTime.current = 0;
        setDate(new Date());  
    }

    let miliseconds = Math.floor((elapsedTime.current % 1000) / 10);
    let seconds = Math.floor((elapsedTime.current / 1000) % 60);
    let minutes = Math.floor((elapsedTime.current / 60000) % 60);

    return(
        <div className={styles.stopwatchBox}>
            <p className={styles.stopwatchDisplay}>{minutes.toString().padStart(2, "0")}:{seconds.toString().padStart(2, "0")}:{miliseconds.toString().padStart(2, "0")}</p>
            <div>
                <button className={styles.stopwatchStart} onClick={startStopwatch}>Start</button>
                <button className={styles.stopwatchStop} onClick={stopStopwatch}>Stop</button>
                <button className={styles.stopwatchReset} onClick={resetStopwatch}>Reset</button>
            </div>
        </div>
    );
}

export default Stopwatch;