import { useEffect, useRef } from "react";

function SearchBar() {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div>
      <h2>Search</h2>

      <input
        ref={inputRef}
        type="text"
        placeholder="Search here..."
      />

      <button>Search</button>
    </div>
  );
}

export default SearchBar;