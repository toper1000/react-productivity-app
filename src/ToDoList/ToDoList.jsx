import styles from "./ToDoList.module.css"
import React, {useState} from 'react'

function ToDoList() {
    const [notes, setNotes] = useState([]);
    const [note, setNote] = useState("");

    function handleNoteChange(e) {
        setNote(e.target.value);
    } 
    function handleAddNote(e) {
        e.preventDefault();
        if (note.trim() !== "") {
            setNotes(n => [...n, note]);
            setNote("");
        }
    }
    function handleRemoveNote(index) {
        setNotes(n => n.filter((_, i) => i !== index));
    }
    function handleMoveNoteUp(index) {
        let tempNotes = [...notes];
        let newIndex = index-1;
        if (newIndex === -1) {
            newIndex = notes.length - 1;
        }
        [tempNotes[newIndex], tempNotes[index]] = [tempNotes[index], tempNotes[newIndex]];
        setNotes(tempNotes);
    }
    function handleMoveNoteDown(index) {
        let tempNotes = [...notes];
        let newIndex = index+1;
        if (newIndex === notes.length) {
            newIndex = 0;
        }
        [tempNotes[index], tempNotes[newIndex]] = [tempNotes[newIndex], tempNotes[index]];
        setNotes(tempNotes);
    }

    return(
        <div className={styles.toDoListBox}>
            {/*<h1 class={styles.h1}>To-Do-List</h1>*/}
            <form>
                <input className={styles.input} type="text" value={note} onChange={handleNoteChange} placeholder="Enter your note"/>
                <button onClick={handleAddNote} className={styles.toDoListAddButton}>Add</button>
            </form>
            <ul className={styles.ul}>
                {notes.map((element, index) => 
                <li key={index}>
                <span>{element}</span>
                <button onClick={() => handleRemoveNote(index)}>Delete</button>
                <button onClick={() => handleMoveNoteUp(index)}>⬆️</button>
                <button onClick={() => handleMoveNoteDown(index)}>⬇️</button></li>)}
            </ul>
        </div>
    );
}  

export default ToDoList;