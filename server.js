// ==============================================================================
// server.js - Backend server using Node.js and Express
// ==============================================================================

const express = require('express');
const { MongoClient, ServerApiVersion } = require('mongodb');
const path = require('path');
const cors = require('cors');

// IMPORTANT: Replace this with your actual MongoDB Atlas connection string
// Remember to replace <username> and <password> with your database user credentials
// On some cloud IDEs, you might use environment variables for this.
const uri = "mongodb+srv://mohan:Sid2003@cluster0.wqyb2lt.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

const app = express();
// The port is now dynamically assigned by the cloud platform
const PORT = process.env.PORT || 3000;
app.use(express.static(path.join(__dirname, 'public')));

// Use CORS to allow requests from the same origin
app.use(cors());

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Connect to MongoDB and start the server
async function startServer() {
  try {
    // Connect the client to the server
    await client.connect();
    console.log("Connected successfully to MongoDB Atlas!");

    // Get a reference to the database and collection
    const database = client.db("mydb"); // Replace with your database name
    const usersCollection = database.collection("users"); // Replace with your collection name

    // API endpoint to search for a user by ID
    app.get('/search', async (req, res) => {
      const { id } = req.query; // Get the id from the URL query parameters
      
      if (!id) {
        return res.status(400).json({ error: "ID parameter is required" });
      }

      try {
        // Find a single document with the matching ID
        const user = await usersCollection.findOne({ id: id });

        if (user) {
          res.json(user); // Send the user data as a JSON response
        } else {
          res.status(404).json({ message: "User not found" });
        }
      } catch (error) {
        console.error("Error searching for user:", error);
        res.status(500).json({ error: "Internal server error" });
      }
    });

    // Start listening for requests
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });

  } catch (err) {
    console.error(err);
    await client.close();
  }
}

// Call the function to start the server
startServer();