const express = require('express')
const router = express.Router()

// Controllers Here
const User = require('../controllers/User')
const Report = require('../controllers/Report')
const Notice = require('../controllers/Notice')

// Base Routes Here
router.use("/auth", User)
router.use("/report", Report)
router.use("/notice", Notice)


module.exports = router