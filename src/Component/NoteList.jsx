import React from 'react';
import AddNote from './AddNote';
import Note from './Note';

const NoteList = ({ notes }) => {

    return (
        <div className="notes-list">
            {notes.map((currentNote) => {
                return (
                    <Note id={currentNote.id} text={currentNote.text} date={currentNote.date}
                        time={currentNote.time} />
                )
            })}

            <AddNote />
        </div>
    )
}

export default NoteList;
