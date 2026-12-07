const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');
const cors = require('cors');
const app = express();
const PORT = 8080;

app.use(cors());
app.use(express.json());

let db;

// Connect to the game library database
async function connectDB(){
    const uri = "mongodb://localhost:27017/";
    const client = new MongoClient(uri);

    try{
        await client.connect();
        db = client.db("GameLibrary");

        await db.collection("Users").createIndex(
            {"username": 1}, {unique: true}, {}
        );

        console.log("Connected to GameLibrary");

        // Start the server
        app.listen(PORT, () => {
            console.log("Now listening on port " + PORT);
        });
    }
    catch(error){
        console.log(error);
    }
}

connectDB();

// Default server route
app.get("/", (req, res) => {
    res.send("Game Library Tracker");
});

// Register a new user
app.post("/register", async (req, res) => {
    try{
        let collection = db.collection("Users");
        let username = req.body.username;
        let password = req.body.password;

        let existingUser = await collection.find({
            "username": username
        }).toArray();

        if(!username || !password){
            res.send("Enter a username and password");
        }
        else if(existingUser.length > 0){
            res.send("Username already exists");
        }
        else{
            let newUser = {
                username: username,
                password: password
            };

            await collection.insertOne(newUser);
            res.send("Registration successful");
        }
    }
    catch(e){
        console.log(e);
        res.send("Error");
    }
});

// Login an existing user
app.post("/login", async (req, res) => {
    try{
        let collection = db.collection("Users");
        let username = req.body.username;
        let password = req.body.password;

        let user = await collection.find({
            username: username,
            password: password
        }).toArray();

        if(user.length > 0){
            res.json({
                _id: user[0]._id,
                username: user[0].username
            });
        }
        else{
            res.send("Invalid username or password");
        }
    }
    catch(e){
        console.log(e);
        res.send("Error");
    }
});

// Get libraries for the current user
app.get("/libraries/:username", async (req, res) => {
    try{
        let collection = db.collection("Libraries");
        let result = await collection.find({
            username: req.params.username
        }).toArray();

        res.json(result);
    }
    catch(e){
        console.log(e);
        res.send("Error");
    }
});

// Add a library for the current user
app.post("/library", async (req, res) => {
    try{
        let collection = db.collection("Libraries");
        let libraryName = req.body.libraryName;
        let username = req.body.username;

        if(!libraryName || !username){
            res.send("Missing library information");
        }
        else{
            let newLibrary = {
                libraryName: libraryName,
                username: username
            };

            let result = await collection.insertOne(newLibrary);
            res.send(result);
        }
    }
    catch(e){
        console.log(e);
        res.send("Error");
    }
});

// Update a library for the current user
app.put("/library", async (req, res) => {
    try{
        let collection = db.collection("Libraries");
        let id = new ObjectId(req.body._id);

        let result = await collection.updateOne(
            {"_id": id, "username": req.body.username},
            {$set: {
                libraryName: req.body.libraryName
            }},
            {upsert: false}
        );

        res.send(result);
    }
    catch(e){
        console.log(e);
        res.send("Error");
    }
});

// Delete a library for the current user
app.delete("/library", async (req, res) => {
    try{
        let collection = db.collection("Libraries");
        let id = new ObjectId(req.body._id);

        let result = await collection.deleteOne({
            "_id": id,
            "username": req.body.username
        });

        if(result.deletedCount > 0){
            let gameCollection = db.collection("Games");

            await gameCollection.deleteMany({
                "libraryId": req.body._id
            });
        }

        res.send(result);
    }
    catch(e){
        console.log(e);
        res.send("Error");
    }
});

// Get games from the selected library
app.get("/games/:libraryId/:username", async (req, res) => {
    try{
        let libraryCollection = db.collection("Libraries");
        let library = await libraryCollection.find({
            "_id": new ObjectId(req.params.libraryId),
            "username": req.params.username
        }).toArray();

        if(library.length > 0){
            let collection = db.collection("Games");
            let result = await collection.find({
                "libraryId": req.params.libraryId
            }).toArray();

            res.json(result);
        }
        else{
            res.send("Library not found");
        }
    }
    catch(e){
        console.log(e);
        res.send("Error");
    }
});

// Add a game to the database
app.post("/game", async (req, res) => {
    try{
        let libraryCollection = db.collection("Libraries");
        let library = await libraryCollection.find({
            "_id": new ObjectId(req.body.libraryId),
            "username": req.body.username
        }).toArray();

        if(library.length > 0){
            let collection = db.collection("Games");

            let newGame = {
                title: req.body.title,
                gameStore: req.body.gameStore,
                status: req.body.status,
                hoursPlayed: req.body.hoursPlayed,
                libraryId: req.body.libraryId
            };

            let result = await collection.insertOne(newGame);
            res.send(result);
        }
        else{
            res.send("Library not found");
        }
    }
    catch(e){
        console.log(e);
        res.send("Error");
    }
});

// Update a game in the database
app.put("/game", async (req, res) => {
    try{
        let libraryCollection = db.collection("Libraries");
        let library = await libraryCollection.find({
            "_id": new ObjectId(req.body.libraryId),
            "username": req.body.username
        }).toArray();

        if(library.length > 0){
            let collection = db.collection("Games");
            let id = new ObjectId(req.body._id);

            let result = await collection.updateOne(
                {"_id": id, "libraryId": req.body.libraryId},
                {$set: {
                    title: req.body.title,
                    gameStore: req.body.gameStore,
                    status: req.body.status,
                    hoursPlayed: req.body.hoursPlayed
                }},
                {upsert: false}
            );

            res.send(result);
        }
        else{
            res.send("Library not found");
        }
    }
    catch(e){
        console.log(e);
        res.send("Error");
    }
});

// Delete a game from the database
app.delete("/game", async (req, res) => {
    try{
        let libraryCollection = db.collection("Libraries");
        let library = await libraryCollection.find({
            "_id": new ObjectId(req.body.libraryId),
            "username": req.body.username
        }).toArray();

        if(library.length > 0){
            let collection = db.collection("Games");
            let id = new ObjectId(req.body._id);

            let result = await collection.deleteOne({
                "_id": id,
                "libraryId": req.body.libraryId
            });

            res.send(result);
        }
        else{
            res.send("Library not found");
        }
    }
    catch(e){
        console.log(e);
        res.send("Error");
    }
});