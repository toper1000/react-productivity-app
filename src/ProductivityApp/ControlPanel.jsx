import styles from "./ControlPanel.module.css"


function ControlPanel({activeTab, setActiveTab}) {
    

    return(
        <nav className={styles.controlPanel}>
            <div className={styles.buttonsContainer}>
                <button 
                    className={`${styles.button} ${activeTab === "pomodoro" ? styles.pressed : ""}`}
                    onClick={() => setActiveTab("pomodoro")}
                >Pomodoro</button>
                <button 
                    className={`${styles.button} ${activeTab === "todo" ? styles.pressed : ""}`}
                    onClick={() => setActiveTab("todo")}
                >To-Do List</button>
                <button 
                    className={`${styles.button} ${activeTab === "placeholder" ? styles.pressed : ""}`}
                >Placeholder</button>
                <button 
                    className={`${styles.button} ${activeTab === "x" ? styles.pressed : ""}`}
                >Placeholder</button>
            </div>
        </nav>
    );
}

export default ControlPanel;