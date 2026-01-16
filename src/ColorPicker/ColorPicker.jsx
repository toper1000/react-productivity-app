import React, {useState} from "react"
import styles from "./ColorPicker.module.css"

function ColorPicker() {
    const [color, setColor] = useState("#FFFFFF");

    function handleColorChange(e) {
        setColor(e.target.value);
    }

    return(
        <div id={styles.colorPickerBox}>
            <h1>Color Picker</h1>
            <div id={styles.colorDisplay} style={{backgroundColor: color}}>{color}</div>
            <p>Select a color:</p>
            <input type="color" value={color} onChange={handleColorChange}/>
        </div>
    );
}

export default ColorPicker;