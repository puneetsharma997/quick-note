import React, { useEffect, useRef, useState } from 'react';
import { MdCheck, MdDeleteForever, MdEdit } from 'react-icons/md';
import { useQuickNoteStore } from '../store/store';

const Note = ({ id, text, date, time }) => {

    const { deleteNote, editNote, totalCharacters } = useQuickNoteStore();
    const [isEdit, setIsEdit] = useState(false);
    const [updatedText, setUpdatedText] = useState(text);
    const textAreaRef = useRef(null);

    // move the cursor to the end of the text after clicking on edit icon
    useEffect(() => {
        if (isEdit && textAreaRef.current) {
            const textarea = textAreaRef.current;
            textarea.focus();
            textarea.setSelectionRange(textarea.value.length, textarea.value.length);
        }
    }, [isEdit]);

    // function to delete note from zustand
    const handleDeleteNote = (noteId) => {
        deleteNote(noteId);
        setIsEdit(false);
    }

    // function to edit and update the existing note
    const handleSaveEdit = () => {
        if (updatedText.trim() === '') return;

        const dateFormat = new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
        const timeFormat = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: 'numeric', hour12: true });
        const fullDate = new Date();
        const date = dateFormat?.format(fullDate);
        const time = timeFormat?.format(fullDate);

        const updatedNoteObj = {
            id: id,
            text: updatedText,
            date: date,
            time: time
        }
        editNote(id, updatedNoteObj);
        setIsEdit(false);
    };

    // on change function for text area
    const onTextAreaChange = (e) => {
        const inputText = e.target.value;
        if (inputText.length <= totalCharacters) {
            setUpdatedText(inputText);
        }
    }

    return (
        <div className="note" style={{ position: 'relative' }}>
            {isEdit ?
                <MdCheck title="Save" onClick={handleSaveEdit} className="save-icon" size="1rem" style={{ cursor: 'pointer' }} />
                :
                <MdEdit title='Edit' size='1rem' className='edit-icon' onClick={() => setIsEdit(true)} />
            }

            {isEdit ?
                <textarea autoFocus ref={textAreaRef} onChange={onTextAreaChange} value={updatedText} placeholder='Type to add a note......' rows='9' cols='8' >
                </textarea>
                :
                <span style={{ fontSize: '1.1rem' }} >{text}</span>
            }

            <div className="note-footer">
                {isEdit ?
                    <medium>{totalCharacters - updatedText?.length} Remaining</medium>
                    :
                    <span style={{ fontSize: '0.9rem' }}>{time} ({date}) </span>
                }
                <MdDeleteForever title='Delete' onClick={() => handleDeleteNote(id)} className='delete-icon' size='1.2rem' />
            </div>
        </div>
    )
}

export default Note;
