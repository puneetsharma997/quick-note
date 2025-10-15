import { nanoid } from 'nanoid';
import React, { useState } from 'react';
import { useQuickNoteStore } from '../store/store';

const AddNote = () => {
    const { addNewNote, totalCharacters } = useQuickNoteStore();
    const [newNote, setNewNote] = useState('');

    // onchange function for text area
    const onTextAreaChange = (event) => {
        if (totalCharacters - event.target.value.length >= 0) {
            setNewNote(event.target.value);
        }
    }

    // function to save notes on clicking of btn
    const handleSaveNotes = () => {
        if (newNote.trim().length > 0) {
            const dateFormat = new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
            const timeFormat = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: 'numeric', hour12: true });
            const fullDate = new Date();
            const date = dateFormat?.format(fullDate);
            const time = timeFormat?.format(fullDate);

            const newNoteObj = {
                id: nanoid(),
                text: newNote,
                date: date,
                time: time
            }

            addNewNote(newNoteObj);
            setNewNote('');
        }
    }

    return (
        <div className="note new">
            <textarea onChange={onTextAreaChange} value={newNote} placeholder='Type to add a note......' rows='10' cols='8' >
            </textarea>

            <div className="note-footer">
                <medium>{totalCharacters - newNote.length} Remaining</medium>
                <button onClick={handleSaveNotes} className='save'>Save</button>
            </div>
        </div>
    )
}

export default AddNote;
