Game Library Tracker
CIS 4004 - Final Project
Ryan Boscoe

Requirements:
- Node.js and npm
- MongoDB Community Server

Running the application:

Make sure MongoDB is running.

Open a terminal in the GameLibraryTracker folder and run:

npm install
node gameServer.js

Open a second terminal in the GameLibraryTracker folder and run:

cd game-tracker
npm install
npm run dev

Keep both terminals running.

The web server runs on port 8080.
To access the application, go to http://localhost:5173/

MongoDB:

Connection: mongodb://localhost:27017/
Database: GameLibrary

Collections: Users, Libraries, Games

The database and collections are created automatically as needed.

Register an account and log in to begin using the application.