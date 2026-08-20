import { createContext } from "react";

const UserContext = createContext({
  username: "Bhavya",
  loggedIn: true,
});

export default UserContext;