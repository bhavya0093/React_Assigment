import { useRef, useState } from "react";

function LoginForm2() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const usernameRef = useRef(null);

  const handleLogin = (event) => {
    event.preventDefault();

    alert(`Username: ${username}\nPassword: ${password}`);

    setUsername("");
    setPassword("");

    usernameRef.current.focus();
  };

  return (
    <div>
      <h2>Login Form</h2>

      <form onSubmit={handleLogin}>
        <input
          ref={usernameRef}
          type="text"
          placeholder="Username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
        />

        <br />
        <br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        <br />
        <br />

        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default LoginForm2;