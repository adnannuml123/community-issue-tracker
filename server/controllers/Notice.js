const express = require('express')
const router = express.Router()
const { body, validationResult } = require('express-validator')
const getAuth = require('../middlewares/getAuth')
const Notice = require('../models/Notice')

// Get All Notices. Using "api/notice/getAll". Login required
router.get("/getAll", getAuth, async (req, res) => {
    try {
        // If not a super admin
        if (req.user.role != 1) return res.status(401).json("Not authorized to access")

        // Find all 
        const notices = await Notice.find().sort({ createdAt: -1 })

        // Return response to the client
        return res.status(200).json(notices)

    } catch (err) {
        console.log(err)
        return res.status(500).json("Internal Server Error")
    }
})

// Get All Active. Using "api/notice/getAllActive". Login required
router.get("/getAllActive", getAuth, async (req, res) => {
    try {
        // If not a reporter
        if (req.user.role != 3) return res.status(401).json("Not authorized to access")

        // Find all active
        const notices = await Notice.find({ isActive: 1 }).sort({ createdAt: -1 })

        // Return response to the client
        return res.status(200).json(notices)

    } catch (err) {
        console.log(err)
        return res.status(500).json("Internal Server Error")
    }
})

// Get One by Id. Using "api/notice/getOne/:id". Login required
router.get("/getOne/:id", getAuth, async (req, res) => {
    try {
        // If not a super admin
        if (req.user.role != 1) return res.status(401).json("Not authorized to access")

        // Destructuring id from the request
        const { id } = req.params

        // Find one by id 
        const notice = await Notice.findById(id)

        // If notice doesn't exists 
        if (!notice) return res.status(404).json("Notice doesn't exists")

        // Return response to the client
        return res.status(200).json(notice)

    } catch (err) {
        console.log(err)
        return res.status(500).json("Internal Server Error")
    }
})

// Create Notice. Using "api/notice/add". Login required
router.post("/add",
    [
        body('title', 'Title cannot be blank').exists(),
        body('description', 'Description cannot be blank').exists()
    ],
    getAuth, 
    async (req, res) => {
        try {
            // Get errors from request
            const errors = validationResult(req)

            // Check if errors exists return array
            if (!errors.isEmpty()) return res.status(400).json( errors.array() )
            
            // If not an admin
            if (req.user.role != 1) return res.status(401).json("Not authorized to access")

            // Destructuring the request
            const { title, description } = req.body

            // Create notice
            await Notice.create({
                title: title,
                description: description
            })

            // Return response to the client
            return res.status(200).json("Notice added successfully !!")

        } catch (err) {
            console.log(err)
            return res.status(500).json("Internal Server Error")
        }
    }
)

// Update Notice. Using "api/notice/update/:id". Login required
router.put("/update/:id",
    [
        body('title', 'Title cannot be blank').exists(),
        body('description', 'Description cannot be blank').exists()
    ],
    getAuth, 
    async (req, res) => {
        try {
            // Get errors from request
            const errors = validationResult(req)

            // Check if errors exists return array
            if (!errors.isEmpty()) return res.status(400).json( errors.array() )
            
            // If not an admin
            if (req.user.role != 1) return res.status(401).json("Not authorized to access")

            // Destructuring the request
            const { title, description } = req.body
            const { id } = req.params

            const updatedNotice = {}

            if (title) updatedNotice.title = title
            if (description) updatedNotice.description = description

            // Find by id and update
            const notice = await Notice.findByIdAndUpdate(id, { $set: updatedNotice }, { $new: true } )

            // If notice doesn't exists 
            if (!notice) return res.status(404).json("Notice doesn't exists")

            // Return response to the client
            return res.status(200).json("Notice updated successfully !!")

        } catch (err) {
            console.log(err)
            return res.status(500).json("Internal Server Error")
        }
    }
)

// Active Notice. Using "api/notice/active/:id". Login required
router.put("/active/:id",
    getAuth, 
    async (req, res) => {
        try {            
            // If not an admin
            if (req.user.role != 1) return res.status(401).json("Not authorized to access")

            // Destructuring the request
            const { id } = req.params

            const activeNotice = { isActive: 1 }

            // Find by id and update
            const notice = await Notice.findByIdAndUpdate(id, { $set: activeNotice }, { $new: true } )

            // If notice doesn't exists 
            if (!notice) return res.status(404).json("Notice doesn't exists")

            // Return response to the client
            return res.status(200).json("Notice active successfully !!")

        } catch (err) {
            console.log(err)
            return res.status(500).json("Internal Server Error")
        }
    }
)

// Inactive Notice. Using "api/notice/inactive/:id". Login required
router.put("/inactive/:id",
    getAuth, 
    async (req, res) => {
        try {            
            // If not an admin
            if (req.user.role != 1) return res.status(401).json("Not authorized to access")

            // Destructuring the request
            const { id } = req.params

            const inActiveNotice = { isActive: 0 }

            // Find by id and update
            const notice = await Notice.findByIdAndUpdate(id, { $set: inActiveNotice }, { $new: true } )

            // If notice doesn't exists 
            if (!notice) return res.status(404).json("Notice doesn't exists")

            // Return response to the client
            return res.status(200).json("Notice inactive successfully !!")

        } catch (err) {
            console.log(err)
            return res.status(500).json("Internal Server Error")
        }
    }
)

module.exports = router