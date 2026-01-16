import styles from "./Tooltip.module.css";

function Tooltip() {
    
    return(
        <span className={styles.i}>
            i
            <p className={styles.tooltip}>
                Click to start/stop, hold to reset.
            </p>
        </span>
    );
}

export default Tooltip;