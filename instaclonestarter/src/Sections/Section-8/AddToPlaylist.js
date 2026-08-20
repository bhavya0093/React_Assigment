import { useRef, useState } from "react";

function AddToPlaylist() {
  const [songName, setSongName] = useState("");
  const [playlist, setPlaylist] = useState([]);

  const inputRef = useRef(null);

  const handleAdd = () => {
    if (songName.trim() === "") {
      return;
    }

    setPlaylist([...playlist, songName]);

    setSongName("");

    inputRef.current.focus();
  };

  return (
    <div>
      <h2>Add To Playlist</h2>

      <input
        ref={inputRef}
        type="text"
        placeholder="Enter song name"
        value={songName}
        onChange={(event) => setSongName(event.target.value)}
      />

      <button onClick={handleAdd}>Add</button>

      <ul>
        {playlist.map((song, index) => (
          <li key={index}>{song}</li>
        ))}
      </ul>
    </div>
  );
}

export default AddToPlaylist;