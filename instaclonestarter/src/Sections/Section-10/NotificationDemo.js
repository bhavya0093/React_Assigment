import { useContext } from "react";
import NotificationContext from "./NotificationContext";

function NotificationDemo() {
  const { count, setCount } = useContext(NotificationContext);

  return (
    <div>
      <h2>WhatsApp Notifications</h2>

      <p>Unread Messages: {count}</p>

      <button onClick={() => setCount(count + 1)}>
        New Message
      </button>

      <button
        onClick={() => {
          if (count > 0) {
            setCount(count - 1);
          }
        }}
      >
        Read Message
      </button>
    </div>
  );
}

export default NotificationDemo;