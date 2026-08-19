import { useState } from "react";

function PlaylistAdder() {
    const [songName, setSongName] = useState("");
    const [artist, setArtist] = useState("");
    const [playlist, setPlaylist] = useState([]);

    const handleSubmit = (event) => {
        event.preventDefault();

        const newSong = {
            songName: songName,
            artist: artist,
        };

        setPlaylist([...playlist, newSong]);

        setSongName("");
        setArtist("");
    };

    return (
        <div>
            <h1>Song Playlist</h1>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Song Name"
                    value={songName}
                    onChange={(event) => setSongName(event.target.value)}
                />

                <input
                    type="text"
                    placeholder="Artist Name"
                    value={artist}
                    onChange={(event) => setArtist(event.target.value)}
                />

                <button type="submit">Add Song</button>
            </form>

            <h2>Playlist</h2>

            <ul>
                {playlist.map((song, index) => (
                    <li key={index}>
                        {song.songName} - {song.artist}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default PlaylistAdder;