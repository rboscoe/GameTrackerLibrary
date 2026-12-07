
import { useState, useEffect } from 'react';

// Displays the games in the selected library
function Games(props)
{
    // Track the games in the selected library
    let [gameList, setGameList] = useState([]);

    // Track the game information
    let [title, setTitle] = useState("");
    let [gameStore, setGameStore] = useState("Steam");
    let [status, setStatus] = useState("Backlog");
    let [hoursPlayed, setHoursPlayed] = useState(0);

    // Track the game being edited
    let [editingGame, setEditingGame] = useState("");

    // Load the games when the screen opens
    useEffect(() => {
        getGames();
    }, []);

    // Get games from the selected library
    async function getGames()
    {
        try
        {
            let response = await fetch("http://localhost:8080/games/" + props.selectedLibrary._id + "/" + props.currentUser);
            let data = await response.json();
            setGameList(data);
        }
        catch(error)
        {
            console.log(error);
        }
    }

    // Add a game to the selected library
    async function addGame(e)
    {
        e.preventDefault();

        let newGame = {
            title: title,
            gameStore: gameStore,
            status: status,
            hoursPlayed: Number(hoursPlayed),
            libraryId: props.selectedLibrary._id,
            username: props.currentUser
        };

        try
        {
            let response = await fetch("http://localhost:8080/game", {
                method: "POST",
                body: JSON.stringify(newGame),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            });

            let result = await response.text();

            if(result == "Error" || result == "Library not found")
            {
                alert(result);
            }
            else
            {
                cancelEdit();
                await getGames();
            }
        }
        catch(error)
        {
            console.log(error);
        }
    }

    // Fill the form with the selected game's information
    function editGame(item)
    {
        setEditingGame(item._id);
        setTitle(item.title);
        setGameStore(item.gameStore);
        setStatus(item.status);
        setHoursPlayed(item.hoursPlayed);
    }

    // Reset the game form
    function cancelEdit()
    {
        setEditingGame("");
        setTitle("");
        setGameStore("Steam");
        setStatus("Backlog");
        setHoursPlayed(0);
    }

    // Update an existing game
    async function updateGame(e)
    {
        e.preventDefault();

        let updatedGame = {
            _id: editingGame,
            title: title,
            gameStore: gameStore,
            status: status,
            hoursPlayed: Number(hoursPlayed),
            libraryId: props.selectedLibrary._id,
            username: props.currentUser
        };

        try
        {
            let response = await fetch("http://localhost:8080/game", {
                method: "PUT",
                body: JSON.stringify(updatedGame),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            });

            let result = await response.text();

            if(result == "Error" || result == "Library not found")
            {
                alert(result);
            }
            else
            {
                cancelEdit();
                await getGames();
            }
        }
        catch(error)
        {
            console.log(error);
        }
    }

    // Delete an existing game
    async function deleteGame(item)
    {
        let deleteConfirm = confirm("Delete " + item.title + "?");

        if(deleteConfirm == false)
        {
            return;
        }

        let selectedGame = {
            _id: item._id,
            libraryId: props.selectedLibrary._id,
            username: props.currentUser
        };

        try
        {
            let response = await fetch("http://localhost:8080/game", {
                method: "DELETE",
                body: JSON.stringify(selectedGame),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            });

            let result = await response.text();

            if(result == "Error" || result == "Library not found")
            {
                alert(result);
            }
            else
            {
                cancelEdit();
                await getGames();
            }
        }
        catch(error)
        {
            console.log(error);
        }
    }

    return (
        <div id="gameArea">
            <h2>{props.selectedLibrary.libraryName}</h2>

            {/* Navigation buttons */}
            <button type="button" onClick={() => props.setScreen("libraries")}>Back to Libraries</button>
            <button type="button" onClick={props.logoutUser}>Logout</button>

            <h3>{editingGame == "" ? "Add a Game" : "Edit Game"}</h3>

            {/* Form for adding or editing a game */}
            <form id="gameContainer" onSubmit={editingGame == "" ? addGame : updateGame}>
                <div>
                    <label htmlFor="title">Title:</label>
                    <input id="title" type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />

                    <label htmlFor="gameStore">Game Store:</label>
                    <select id="gameStore" value={gameStore} onChange={(e) => setGameStore(e.target.value)}>
                        <option>Steam</option>
                        <option>GOG</option>
                        <option>Epic Games</option>
                        <option>Other</option>
                    </select>
                </div>

                <div>
                    <label htmlFor="status">Status:</label>
                    <select id="status" value={status} onChange={(e) => setStatus(e.target.value)}>
                        <option>Backlog</option>
                        <option>Playing</option>
                        <option>Completed</option>
                        <option>Dropped</option>
                    </select>

                    <label htmlFor="hoursPlayed">Hours Played:</label>
                    <input id="hoursPlayed" type="number" min="0" value={hoursPlayed} onChange={(e) => setHoursPlayed(e.target.value)} required />
                </div>

                <button type="submit">{editingGame == "" ? "Add Game" : "Update Game"}</button>

                {/* Display the cancel button when editing */}
                {editingGame != "" ?
                    <button type="button" onClick={cancelEdit}>Cancel</button>
                    :
                    <></>
                }
            </form>

            <h3>Games</h3>

            {/* Display the games in the selected library */}
            <div id="gameList">
                {gameList.length == 0 ?
                    <p>No games in this library</p>
                    :
                    gameList.map((item) =>
                        <div key={item._id}>
                            <p className="entryTitles"><strong>{item.title}</strong></p>
                            <p>Game Store: {item.gameStore}</p>
                            <p>Status: {item.status}</p>
                            <p>Hours Played: {item.hoursPlayed}</p>

                            <button type="button" onClick={() => editGame(item)}>Edit</button>
                            <button type="button" onClick={() => deleteGame(item)}>Delete</button>
                        </div>
                    )
                }
            </div>
        </div>
    );
}

export default Games;
