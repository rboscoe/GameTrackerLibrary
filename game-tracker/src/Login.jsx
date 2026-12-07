
import { useState } from 'react';

// Displays the login screen
function Login(props)
{
    // Track the login information
    let [username, setUsername] = useState("");
    let [password, setPassword] = useState("");

    // Login an existing user
    async function loginUser(e)
    {
        e.preventDefault();

        let loginInfo = {
            username: username,
            password: password
        };

        try
        {
            let response = await fetch("http://localhost:8080/login", {
                method: "POST",
                body: JSON.stringify(loginInfo),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            });

            let result = await response.text();

            if(result == "Invalid username or password")
            {
                alert(result);
            }
            else if(result == "Error")
            {
                alert(result);
            }
            else
            {
                let user = JSON.parse(result);
                props.loginUser(user.username);
            }
        }
        catch(error)
        {
            console.log(error);
        }
    }

    return (
        <div id="loginArea">
            <h2>Login</h2>

            {/* Form for entering login information */}
            <form id="loginContainer" onSubmit={loginUser}>
                <div>
                    <label htmlFor="username">Username:</label>
                    <input id="username" type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />
                </div>

                <div>
                    <label htmlFor="password">Password:</label>
                    <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                </div>

                <button type="submit">Login</button>
            </form>

            {/* Link to the registration screen */}
            <p>Need an account? <a href="#" onClick={() => props.setScreen("register")}>Register</a></p>
        </div>
    );
}

export default Login;
