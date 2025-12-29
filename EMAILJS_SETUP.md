# QuickLoan Finance - EmailJS Setup Instructions

## Step 1: Create EmailJS Account
1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Sign up for a free account
3. Verify your email address

## Step 2: Configure Email Service
1. In EmailJS dashboard, go to "Email Services"
2. Click "Add New Service"
3. Choose "Gmail" (recommended)
4. Connect your Gmail account (emmanuel.libati@gmail.com)
5. Grant EmailJS permission to send emails on your behalf

## Step 3: Create Email Template
1. Go to "Email Templates" in EmailJS dashboard
2. Click "Create New Template"
3. Use the following template settings:

**Template ID:** (will be generated automatically)
**Subject:** New Loan Application - {{fullName}}

**Email Content (HTML):**
```html
<h2>New Loan Application Received</h2>
<p><strong>Application Date:</strong> {{date}}</p>

<h3>Applicant Information</h3>
<ul>
    <li><strong>Full Names:</strong> {{fullName}}</li>
    <li><strong>Email:</strong> {{email}}</li>
    <li><strong>Sex:</strong> {{sex}}</li>
    <li><strong>National Registration Number:</strong> {{nrc}}</li>
    <li><strong>Province:</strong> {{province}}</li>
    <li><strong>Town:</strong> {{town}}</li>
</ul>

<h3>Loan Details</h3>
<ul>
    <li><strong>Loan Amount:</strong> ZMW {{appLoanAmount}}</li>
    <li><strong>Loan Period:</strong> {{appLoanPeriod}} months</li>
    <li><strong>Loan Type:</strong> {{appLoanType}}</li>
    <li><strong>Total Interest:</strong> ZMW {{appInterest}}</li>
    <li><strong>Monthly Payment:</strong> ZMW {{appMonthlyPayment}}</li>
    <li><strong>Total Repayment:</strong> ZMW {{appTotalRepayment}}</li>
</ul>

<p><strong>Please review this application and contact the applicant within 24 hours.</strong></p>
```

## Step 4: Get Your Credentials
1. In EmailJS dashboard, go to "API Keys"
2. Copy your **Public Key**
3. Go to "Email Services" and copy your **Service ID**
4. Go to "Email Templates" and copy your **Template ID**

## Step 5: Update the Website Code
Replace the placeholder values in `index.html`:

```javascript
// Replace this line:
emailjs.init("YOUR_PUBLIC_KEY");

// With your actual public key:
emailjs.init("your_actual_public_key_here");

// Replace this line:
emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData)

// With your actual IDs:
emailjs.send('your_service_id_here', 'your_template_id_here', formData)
```

## Step 6: Test the Form
1. Open the website in your browser
2. Fill out the loan application form
3. Submit the form
4. Check your email (emmanuel.libati@gmail.com) for the application details

## Important Notes:
- EmailJS free plan allows 200 emails per month
- No server setup required - everything runs in the browser
- All form data is sent directly to your email
- You'll receive both the application details and a copy to the applicant
