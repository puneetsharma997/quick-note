import React from 'react';
import { MdDeleteForever } from 'react-icons/md';

const Note = ({ id, text, date, time, deleteNote }) => {
    return (
        <div className="note">

            <span style={{ fontSize: '1.1rem' }} >{text}</span>
            <div className="note-footer">
                <span>{time} ({date}) </span>
                <MdDeleteForever onClick={function () { deleteNote(id) }} className='delete-icon' size='1.5rem' />
            </div>

        </div>
    )
}


export default Note
