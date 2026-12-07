
import { useState, useEffect } from 'react';

// Displays the user's libraries
function Libraries(props)
{
    // Track the user's libraries
    let [libraryList, setLibraryList] = useState([]);
    let [libraryName, setLibraryName] = useState("");

    // Load the libraries when the screen opens
    useEffect(() => {
        getLibraries();
    }, []);

    // Get libraries for the current user
    async function getLibraries()
    {
        try
        {
            let response = await fetch("http://localhost:8080/libraries/" + props.currentUser);
            let data = await response.json();
            setLibraryList(data);
        }
        catch(error)
        {
            console.log(error);
        }
    }

    // Add a library for the current user
    async function addLibrary(e)
    {
        e.preventDefault();

        let newLibrary = {
            libraryName: libraryName,
            username: props.currentUser
        };

        try
        {
            let response = await fetch("http://localhost:8080/library", {
                method: "POST",
                body: JSON.stringify(newLibrary),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            });

            let result = await response.text();

            if(result == "Error" || result == "Missing library information")
            {
                alert(result);
            }
            else
            {
                setLibraryName("");
                await getLibraries();
            }
        }
        catch(error)
        {
            console.log(error);
        }
    }

    // Update an existing library
    async function updateLibrary(item)
    {
        let newName = prompt("Enter a new library name", item.libraryName);

        if(newName == null || newName == "")
        {
            return;
        }

        let updatedLibrary = {
            _id: item._id,
            libraryName: newName,
            username: props.currentUser
        };

        try
        {
            let response = await fetch("http://localhost:8080/library", {
                method: "PUT",
                body: JSON.stringify(updatedLibrary),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            });

            let result = await response.text();

            if(result == "Error")
            {
                alert(result);
            }
            else
            {
                await getLibraries();
            }
        }
        catch(error)
        {
            console.log(error);
        }
    }

    // Delete an existing library
    async function deleteLibrary(item)
    {
        let deleteConfirm = confirm("Delete " + item.libraryName + " and all of its games?");

        if(deleteConfirm == false)
        {
            return;
        }

        let selectedLibrary = {
            _id: item._id,
            username: props.currentUser
        };

        try
        {
            let response = await fetch("http://localhost:8080/library", {
                method: "DELETE",
                body: JSON.stringify(selectedLibrary),
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                }
            });

            let result = await response.text();

            if(result == "Error")
            {
                alert(result);
            }
            else
            {
                await getLibraries();
            }
        }
        catch(error)
        {
            console.log(error);
        }
    }

    return (
        <div id="libraryArea">
            <h2>{props.currentUser}'s Libraries</h2>

            <button type="button" onClick={props.logoutUser}>Logout</button>

            {/* Form for adding a new library */}
            <form id="libraryContainer" onSubmit={addLibrary}>
                <div>
                    <label htmlFor="libraryName">Library Name:</label>
                    <input id="libraryName" type="text" value={libraryName} onChange={(e) => setLibraryName(e.target.value)} required />
                </div>

                <button type="submit">Add Library</button>
            </form>

            {/* Display the user's libraries */}
            <div id="libraryList">
                {libraryList.map((item) =>
                    <div key={item._id}>
                        <p className="entryTitles"><strong>{item.libraryName}</strong></p>
                        <button type="button" onClick={() => props.openLibrary(item)}>View/Add Games</button>
                        <button type="button" onClick={() => updateLibrary(item)}>Edit Name</button>
                        <button type="button" onClick={() => deleteLibrary(item)}>Delete Library</button>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Libraries;
