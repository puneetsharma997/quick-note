import { nanoid } from 'nanoid';
import React, { useEffect, useState } from 'react';
import './App.css';
import Header from './Component/Header';
import NoteList from './Component/NoteList';
import SearchBar from './Component/SearchBar';

function App() {
  // using use state for search bar functionality
  const [searchText, setSearchText] = useState('');

  // using use state for add new note and delete note functionality
  const [notes, setNotes] = useState([]);


  // for getting already saved notes from local storage after refreshing
  useEffect(function () {
    const alreadySavedNotes = JSON.parse(localStorage.getItem('react-note-app'));
    if (alreadySavedNotes) {
      setNotes(alreadySavedNotes)
    }
  }, [])

  // for storing notes in local storage
  useEffect(function () {
    localStorage.setItem('react-note-app', JSON.stringify(notes))
    // dispatch(actionAddNewNote(notes));
  }, [notes]);


  // function to add new notes when click on save button in AddNote component
  function addNote(text) {
    const dateFormat = new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
    const timeFormat = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: 'numeric', hour12: true });
    const fullDate = new Date();
    const date = dateFormat.format(fullDate);
    const time = timeFormat.format(fullDate);

    const newNote = {
      id: nanoid(),
      text: text,
      date: date,
      time: time
    }
    const newNoteArray = [...notes, newNote]
    setNotes(newNoteArray);
  }


  // function to delete note in Note component
  function deleteNote(id) {
    // we will use filter to delete the particular id note and then set the remaining notes again through setNotes
    const updatedNotes = notes.filter(function (currentNote) {
      return currentNote.id !== id
    })
    setNotes(updatedNotes);
  }


  return (
    <div className="container">
      <Header />
      <SearchBar setSearchText={setSearchText} />

      {/* notes.filter function is used below for search bar functionality */}
      <NoteList
        notes={notes.filter(function (currentNote) {
          return currentNote.text.toLowerCase().includes(searchText)
        })}
        addNote={addNote} deleteNote={deleteNote}
      />
    </div>
  )
}


export default App;