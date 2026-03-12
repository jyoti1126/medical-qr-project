const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    bloodGroup: { type: String, required: true },
    emergencyContact: { type: String, required: true },
    allergies: { type: String, default: "None" },
    medicalHistory: { type: String },
    uniqueId: { type: String, unique: true }
});

module.exports = mongoose.model('User', UserSchema);