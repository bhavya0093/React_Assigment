function PlayLists({song}){
    return (
        <div>
            <h1>Song PlayList</h1>
            <ul>
            {song.map((song,index) =>(
                <li key={index}>{song.title} - {song.artist}</li>
            ))}
            </ul>
        </div>
    );
}

export default PlayLists;