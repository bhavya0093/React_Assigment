import { useState } from "react";

function LoginForm(){
    const[username, setUsername] = useState("");
    const[password, setPassword] = useState("");

    const handlesubmit = (event) =>{
        event.preventDefault();

        alert(`Username : ${username} \n Password " ${password}`);

        setUsername("");
        setPassword("");
    }

    return (

        <div>
            <h1>Login Form</h1>

        <form onSubmit={handlesubmit}>

            <input
            type="text"
            placeholder="Username" 
            value={username}
            onChange={(event) => setUsername(event.target.value)}/>

            <br /><br />

            <input 
            type="text"
            placeholder="Password" 
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            />

            <br /><br />
            <button type="submit">Submit</button>
        </form>
        </div>
    );
}

export default LoginForm;