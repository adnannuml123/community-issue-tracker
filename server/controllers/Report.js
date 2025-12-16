const express = require('express')
const getAuth = require('../middlewares/getAuth')
const Report = require('../models/Report')
const { body, validationResult } = require('express-validator')
const sendMail = require('../services/mailSender')
const forwardReport = require('../templates/forwardReport')
const inProgressReport = require('../templates/inProgressReport')
const completeReport = require('../templates/completeReport')
const { default: mongoose } = require('mongoose')
const assignReport = require('../templates/assignReport')
const router = express.Router()

// Get All Reports. Using "api/report/getAll". Login required
router.get("/getAll", getAuth, async (req, res) => {
    try {
        // Check if not an admin
        if (req.user.role != 1 && req.user.role != 2) return res.status(401).json("Not authorized to access")

        // Match Criteria
        const matchCriteria = { isActive: true }
        if (req.user.role === 2) matchCriteria.assignedTo = new mongoose.Types.ObjectId(req.user.id)

        // Get all reports
        const reports = await Report.find(matchCriteria)
            .populate('reporter', 'name')
            .populate('assignedTo', 'name')
            .sort({ createdAt: -1 })

        // Returning response to the client
        return res.status(200).json(reports)

    } catch (err) {
        console.log(err)
        return res.status(500).json("Internal Server Error")
    }
})

// Get Pending Reports Count. Using "api/report/getPendingCount". Login required
router.get("/getPendingCount", getAuth, async (req, res) => {
    try {
        // Check if not an admin
        if (req.user.role != 1 && req.user.role != 2) return res.status(401).json("Not authorized to access")

        // Match Criteria
        const matchCriteria = { isActive: true, currentStatus: "Pending" }
        if (req.user.role === 2) matchCriteria.assignedTo = new mongoose.Types.ObjectId(req.user.id)

        // Get count of reports that are pending
        const pendingReports = await Report.countDocuments(matchCriteria)

        // Returning response to the client
        return res.status(200).json(pendingReports)

    } catch (err) {
        console.log(err)
        return res.status(500).json("Internal Server Error")
    }
})

// Get All by User. Using "api/report/getAllByUser". Login required
router.get("/getAllByUser", getAuth, async (req, res) => {
    try {
        // Check if not a User
        if (req.user.role != 3) return res.status(401).json("Not authorized to access")

        // Destructuring user id from request
        const { id } = req.user

        // Find all reports by user
        const reports = await Report.find({ reporter: id, isActive: true })
            .populate("assignedTo", "name")
            .sort({ createdAt: -1 })

        // Returning response to the client
        return res.status(200).json( reports )

    } catch (err) {
        console.log(err)
        return res.status(500).json("Internal Server Error")
    }
})

// Get Pending Reports. Using "api/report/getPending". Login required
router.get("/getPending", getAuth, async (req, res) => {
    try {
        // Check if not an admin
        if (req.user.role != 1 && req.user.role != 2) return res.status(401).json("Not authorized to access")

        // Match Criteria
        const matchCriteria = { isActive: true, currentStatus: "Pending" }
        if (req.user.role === 2) matchCriteria.assignedTo = new mongoose.Types.ObjectId(req.user.id)

        // Find all pending reports
        const pendingReports = await Report.find(matchCriteria)
            .populate('reporter', 'name')
            .populate('assignedTo', 'name')
            .sort({ createdAt: -1 })

        // Returning response to the client
        return res.status(200).json( pendingReports )

    } catch (err) {
        console.log(err)
        return res.status(500).json("Internal Server Error")
    }
})

// Get Forwarded Reports Count. Using "api/report/getForwardedCount". Login required
router.get("/getForwardedCount", getAuth, async (req, res) => {
    try {
        // Check if not an admin
        if (req.user.role != 1 && req.user.role != 2) return res.status(401).json("Not authorized to access")

        // Match Criteria
        const matchCriteria = { isActive: true, currentStatus: "Pending" }
        const tMatchCriteria = { isActive: true }
        if (req.user.role === 2) {
            matchCriteria.assignedTo = req.user.id
            tMatchCriteria.assignedTo = req.user.id
        }

        // Find all forwarded reports count
        const forwardedCount = await Report.countDocuments(matchCriteria).sort({ createdAt: -1 })
        const totalReports = await Report.countDocuments(tMatchCriteria)

        // Returning response to the client
        return res.status(200).json({ forwardedCount, totalReports })

    } catch (err) {
        console.log(err)
        return res.status(500).json("Internal Server Error")
    }
})

// Get In-Progress Reports Count. Using "api/report/getInProgressCount". Login required
router.get("/getInProgressCount", getAuth, async (req, res) => {
    try {
        // Check if not an admin
        if (req.user.role != 1 && req.user.role != 2) return res.status(401).json("Not authorized to access")

        // Match Criteria
        const matchCriteria = { isActive: true, currentStatus: "In-Progress" }
        const tMatchCriteria = { isActive: true }
        if (req.user.role === 2) {
            matchCriteria.assignedTo = req.user.id
            tMatchCriteria.assignedTo = req.user.id
        }

        // Find all in-progress reports count
        const inProgressCount = await Report.countDocuments(matchCriteria).sort({ createdAt: -1 })
        const totalReports = await Report.countDocuments(tMatchCriteria)

        // Returning response to the client
        return res.status(200).json({ inProgressCount, totalReports })

    } catch (err) {
        console.log(err)
        return res.status(500).json("Internal Server Error")
    }
})

// Get Past 14 Days Statistics. Using "api/report/getPastFourteenDaysStatistics"
router.get("/getPastFourteenDaysStatistics", getAuth, async (req, res) => {
    try {
        // Check if not an admin
        if (req.user.role != 1 && req.user.role != 2) return res.status(401).json("Not authorized to access")

        const fourteenDaysAgo = new Date()
        fourteenDaysAgo.setDate(fourteenDaysAgo.getDate() - 14)

        // Match Criteria
        const matchCriteria = { createdAt: { $gte: fourteenDaysAgo } }
        if (req.user.role === 2) matchCriteria.assignedTo = new mongoose.Types.ObjectId(req.user.id)

        const statistics = await Report.aggregate([
            {
                $match: matchCriteria
            },
            {
                $group: {
                    _id: { day: { $dayOfMonth: "$createdAt" } },
                    count: { $sum: 1 }
                }
            },
            {
                $project: {
                    _id: 0,
                    day: "$_id.day",
                    count: 1
                }
            },
            { $sort: { day: 1 } }
        ])

        // Calculate total count
        const totalCount = statistics.reduce((acc, d) => acc + d.count, 0)

        // Returning response to the client
        return res.status(200).json({ statistics, totalCount })

    } catch (err) {
        console.log(err)
        return res.status(500).json("Internal Server Error")
    }
})

// Get One. Using "api/report/getOne/:id". Login required
router.get("/getOne/:id", getAuth, async (req, res) => {
    try {
        // Check if not an admin
        if (req.user.role != 2 && req.user.role != 3) return res.status(401).json("Not authorized to access")

        // Destructuring the id from request
        const { id } = req.params

        // Find by ID
        const report = await Report.findById(id)

        if (!report) return res.status(404).json("Report not found")

        // Returning response to the client
        return res.status(200).json(report)
        
    } catch (err) {
        console.log(err)
        return res.status(500).json("Internal Server Error")
    }
})

const sendMailToClient = async (template, subject, to) => {
    // const template = storyForm( fullName, email, message )
    const mail = {
        to: to,
        subject: subject,
        message: template
    }
    
    try {
        const result = await sendMail(mail.to, mail.subject, mail.message)
        return result
    } catch (err) {
        console.log(err)
        return false
    }
}

// Add Report. Using "api/report/add". Login required
router.post("/add", 
    [
        body('title', 'Title is required').exists(),
        body('category', 'Category must be selected').exists(),
        body('subCategory', 'Sub category must be selected').exists(),
        body('description', 'Description is required').exists(),
        body('description', 'Description cannot be shorter than 20 characters').isLength({ min: 20 }),
        body('priority', 'Priority is required').exists()
    ],
    getAuth,
    async (req, res) => {
        try {
            // Get errors from request
            const errors = validationResult(req)

            // Check if errors exists return array
            if (!errors.isEmpty()) return res.status(400).json( errors.array() )

            // If not a reporter
            if (req.user.role != 3) return res.status(401).json("Not authorized to access")

            // Destructuring the request
            const { title, category, subCategory, description, priority } = req.body
            const { id } = req.user

            // Prepare a Status Array
            const status = [
                { 
                    statusType: "Pending",
                    description: "Report submitted successfully"
                }
            ]

            // Create a report
            const report = await Report.create({
                title: title,
                category: category,
                subCategory: subCategory,
                description: description,
                priority: priority,
                status: status,
                reporter: id
            })

            // Returning response to the client
            return res.status(200).json("Report submitted successfully !!")

        } catch (err) {
            console.log(err)
            return res.status(500).json("Internal Server Error")
        }
    }
)

// Update Report. Using "api/report/update/:id". Login required
router.put("/update/:id", 
    // [
    //     body('title', 'Title is required').exists(),
    //     body('category', 'Category must be selected').exists(),
    //     body('subCategory', 'Sub category must be selected').exists(),
    //     body('description', 'Description is required').exists(),
    //     body('description', 'Description is required').isLength({ min: 20 }),
    //     body('priority', 'Priority is required').exists()
    // ],
    getAuth,
    async (req, res) => {
        try {
            // Get errors from request
            const errors = validationResult(req)

            // Check if errors exists return array
            if (!errors.isEmpty()) return res.status(400).json( errors.array() )

            // If not a reporter
            if (req.user.role != 3) return res.status(401).json("Not authorized to access")

            // Destructuring the request
            const { title, subCategory, priority, description } = req.body
            const { id } = req.params

            // Check if report exists and valid
            let report = await Report.findById(id)

            if (!report) return res.status(404).json("Report not found")
            if (report.status.length > 1) return res.status(400).json("No Edit Access")

            // Prepare updated report
            const updatedReport = {}

            if (title) updatedReport.title = title
            if (subCategory) updatedReport.subCategory = subCategory
            if (priority) updatedReport.priority = priority
            if (description) updatedReport.description = description
            
            // Find report and update
            report = await Report.findByIdAndUpdate(id, { $set: updatedReport }, { $new: true })

            // Returning response to the client
            return res.status(200).json("Report updated successfully !!")

        } catch (err) {
            console.log(err)
            return res.status(500).json("Internal Server Error")
        }
    }
)

// Delete Report. Using "api/report/delete/:id". Login required
router.put("/delete/:id", getAuth, async (req, res) => {
    try {
        // If not a reporter
        if (req.user.role != 3) return res.status(401).json("Not authorized to access")

        // Destructuring the id from request
        const { id } = req.params

        // Prepare deleted report
        const deletedReport = { isActive: 0 }
        
        // Find report and update
        const report = await Report.findByIdAndUpdate(id, { $set: deletedReport }, { $new: true })

        // If report not found
        if (!report) return res.status(404).json("Report not found")

        // Returning response to the client
        return res.status(200).json("Report deleted successfully !!")

    } catch (err) {
        console.log(err)
        return res.status(500).json("Internal Server Error")
    }
})

// Get Statistics. Using "api/report/getStatistics". Login required
router.get("/getStatistics", getAuth, async (req, res) => {
    try {
        // Check if not an admin
        if (req.user.role != 1 && req.user.role != 2) return res.status(401).json("Not authorized to access")
            
        // Match Criteria
        const matchCriteria = { isActive: true }
        if (req.user.role === 2) matchCriteria.assignedTo = new mongoose.Types.ObjectId(req.user.id)

        // Get all reports
        const statistics = await Report.aggregate([
            {
                $match: matchCriteria
            },
            {
                $group: {
                    _id: "$category",
                    count: { $sum: 1 }
                }
            }
        ])

        const categories = ["WASA", "IESCO", "Municipality", "Other"]

        // Convert to fixed structure
        const finalStats = categories.reduce((acc, cat) => {
            const found = statistics.find(c => c._id === cat)
            acc[cat] = found ? found.count : 0
            return acc
        }, {})

        
        // Calculate total
        finalStats.totalReports = Object.values(finalStats).reduce((sum, c) => sum + c, 0)

        // Returning response to the client
        return res.status(200).json(finalStats)

    } catch (err) {
        console.log(err)
        return res.status(500).json("Internal Server Error")
    }
})

// Assign Admin. Using "api/report/assign/:id". Login required
router.put("/assign/:id", getAuth, async (req, res) => {
    try {
        // Check if not an admin
        if (req.user.role != 1) return res.status(401).json("Not authorized to access")

        const { adminId } = req.body

        const assignedReport = { assignedTo: new mongoose.Types.ObjectId(adminId) }

        // Destructure id from the request 
        const { id } = req.params
        
        // Find by id and assign an admin
        const report = await Report.findByIdAndUpdate(id, { $set: assignedReport }, { $new: true })

        // If report doesn't exists
        if (!report) return res.status(404).json("Report doesn't exists")

        // Get the name and email of reporter
        const reportUser = await Report.findById(id).select("reporter").populate("reporter", "name email")
        const reportAdmin = await Report.findById(id).select("assignedTo").populate("assignedTo", "name")

        // If user doesn't exists
        if (!reportUser.reporter.name) return res.status(404).json("Reporter doesn't exists")
        if (!reportAdmin.assignedTo.name) return res.status(404).json("Admin doesn't exists")

        // Send mail to the reporter
        const check = await sendMailToClient(assignReport(reportUser.reporter.name, report.title, reportAdmin.assignedTo.name), "CIS - Assign Agent on Issue Notification", reportUser.reporter.email)
        if (!check) return res.status(500).json("Internal Server Error - Cannot send email")

        // Returning response to the client
        return res.status(200).json("Agent assigned successfully")

    } catch (err) {
        console.log(err)
        return res.status(500).json("Internal Server Error")
    }
})

// Forward Report. Using "api/report/forward/:id". Login required
router.put("/forward/:id", getAuth, async (req, res) => {
    try {
        // Check if not an admin
        if (req.user.role != 2) return res.status(401).json("Not authorized to access")

        // Setup forward status
        const newStatus = {
            statusType: "Forwarded",
            description: "Report forwarded to the concerned department"
        }

        // Destructure id from the request 
        const { id } = req.params
        
        // Find by id and update report to forwarded
        const report = await Report.findByIdAndUpdate(id, { $push: { status: newStatus }, $set: { currentStatus: newStatus.statusType } }, { $new: true })

        // If report doesn't exists
        if (!report) return res.status(404).json("Report doesn't exists")

        // Get the name and email of reporter
        const reportUser = await Report.findById(id).select("reporter").populate("reporter", "name email")

        // If user doesn't exists
        if (!reportUser.reporter.name) return res.status(404).json("Reporter doesn't exists")

        // Send mail to the reporter
        const check = await sendMailToClient(forwardReport(reportUser.reporter.name, report.title), "CIS - Forwarding Report Notification", reportUser.reporter.email)
        if (!check) return res.status(500).json("Internal Server Error - Cannot send email")

        // Returning response to the client
        return res.status(200).json("Report forwarded successfully")

    } catch (err) {
        console.log(err)
        return res.status(500).json("Internal Server Error")
    }
})

// In-Progress. Using "api/report/inProgress/:id". Login required
router.put("/inProgress/:id", getAuth, async (req, res) => {
    try {
        // Check if not an admin
        if (req.user.role != 2) return res.status(401).json("Not authorized to access")

        const { description } = req.body

        // Setup assign team in-progress status
        const newStatus = {
            statusType: "In-Progress",
            description: description
        }

        // Destructure id from the request 
        const { id } = req.params
        
        // Find by id and update report to in-progress
        const report = await Report.findByIdAndUpdate(id, { $push: { status: newStatus }, $set: { currentStatus: newStatus.statusType } }, { $new: true })

        // If report doesn't exists
        if (!report) return res.status(404).json("Report doesn't exists")

        // Get the name and email of reporter
        const reportUser = await Report.findById(id).select("reporter").populate("reporter", "name email")

        // If user doesn't exists
        if (!reportUser.reporter.name) return res.status(404).json("Reporter doesn't exists")

        // Send mail to the reporter
        const check = await sendMailToClient(inProgressReport(reportUser.reporter.name, report.title), "CIS - Assign Team on Issue Notification", reportUser.reporter.email)
        if (!check) return res.status(500).json("Internal Server Error - Cannot send email")

        // Returning response to the client
        return res.status(200).json("Team assigned successfully")

    } catch (err) {
        console.log(err)
        return res.status(500).json("Internal Server Error")
    }
})

// Complete Report. Using "api/report/complete/:id". Login required
router.put("/complete/:id", getAuth, async (req, res) => {
    try {
        // Check if not an admin
        if (req.user.role != 2) return res.status(401).json("Not authorized to access")

        // Setup assign team in-progress status
        const newStatus = {
            statusType: "Resolved",
            description: "Issue has been resolved"
        }

        // Destructure id from the request 
        const { id } = req.params
        
        // Find by id and update report to complete
        const report = await Report.findByIdAndUpdate(id, { $push: { status: newStatus }, $set: { currentStatus: newStatus.statusType } }, { $new: true })

        // If report doesn't exists
        if (!report) return res.status(404).json("Report doesn't exists")

        // Get the name and email of reporter
        const reportUser = await Report.findById(id).select("reporter").populate("reporter", "name email")

        // If user doesn't exists
        if (!reportUser.reporter.name) return res.status(404).json("Reporter doesn't exists")

        // Send mail to the reporter
        const check = await sendMailToClient(completeReport(reportUser.reporter.name, report.title), "CIS - Complete Report Notification", reportUser.reporter.email)
        if (!check) return res.status(500).json("Internal Server Error - Cannot send email")
            
        // Returning response to the client
        return res.status(200).json("Issue resolved successfully")

    } catch (err) {
        console.log(err)
        return res.status(500).json("Internal Server Error")
    }
})

module.exports = router