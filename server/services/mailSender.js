const nodemailer = require('nodemailer')
require('dotenv').config()

const transporter = nodemailer.createTransport(
    {
        secure: true,
        host: process.env.NM_HOST,
        port: process.env.NM_PORT,
        auth: {
            user: process.env.NM_USER,
            pass: process.env.NM_APP_PASS
        }
    }
)

const sendMail = async (to, subject, message) => {
    try {
        let info = await transporter.sendMail(
            {
                from: process.env.NM_USER,
                to: to,
                subject: subject,
                html: message
            }
        )

        console.log("Email sent: %s", info.messageId);
        return true
    } catch (err) {
        console.error("Error sending email: ", err)
        return false
    }
}

module.exports = sendMail