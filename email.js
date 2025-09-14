import express from 'express';
import bodyParser from 'body-parser';
import nodemailer from 'nodemailer';

const app = express();
const PORT = 5000;

app.use(bodyParser.json());

// POST endpoint to send email
app.post('/send-email', async (req, res) => {
    const { to, subject, text } = req.body;

    if (!to || !subject || !text) {
        return res.status(400).json({ success: false, error: 'Missing fields' });
    }

    try {
        // Create transporter
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: 'nsharan006@gmail.com',        
                pass: 'vhar euys fgbt zciu'            // Gmail App Password
            }
        });

        // Email options
        const mailOptions = {
            from: 'nsharan006@gmail.com',
            to,
            subject,
            text
        };

        // Send email
        const info = await transporter.sendMail(mailOptions);
        res.json({ success: true, message: 'Email sent', info });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, error: err.message });
    }
});

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
