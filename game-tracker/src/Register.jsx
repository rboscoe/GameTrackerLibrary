
import { useState } from 'react';

// Displays the registration screen
function Register(props)
{
    // Track the registration information
    let [username, setUsername] = useState("");
    let [password, setPassword] = useState("");

    // Register a new user
    async function registerUser(e)
    {
        e.preventDefault();

        let registerInfo = {
            username: username,
            password: password
        };

        try
        {
            let response = await fetch("http://localhost:8080/register", {
                method: "POST",
                body: JSON.stringify(registerInfo),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            });

            let result = await response.text();

            alert(result);

            if(result == "Registration successful")
            {
                props.setScreen("login");
            }
        }
        catch(error)
        {
            console.log(error);
        }
    }

    return (
        <div id="registerArea">
            <h2>Register</h2>

            {/* Form for creating a new account */}
            <form id="registerContainer" onSubmit={registerUser}>
                <div>
                    <label htmlFor="registerUsername">Username:</label>
                    <input id="registerUsername" type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />
                </div>

                <div>
                    <label htmlFor="registerPassword">Password:</label>
                    <input id="registerPassword" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>

                <button type="submit">Register</button>
            </form>

            {/* Link back to the login screen */}
            <p>Have an account already? <a href="#" onClick={() => props.setScreen("login")}>Login</a></p>
        </div>
    );
}

export default Register;
