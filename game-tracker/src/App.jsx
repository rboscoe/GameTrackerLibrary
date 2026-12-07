
import { useState } from 'react';
import Login from './Login.jsx';
import Register from './Register.jsx';
import Libraries from './Libraries.jsx';
import Games from './Games.jsx';
import './App.css';

// Displays the game library tracker
function App()
{
    // Track the current user and screen
    let [currentUser, setCurrentUser] = useState("");
    let [screen, setScreen] = useState("login");

    // Track the selected library
    let [selectedLibrary, setSelectedLibrary] = useState({});

    // Display the libraries after login
    function loginUser(user)
    {
        setCurrentUser(user);
        setScreen("libraries");
    }

    // Logout the current user
    function logoutUser()
    {
        setCurrentUser("");
        setSelectedLibrary({});
        setScreen("login");
    }

    // Open the selected library
    function openLibrary(item)
    {
        setSelectedLibrary(item);
        setScreen("games");
    }

    return (
        <main>
            <h1>Game Library Tracker</h1>

            {/* Display the current screen */}
            {screen == "login" ?
                <Login loginUser={loginUser} setScreen={setScreen} />
                :
                screen == "register" ?
                <Register setScreen={setScreen} />
                :
                screen == "libraries" ?
                <Libraries currentUser={currentUser} openLibrary={openLibrary} logoutUser={logoutUser} />
                :
                <Games currentUser={currentUser} selectedLibrary={selectedLibrary} setScreen={setScreen} logoutUser={logoutUser} />
            }
        </main>
    );
}

export default App;
