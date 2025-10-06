import React, { useState } from 'react';

const AddNote = ({ addNote }) => {
    // use state for adding new note
    const [newNote, setNewNote] = useState('');

    const totalCharacters = 300;

    // on change function of text area
    const onTextAreaChange = (event) => {
        // for checking if users have already typed 300 characters or not
        if (totalCharacters - event.target.value.length >= 0) {
            setNewNote(event.target.value);
        }
    }

    const handleSaveNotes = () => {
        if (newNote.trim().length > 0)      // checking if empty spaces, notes will not save
        {
            addNote(newNote)
            setNewNote('')                  /* for setting text area empty after save button */
        }
    }


    return (
        <div className="note new">
            <textarea onChange={onTextAreaChange} value={newNote} placeholder='Type to add a note......' rows='10' cols='8' ></textarea>

            <div className="note-footer">
                <medium>{totalCharacters - newNote.length} Remaining</medium>
                <button onClick={handleSaveNotes} className='save'>Save</button>
            </div>

        </div>
    )
}

export default AddNote
