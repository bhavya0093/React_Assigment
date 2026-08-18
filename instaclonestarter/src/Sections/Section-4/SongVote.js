import { useState } from "react";

function SongVote({Songname}){

    const [vote , setVote] = useState(0);

    return (

        <div>
            <h1>{Songname}</h1>
        <button onClick={() => {
            if(vote > 0){
                setVote(vote - 1);
            }
        }}>⬇️
            </button>
            
        <span>{vote}</span>

        <button onClick={() => setVote(vote + 1)}>⬆️</button>

        </div>
    );
}

export default SongVote;