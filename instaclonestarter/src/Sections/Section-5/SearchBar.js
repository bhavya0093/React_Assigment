import { useState } from "react";

function SearchButton(){

    const [search , setSearch] = useState("");

    const handleChange = (event) => {
        setSearch(event.target.value)
    };

    return (
        <div>
            <h2>Flipkart Search</h2>
            <input type="text" placeholder="search product" value={search} onChange={handleChange} />

            <p>Seaching for : {search}</p>
        </div>
    );
}


export default SearchButton;