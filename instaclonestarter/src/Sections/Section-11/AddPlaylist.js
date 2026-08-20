import axios from "axios";
import { useState } from "react";

function AddPlaylist() {
  const [playlistName, setPlaylistName] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const playlistData = {
      title: playlistName,
      body: description,
    };

    axios
      .post(
        "https://jsonplaceholder.typicode.com/posts",
        playlistData
      )
      .then((response) => {
        console.log(response.data);
        setMessage("Playlist added successfully!");

        setPlaylistName("");
        setDescription("");
      })
      .catch((error) => {
        console.log(error);
        setMessage("Failed to add playlist.");
      });
  };

  return (
    <div>
      <h2>Add Playlist</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Playlist name"
          value={playlistName}
          onChange={(event) =>
            setPlaylistName(event.target.value)
          }
        />

        <br />
        <br />

        <textarea
          placeholder="Playlist description"
          value={description}
          onChange={(event) =>
            setDescription(event.target.value)
          }
        />

        <br />
        <br />

        <button type="submit">Add Playlist</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default AddPlaylist;