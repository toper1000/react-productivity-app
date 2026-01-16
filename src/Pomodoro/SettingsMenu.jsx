import styles from "./SettingsMenu.module.css";
import closeButton from "../assets/closeButton.png";

function SettingsMenu({ setShowSettings, 
                        workTime, 
                        shortBreak, 
                        longBreak, 
                        setWorkTime, 
                        setShortBreak, 
                        setLongBreak,
                        playBeepSound,
                        setPlayBeepSound,
                    }) {

    function handleWorkTimeChange(e) {
        let newValue = validateInput(Number(e.target.value));
        setWorkTime(newValue);
    }
    function handleShortBreakChange(e) {
        let newValue = validateInput(Number(e.target.value));
        setShortBreak(newValue);
    }
    function handleLongBreakChange(e) {
        let newValue = validateInput(Number(e.target.value));
        setLongBreak(newValue);
    }
    function validateInput(num) {
        if (num <= 0) num = 1;
        if (num > 999) num = 999;
        return num;
    }
    function handleNotificationSoundChange(e) {
        let newValue = e.target.checked;
        setPlayBeepSound(newValue);
    }
    
    return(
        <div className={styles.settingsMenuContainer}>
            <div className={styles.menu}>
                <img src={closeButton} alt="close" className={styles.closeBtn} onClick={() => setShowSettings(false)}/>
                <h1 className={styles.header}>Settings</h1>
                <div className={styles.settings}>
                    <div className={styles.pomodoroPhasesTimeContainer}>
                        <div className={styles.pomodoroPhasesTime}>
                            <input 
                                type="number" 
                                value={workTime} 
                                className={styles.input} 
                                onChange={handleWorkTimeChange}
                                onFocus={(e) => e.target.select()}
                            />
                            <p className={styles.phaseName}>Work Time</p>
                        </div>
                        <div className={styles.pomodoroPhasesTime}>
                            <input 
                                type="number" 
                                value={shortBreak} 
                                className={styles.input} 
                                onChange={handleShortBreakChange}
                                onFocus={(e) => e.target.select()}
                            />
                            <p className={styles.phaseName}>Short Break</p>
                        </div>
                        <div className={styles.pomodoroPhasesTime}>
                            <input 
                                type="number" 
                                value={longBreak} 
                                className={styles.input} 
                                onChange={handleLongBreakChange}
                                onFocus={(e) => e.target.select()}
                            />
                            <p className={styles.phaseName}>Long Break</p>
                        </div>
                    </div>
                    <div className={styles.notificationSoundContainer}>
                        <p className={styles.notificationSound}>Notification sound: </p>
                        <label className={styles.switch}>
                            <input 
                                type="checkbox" 
                                aria-label="Toggle Notification Sound"
                                onChange={handleNotificationSoundChange}
                                checked={playBeepSound}
                            />
                            <span className={styles.slider}></span>
                        </label>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SettingsMenu;