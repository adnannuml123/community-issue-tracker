const mongoose = require('mongoose')
const { Schema } = mongoose

const StatusSchema = new Schema({
    statusType: { type: String, enum: [ "Pending", "Forwarded", "In-Progress", "Resolved" ], required: true },
    description: { type: String }
}, { timestamps: true })

const ReportSchema = new Schema({
    title: { type: String, required: true },
    category: { type: String, required: true },
    subCategory: { type: String, required: true },
    description: { type: String, required: true },
    priority: { type: String, required: true },
    currentStatus: { type: String, enum: [ "Pending", "Forwarded", "In-Progress", "Resolved" ], default: "Pending" },
    status: [ StatusSchema ],
    isActive: { type: Boolean, default: 1 },
    reporter: { type: Schema.Types.ObjectId, ref: 'user', required: true },
    assignedTo: { type: Schema.Types.ObjectId, ref: 'user' }
}, { timestamps: true })

const Report = mongoose.model('report', ReportSchema)
module.exports = Report

// Priority
// 1 => Low
// 2 => Medium
// 3 => High
// 4 => Critical

// Status
// 1 => Pending
// 2 => Assigned
// 3 => "In-Progress"
// 4 => "Resolved"