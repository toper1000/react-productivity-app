import { useState, useRef } from "react";
import styles from "./PieTimer.module.css"
import playBtn from '../assets/playBtn.avif';
import Tooltip from "../components/Tooltip/Tooltip";
import settingsIcon from "../assets/settingsIcon.png";

function PieTimer({ timePassed, 
                    totalTime, 
                    setNextStateAndRun, 
                    stopPomodoro, 
                    resetPomodoro, 
                    isPlayVisible, 
                    setPlayVisible,
                    setShowSettings 
                }) {
    let degrees = (timePassed/totalTime) * 360;
    //const timeout = useRef(null);
    //const clicks = useRef(0);

    const timerRef = useRef(null);
    const shakingInterval = useRef(null);
    const shakeStartTimer = useRef(null);
    const isLongPress = useRef(false);

    const [isShaking, setIsShaking] = useState(false);

    if (totalTime <= 0) totalTime = 1;

    const circleTimer = {
        borderRadius: "50%",
        background: `conic-gradient(white ${degrees}deg, hsl(251, 100%, 85%) 0deg)`,
        width: "250px",
        aspectRatio: "1",
    }

    /*function handleSingleAndTripleCircleTimerClicks() {
        clicks.current++;
        if (!timeout.current) {
            timeout.current = setTimeout(() => {
                if (clicks.current === 1) {
                    stopPomodoro();
                    setPlayVisible(i => !i);
                }
                else if (clicks.current >= 3) {
                    resetPomodoro();
                    setPlayVisible(true);
                }
                clicks.current = 0;
                timeout.current = null;
            }, 600);
        }
    }*/

    const handleMouseDown = () => {
        isLongPress.current = false;
        shakeStartTimer.current = setTimeout(() => {
            setIsShaking(true);
        }, 200);
        timerRef.current = setTimeout(() => {
            setIsShaking(false);
            isLongPress.current = true;
            resetPomodoro();
            setPlayVisible(true);
        }, 1000);
    };

    const handleMouseUp = () => {
        if (shakeStartTimer.current) clearTimeout(shakeStartTimer.current);
        setIsShaking(false);
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
            
            if (!isLongPress.current) {
                stopPomodoro();
                setPlayVisible(prev => !prev);
            }
        }
    };

    const handleMouseLeave = () => {
        if (shakeStartTimer.current) clearTimeout(shakeStartTimer.current);
        setIsShaking(false);
        if (timerRef.current) {
            clearTimeout(timerRef.current);
            timerRef.current = null;
        }
    };

    return(
        <div className={styles.pieTimerBox}>
            <img src={settingsIcon} alt="settings" className={styles.settingsIcon} onClick={() => setShowSettings(true)}/>
            <Tooltip />
            {isPlayVisible && (
                <span className={styles.playButtonImgBox} onClick={() => {
                    setNextStateAndRun(0);
                    setPlayVisible(i => !i);
                }}>
                    <img className={styles.playButtonImg} src={playBtn} alt="play button" />
                </span>
            )}
            <span 
                className={isShaking ? styles.shaking : ""}
                style={circleTimer} 
                onMouseDown={handleMouseDown}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseLeave}
            ></span>
        </div>
    );
}

export default PieTimer;