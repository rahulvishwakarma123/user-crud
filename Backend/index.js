import express from "express";
import mongoose from "mongoose";
const app = express();
import cors from "cors";
// Remove body-parser import as it's not needed with modern Express
import User from "./Models/user.model.js";

// Middleware in correct order
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json()); // for parsing application/json
app.use(express.urlencoded({ extended: true })); 

const DB_Url = "mongodb://127.0.0.1:27017/UserCrud";

const main = async () => {
  try {
    await mongoose.connect(DB_Url);
    console.log(`Connected to database.`);
  } catch (error) {
    console.log(`Database error...`);
    console.log(error);
  }
};

main();

// Create User - FIXED with better error handling
app.post("/api/auth/users", async (req, res) => {
  try {
    console.log('Request received at /users');
    console.log('Request body:', req.body); // Debug log
    
    // Better validation
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ error: "Request body is empty." });
    }
    
    const { name, email, number, age, password } = req.body;
    
    // Check for required fields
    if (!name || !email || !number || !age || !password) {
      return res.status(400).json({ 
        error: "All fields are required.",
        missing: {
          name: !name,
          email: !email, 
          number: !number,
          age: !age,
          password: !password
        }
      });
    }
    
    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ error: 'User already exists' });
    }
    
    // Create new user
    const newUser = new User({
      name,
      email,
      password,
      number,
      age,
    });
    
    await newUser.save();
    res.status(201).json({ success: 'User created successfully.' });
    
  } catch (error) {
    console.log('Error in /users route:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// get all user - Fixed route path for consistency
app.get("/api/users", async (req, res) => {
  try {
    const allUser = await User.find();
    console.log('Data sent.')
    res.json({ users: allUser }); // Better response structure
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Failed to fetch users' });
  }
});

const port = 3000;
app.listen(port, () => {
  console.log(`App is running on port ${port}`);
});