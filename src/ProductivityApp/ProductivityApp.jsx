import Pomodoro from "../Pomodoro/Pomodoro.jsx";
import ToDoList from "../ToDoList/ToDoList.jsx";
import ControlPanel from "./ControlPanel.jsx";
import QuotesRain from "../components/Effects/QuotesRain/QuotesRain.jsx";
import styles from "./ProductivityApp.module.css"
import {useState} from 'react'

function ProductivityApp() {
    const [activeTab, setActiveTab] = useState("pomodoro");

    return(
        <div className={styles.appGrid}>
            <ControlPanel activeTab={activeTab} setActiveTab={setActiveTab}/>
            <aside className={styles.sideColumn}>
                <QuotesRain />
            </aside>
            <main className={styles.main}>    
                <div style={{ display: activeTab === "pomodoro" ? "block" : "none" }}>
                    <Pomodoro />
                </div>

                <div style={{ display: activeTab === "todo" ? "block" : "none" }}>
                    <ToDoList />
                </div>
            </main>
            <aside className={styles.sideColumn}>
                <QuotesRain />
            </aside>
        </div>
    );
}

export default ProductivityApp;