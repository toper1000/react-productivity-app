import React, {useState, useEffect, useRef} from 'react';
import PieTimer from './PieTimer.jsx';
import CycleTracker from './CycleTracker.jsx';
import SettingsMenu from "./SettingsMenu.jsx"
import styles from "./Pomodoro.module.css";
import bellSoundFile from '../assets/bell.mp3';

function Pomodoro() {
    const [date, setDate] = useState(Date.now());
    const [isPlayVisible, setPlayVisible] = useState(true);
    const [showSettings, setShowSettings] = useState(false);
    const [workTime, setWorkTime] = useState(() => {
        const saved = localStorage.getItem("WORK_TIME_SETTING");
        return saved !== null ? Number(saved) : 25;
    });
    const [shortBreak, setShortBreak] = useState(() => {
        const saved = localStorage.getItem("SHORT_BREAK_SETTING");
        return saved !== null ? Number(saved) : 5;
    });
    const [longBreak, setLongBreak] = useState(() => {
        const saved = localStorage.getItem("LONG_BREAK_SETTING");
        return saved !== null ? Number(saved) : 15;
    });
    const [playBeepSound, setPlayBeepSound] = useState(() => {
        const saved = JSON.parse(localStorage.getItem("PLAY_BEEP_SOUND_SETTING") || null);
        return saved !== null ? saved : true;
    });
    let pomodoroState = useRef("not_running");
    let interval = useRef(null);
    let startTime = useRef(Date.now()); 
    let elapsedTime = useRef(0); 
    let timeLeft = useRef(0); 
    let timerTime = useRef(0);

    const pomodoroStates = [ "work_1", "break_1",
                             "work_2", "break_2",
                             "work_3", "break_3",
                             "work_4", "break_4" ]

    const TIME_ADJUSTMENT = (1/60);
    const WORK_TIME = workTime + TIME_ADJUSTMENT;
    const SHORT_BREAK = shortBreak + TIME_ADJUSTMENT;
    const LONG_BREAK = longBreak + TIME_ADJUSTMENT;

    useEffect(() => {
        localStorage.setItem("WORK_TIME_SETTING", workTime);
        localStorage.setItem("SHORT_BREAK_SETTING", shortBreak);
        localStorage.setItem("LONG_BREAK_SETTING", longBreak);
    }, [ workTime, shortBreak, longBreak ]);

    useEffect(() => {
        localStorage.setItem("PLAY_BEEP_SOUND_SETTING", playBeepSound);
    }, [ playBeepSound ]);

    useEffect(() => {
        document.title = "Productivity App"

        return () => clearInterval(interval.current);
    }, []);

    useEffect(() => {
        function handleKeyPress(event) {
            if (!showSettings) {
                if (event.code === "Space") {
                    event.preventDefault();
                    
                    if (isPlayVisible) {
                        setNextStateAndRun(0);
                        setPlayVisible(false);
                    } else {
                        stopPomodoro();
                        setPlayVisible(true);
                    }
                }

                if (event.code === "ArrowRight") {
                    if (pomodoroState.current !== "not_running") {
                        setNextState(1);
                        clearCurrentRun();
                    }
                }

                if (event.code === "ArrowLeft") {
                    if (pomodoroState.current !== "not_running") {
                        setNextState(-1);
                        clearCurrentRun();
                    }
                }
            }
        }

        window.addEventListener("keydown", handleKeyPress);

        return(() => window.removeEventListener("keydown", handleKeyPress));
    }, [isPlayVisible])

    function playNotificationSound() {
        if (playBeepSound) {
            const audio = new Audio(bellSoundFile);
            audio.volume = 0.2;
            audio.play().catch(error => {
                console.error("Audio play failed:", error);
            });
        }
    }

    function startTimer(time) { //time must be passed in minutes
        requestNotificationPermission();
        
        time = time * 60 * 1000;
        timerTime.current = time;
        startTime.current = Date.now() - elapsedTime.current;

        if (interval.current) clearInterval(interval.current);

        interval.current = setInterval(() => {
            elapsedTime.current = Date.now() - startTime.current;
            timeLeft.current = timerTime.current - elapsedTime.current;
            setDate(Date.now());
            if (timeLeft.current <= 0) {
                clearInterval(interval.current);

                const isWork = pomodoroState.current.includes("work");
                const title = isWork ? "Work Time Complete!" : "Break Over!";
                const body = isWork ? "Time to take a break." : "Time to get back to work!";

                playNotificationSound();
                sendNotification(title, body);

                setNextStateAndRun(1);
            }
        }, 100);
    }

    function setNextState(move) { // move = how many states to move (e.g. 1, 2, -2 etc.)
        if (pomodoroState.current === "not_running") {
            pomodoroState.current = pomodoroStates.at(0);
        }
        else {
            let currentStateIndex = pomodoroStates.indexOf(pomodoroState.current.replace("_stopped", ""));
            let newIndex = currentStateIndex + move;
            if (newIndex < 0) newIndex = 0;
            if (newIndex >= pomodoroStates.length) newIndex = 0;
            pomodoroState.current = pomodoroStates[newIndex];
        } 

        setDate(Date.now());
    }

    function clearCurrentRun() {
        setPlayVisible(true);

        const workTime = [ "work_1", "work_2", "work_3", "work_4" ];
        const shortBreak = [ "break_1", "break_2", "break_3"];

        clearInterval(interval.current);
        elapsedTime.current = 0;
        timeLeft.current = 0;
        if (workTime.includes(pomodoroState.current)) {
            timeLeft.current = WORK_TIME * 60000 - 1000;
            timerTime.current = timeLeft.current;
        }
        else if (shortBreak.includes(pomodoroState.current)) {
            timeLeft.current = SHORT_BREAK * 60000 - 1000;
            timerTime.current = timeLeft.current;
        }
        else {
            timeLeft.current = LONG_BREAK * 60000 - 1000;
            timerTime.current = timeLeft.current;
        }
    }

    function startCurrentState() {
        const workTime = [ "work_1", "work_2", "work_3", "work_4" ];
        const shortBreak = [ "break_1", "break_2", "break_3"];

        //if (!pomodoroState.current.includes("_stopped")) playNotificationSound();

        pomodoroState.current.includes("_stopped") ? null : elapsedTime.current = 0;
        pomodoroState.current = pomodoroState.current.replace("_stopped", "");
        

        if (workTime.includes(pomodoroState.current)) {
            startTimer(WORK_TIME);
        }
        else if (shortBreak.includes(pomodoroState.current)) {
            startTimer(SHORT_BREAK);
        }
        else {
            startTimer(LONG_BREAK);
        }
    }

    function setNextStateAndRun(move) { // move = how many states to move (e.g. 1, 2, -2 etc.). If pomodoro is stopped, it will not change current state
        pomodoroState.current.includes("_stopped") ? null : setNextState(move);
        startCurrentState();
    }

    function stopPomodoro() {
        if (!pomodoroState.current.includes("_stopped")) {
            clearInterval(interval.current);
            pomodoroState.current = pomodoroState.current + "_stopped";
        }
    }

    function resetPomodoro() {
        if (pomodoroState.current != "not_running") {
            clearInterval(interval.current);
            timeLeft.current = 0;
            elapsedTime.current = 0;
            pomodoroState.current = "not_running";
            setDate(Date.now());
        }   
    }

    function requestNotificationPermission() {
        if ("Notification" in window) {
            if (Notification.permission === "default") {
                Notification.requestPermission();
            }
        }
    }

    function sendNotification(title, body) {
        if (!("Notification" in window)) return;

        if (Notification.permission === "granted") {
            new Notification(title, {
                body: body,
                icon: "/path-to-your-icon.png",
                silent: false
            });
        }
    }

    function displayTimer() {

        if (timeLeft.current <= 0) return "00:00";
        
        let minutes = Math.floor(timeLeft.current / 60000);
        let seconds = Math.floor(timeLeft.current / 1000) % 60;
        let timerDisplayText = `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

        document.title = (pomodoroState.current.includes("work") ? "Focus " : "Break ") + timerDisplayText;

        return timerDisplayText;
    }

    return(
        <div className={styles.pomodoroBox}>
            {showSettings && (
                <SettingsMenu 
                    setShowSettings={setShowSettings} 
                    workTime={workTime}
                    shortBreak={shortBreak}
                    longBreak={longBreak}
                    setWorkTime={setWorkTime}
                    setShortBreak={setShortBreak}
                    setLongBreak={setLongBreak}
                    playBeepSound={playBeepSound}
                    setPlayBeepSound={setPlayBeepSound}
                />
            )}
            <PieTimer 
                timePassed={timerTime.current - timeLeft.current} 
                totalTime={timerTime.current} 
                setNextStateAndRun={setNextStateAndRun} 
                stopPomodoro={stopPomodoro}
                resetPomodoro={resetPomodoro}
                isPlayVisible={isPlayVisible}
                setPlayVisible={setPlayVisible}
                setShowSettings={setShowSettings}
            />
            <p className={styles.timerDisplay}>{displayTimer()}</p>
            {/*<div>
                <button className={styles.startButton} onClick={handlePomodoroCycles}>Start</button>
                <button className={styles.stopButton} onClick={stopPomodoro}>Stop</button>
                <button className={styles.resetButton} onClick={resetPomodoro}>Reset</button>
            </div>*/}
            <CycleTracker 
                currentState={pomodoroState.current} 
                clearCurrentRun={clearCurrentRun} 
                setNextState={setNextState}
                startCurrentState={startCurrentState}
            />
        </div>
    );
}

export default Pomodoro;