const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

// Email configuration
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'emmanuel.libati@gmail.com',
        pass: 'your-app-password' // IMPORTANT: Use an app-specific password, not your regular password
    }
});

// Serve the HTML file
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Handle loan application submission
app.post('/submit-application', async (req, res) => {
    try {
        const {
            fullName,
            email,
            sex,
            nrc,
            province,
            town,
            appLoanAmount,
            appLoanPeriod,
            appLoanType,
            appInterest,
            appMonthlyPayment,
            appTotalRepayment
        } = req.body;

        // Validate required fields
        if (!fullName || !email || !nrc || !province || !town || !appLoanAmount || !appLoanPeriod) {
            return res.status(400).json({ 
                success: false, 
                message: 'Please fill in all required fields' 
            });
        }

        // Format loan type for display
        const loanTypeDisplay = {
            'personal': 'Personal Loan (15% APR)',
            'business': 'Business Loan (18% APR)',
            'emergency': 'Emergency Loan (22% APR)'
        };

        // Create email content
        const emailContent = `
            <h2>New Loan Application Received</h2>
            <p><strong>Application Date:</strong> ${new Date().toLocaleString()}</p>
            
            <h3>Applicant Information</h3>
            <ul>
                <li><strong>Full Names:</strong> ${fullName}</li>
                <li><strong>Email:</strong> ${email}</li>
                <li><strong>Sex:</strong> ${sex}</li>
                <li><strong>National Registration Number:</strong> ${nrc}</li>
                <li><strong>Province:</strong> ${province}</li>
                <li><strong>Town:</strong> ${town}</li>
            </ul>
            
            <h3>Loan Details</h3>
            <ul>
                <li><strong>Loan Amount:</strong> ZMW ${parseFloat(appLoanAmount).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</li>
                <li><strong>Loan Period:</strong> ${appLoanPeriod} months</li>
                <li><strong>Loan Type:</strong> ${loanTypeDisplay[appLoanType] || appLoanType}</li>
                <li><strong>Total Interest:</strong> ZMW ${parseFloat(appInterest).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</li>
                <li><strong>Monthly Payment:</strong> ZMW ${parseFloat(appMonthlyPayment).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</li>
                <li><strong>Total Repayment:</strong> ZMW ${parseFloat(appTotalRepayment).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</li>
            </ul>
            
            <p><strong>Please review this application and contact the applicant within 24 hours.</strong></p>
        `;

        // Send email
        const mailOptions = {
            from: 'emmanuel.libati@gmail.com',
            to: 'emmanuel.libati@gmail.com',
            subject: `New Loan Application - ${fullName}`,
            html: emailContent
        };

        await transporter.sendMail(mailOptions);

        // Send confirmation email to applicant
        const confirmationEmail = `
            <h2>Loan Application Received</h2>
            <p>Dear ${fullName},</p>
            <p>Thank you for your loan application. We have received your request for ZMW ${parseFloat(appLoanAmount).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}.</p>
            <p><strong>Application Details:</strong></p>
            <ul>
                <li>Loan Amount: ZMW ${parseFloat(appLoanAmount).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</li>
                <li>Loan Period: ${appLoanPeriod} months</li>
                <li>Monthly Payment: ZMW ${parseFloat(appMonthlyPayment).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</li>
                <li>Total Repayment: ZMW ${parseFloat(appTotalRepayment).toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}</li>
            </ul>
            <p>We will review your application and contact you within 24 hours with a decision.</p>
            <p>If you have any questions, please contact us at:</p>
            <p>Phone: +260 966234612<br>
            Email: info@quickloanfinance.com</p>
            <p>Best regards,<br>
            QuickLoan Finance Team</p>
        `;

        const confirmationOptions = {
            from: 'emmanuel.libati@gmail.com',
            to: email,
            subject: 'Loan Application Received - QuickLoan Finance',
            html: confirmationEmail
        };

        await transporter.sendMail(confirmationOptions);

        res.json({ 
            success: true, 
            message: 'Application submitted successfully! We will contact you within 24 hours.' 
        });

    } catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Error submitting application. Please try again later.' 
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Access your website at: http://localhost:${PORT}`);
});
