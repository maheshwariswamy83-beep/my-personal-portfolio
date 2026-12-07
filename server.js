require("dotenv").config();
const dns = require("dns");
dns.setServers(["8.8.8.8","1.1.1.1"]);
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URL)
    .then(() => console.log("MongoDB Connected Successfully!"))
    .catch((error) => console.log("MongoDB Connection Error:", error));

// Contact message schema
const contactSchema = new mongoose.Schema({
    name: String,
    email: String,
    message: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Contact = mongoose.model("Contact", contactSchema);

// Home route
app.get("/", (req, res) => {
    res.send("Mahii's Portfolio Backend is Running!");
});

// Contact route
app.post("/contact", async (req, res) => {
    try {
        const { name, email, message } = req.body;

        if (!name || !email || !message) {
            return res.status(400).json({
                success: false,
                message: "Please fill all the fields."
            });
        }

        const newContact = new Contact({
            name,
            email,
            message
        });

        await newContact.save();

        res.json({
            success: true,
            message: "Thank you for contacting me, " + name + "!"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Unable to save your message."
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});[[]]