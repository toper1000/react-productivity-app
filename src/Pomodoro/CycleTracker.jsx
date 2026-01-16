import styles from "./CycleTracker.module.css";
import arrow from "../assets/black_arrow.png";

function CycleTracker({ currentState, clearCurrentRun, setNextState }) {
    
    const cycleNum = Number(currentState.includes("_stopped") ? currentState.at(-9) : currentState.at(-1));
    const cyclesCompleted = currentState.includes("work") ? cycleNum - 1 : cycleNum;
    let stateText;
    if (currentState.includes("work")) {
        stateText = "FOCUS TIME";
    }
    else if (currentState.includes("break_4")) {
        stateText = "LONG BREAK";
    }
    else if (currentState == "not_running") {
        stateText = "NOT RUNNING";
    }
    else {
        stateText = "SHORT BREAK";
    }
    const totalCycles = [0, 1, 2, 3];

    return(
        <div className={styles.cycleTrackerBoxBox}>
            <div className={styles.cycleTrackerBox}>
                {totalCycles.map((index) => {
                    return <span key={index} className={`${styles.circle} ${cyclesCompleted > totalCycles[index] ? styles.filledCircle : ""}`}></span>
                })}
            </div>
            <div className={styles.stateDisplayBox}>
                <img 
                    src={arrow} 
                    alt="arrow left" 
                    className={`${styles.arrowLeft} ${styles.arrow}`} 
                    onClick={() => { if (stateText != "NOT RUNNING") {setNextState(-1); clearCurrentRun();}}}
                />
                <p className={styles.stateDisplay}>{stateText}</p>
                <img 
                    src={arrow} 
                    alt="arrow right" 
                    className={styles.arrow} 
                    onClick={() => { if (stateText != "NOT RUNNING") {setNextState(1); clearCurrentRun();}}} 
                />
            </div> 
        </div>
    );
}

export default CycleTracker;