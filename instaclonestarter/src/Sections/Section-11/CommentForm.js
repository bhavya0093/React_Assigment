import axios from "axios";
import { useState } from "react";

function CommentForm() {
  const [username, setUsername] = useState("");
  const [comment, setComment] = useState("");
  const [responseData, setResponseData] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();

    const commentData = {
      username: username,
      comment: comment,
    };

    axios
      .post(
        "https://jsonplaceholder.typicode.com/comments",
        commentData
      )
      .then((response) => {
        setResponseData(response.data);

        setUsername("");
        setComment("");
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div>
      <h2>Add Comment</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(event) =>
            setUsername(event.target.value)
          }
        />

        <br />
        <br />

        <textarea
          placeholder="Write your comment"
          value={comment}
          onChange={(event) =>
            setComment(event.target.value)
          }
        />

        <br />
        <br />

        <button type="submit">Submit Comment</button>
      </form>

      {responseData && (
        <div>
          <h3>Server Response</h3>

          <p>
            Username: {responseData.username}
          </p>

          <p>
            Comment: {responseData.comment}
          </p>

          <p>
            Response ID: {responseData.id}
          </p>
        </div>
      )}
    </div>
  );
}

export default CommentForm;