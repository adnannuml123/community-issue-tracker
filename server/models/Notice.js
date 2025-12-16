const mongoose = require('mongoose')
const { Schema } = mongoose

const NoticeSchema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    isActive: { type: Boolean, default: 1, required: true }
}, { timestamps: true })

const Notice = mongoose.model('notice', NoticeSchema)
module.exports = Notice