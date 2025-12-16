const mongoose = require('mongoose')
const { Schema } = mongoose

const UserSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    address: { type: String },
    password: { type: String, required: true },
    status: { type: Number, default: 1 },
    role: { type: Number, required: true }
}, { timestamps: true })

const User = mongoose.model('user', UserSchema)
module.exports = User

// Status
// -1 => Ban
// 0 => Inactive
// 1 => Active
// 2 => Deleted

// Roles
// 1 => Super Admin
// 2 => Admin
// 3 => Users