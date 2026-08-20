import { useEffect,useState } from "react";

function MovieSuggestions(){
    const[movie , setMovie] = useState([]);
    const[loading, setLoading] = useState(true);

    useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => response.json())
    .then((data) => {
                    setMovie(data);
                    setLoading(false);
    });
}, []);   

return (
    <div>
        {loading ? <p>Data Loading...</p> :
        movie.map((movie) => (
            <li>{movie.id} - {movie.name}</li>
        ))}
    </div>
);

}

export default MovieSuggestions;