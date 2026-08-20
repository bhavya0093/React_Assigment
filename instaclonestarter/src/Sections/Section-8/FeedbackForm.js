import { useRef, useState } from "react";

function FeedbackForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const messageRef = useRef(null);

  const focusMessage = () => {
    messageRef.current.focus();
  };

  return (
    <div>
      <h2>Feedback Form</h2>

      <input
        type="text"
        placeholder="Your name"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />

      <br />
      <br />

      <textarea
        ref={messageRef}
        placeholder="Write your feedback"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
      />

      <br />
      <br />

      <button onClick={focusMessage}>
        Focus Message
      </button>
    </div>
  );
}

export default FeedbackForm;