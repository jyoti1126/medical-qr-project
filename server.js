const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const QRCode = require('qrcode');
const User = require('./models/User'); 

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const MONGO_URI = "mongodb+srv://jyo_11:JyoRu112@cluster0.tvivykr.mongodb.net/?appName=Cluster0"; 

mongoose.connect(MONGO_URI)
  .then(() => console.log("MongoDB Connected!"))
  .catch((err) => console.log("DB Error:", err));

app.post('/api/save-user', async (req, res) => {
    try {
        const { name, bloodGroup, emergencyContact, allergies } = req.body;
        const uniqueId = "MED-" + Math.random().toString(36).substr(2, 9).toUpperCase();
        const newUser = new User({ name, bloodGroup, emergencyContact, allergies, uniqueId });
        const savedUser = await newUser.save();
        res.status(201).json({ user: savedUser });
    } catch (err) {
        res.status(500).json({ error: "Server Error" });
    }
});

app.get('/api/save-user/:id', async (req, res) => {
    try {
        const user = await User.findOne({ uniqueId: req.params.id });
        if (!user) return res.status(404).json({ message: "Not Found" });
        res.json(user);
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }
});

app.get('/api/generate-qr/:id', async (req, res) => {
    try {
        const id = req.params.id;
        // Scan karne par profile.html khulega ID ke saath
        const url = `http://${req.headers.host}/profile.html?id=${id}`; 
        const qrImage = await QRCode.toBuffer(url);
        res.type('png');
        res.send(qrImage);
    } catch (err) {
        res.status(500).send("QR Error");
    }
});

app.listen(5000, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:5000`);
});