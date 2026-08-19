import { useState } from "react";

function LikeButtons() {
  const [count, setCount] = useState(0);

  const handleLike = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <button onClick={handleLike}>
        ❤️ Like
      </button>

      <p>Likes: {count}</p>
    </div>
  );
}

export default LikeButtons;