import React from 'react';
import { useQuickNoteStore } from '../store/store';
import Header from './Header';
import NoteList from './NoteList';
import SearchBar from './SearchBar';
import './styles.scss';

const Homepage = () => {

  const { searchText, notes } = useQuickNoteStore();

  return (
    <div className="container">
      <Header />
      <SearchBar />

      <NoteList
        notes={notes?.filter(function (currentNote) {
          return currentNote.text.toLowerCase().includes(searchText)
        })}
      />
    </div>
  )
}

export default Homepage;
