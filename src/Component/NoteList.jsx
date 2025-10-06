import React from 'react'
import AddNote from './AddNote'
import Note from './Note'

const NoteList = ({ notes, addNote, deleteNote }) => {
    return (
        <div className="notes-list">

            {/* sending notes from App and receiving it as props */}
            {notes.map(function (currentNote) {
                /* sending delete note function from App */
                return (
                    <Note id={currentNote.id} text={currentNote.text} date={currentNote.date}
                        time={currentNote.time} deleteNote={deleteNote} />
                )
            })}

            {/* sending AddNote component from AddNote.jsx and addNote function from App */}
            <AddNote addNote={addNote} />

        </div>
    )
}

export default NoteList
