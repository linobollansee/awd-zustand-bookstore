/* context/FilterContext.js */
import React, {createContext, useContext, useState} from 'react';

const FilterContext = createContext<{
    searchTerm: string,
    setSearchTerm: React.Dispatch<React.SetStateAction<string>>
}>({searchTerm: '', setSearchTerm: () => {}});

export function FilterProvider({children}: { children: React.ReactNode }) {
    // State for searching/filtering books
    const [searchTerm, setSearchTerm] = useState('');

    console.log('FilterProvider rendered');

    return (
        <FilterContext.Provider value={{searchTerm, setSearchTerm}}>
            {children}
        </FilterContext.Provider>
    );
}

export function useFilter() {
    return useContext(FilterContext);
}
