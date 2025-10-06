import React from 'react';
import { MdSearch } from 'react-icons/md';

const SearchBar = ({ setSearchText }) => {
    // onchange function for search input
    const onSearchChange = (event) => {
        setSearchText(event.target.value);
    }

    return (
        <div className="search">
            <MdSearch className='search-icon' size='1.3rem' />
            <input onChange={onSearchChange} type='text' placeholder='Search here' />
        </div>
    )
}

export default SearchBar
