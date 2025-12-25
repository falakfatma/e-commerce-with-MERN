const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/ecommerce');

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
}, { timestamps: true });
const User = mongoose.model('user', userSchema);
module.exports = User;