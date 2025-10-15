import React from 'react';
import { MdSearch } from 'react-icons/md';
import { useQuickNoteStore } from '../store/store';

const SearchBar = () => {
    const { searchText, onSearchTextChange } = useQuickNoteStore();

    const onSearchChange = (event) => {
        onSearchTextChange(event.target.value);
    }

    return (
        <div className="search">
            <MdSearch className='search-icon' size='1.3rem' />
            <input value={searchText} onChange={onSearchChange} type='text' placeholder='Search here' />
        </div>
    )
}

export default SearchBar;
