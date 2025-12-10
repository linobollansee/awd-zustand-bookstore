/* components/FilterBar.js */
import React, { ChangeEvent } from "react";
import { useAppStore } from "../store/useAppStore";

function FilterBar() {
  // Subscribe only to setSearchTerm (not searchTerm)
  const setSearchTerm = useAppStore((state) => state.setSearchTerm);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  console.log("FilterBar rendered");

  return (
    <div style={{ marginTop: "20px" }}>
      <input
        type="text"
        placeholder="Search books..."
        onChange={handleChange}
      />
    </div>
  );
}

export default FilterBar;
