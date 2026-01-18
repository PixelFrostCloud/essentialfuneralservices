# Email Configuration Guide

To enable email sending in Essential Funeral Services, you have two options:

## Option 1: Using EmailJS (Recommended)

EmailJS is a free service that allows you to send emails directly from your frontend without a backend.

### Setup Steps:

1. **Sign up for EmailJS:**
   - Go to https://www.emailjs.com/
   - Click "Sign Up"
   - Create a free account

2. **Create an Email Service:**
   - In the EmailJS dashboard, go to "Email Services"
   - Click "Add New Service"
   - Choose "Gmail" or your preferred email provider
   - Follow the prompts to authorize your email account
   - Copy the Service ID (looks like: `service_xxxxxxxxx`)

3. **Create an Email Template:**
   - Go to "Email Templates" 
   - Click "Create New Template"
   - Use this template structure:
     ```
     To: {{to_email}}
     From: {{from_name}} <{{from_email}}>
     Subject: {{subject}}
     
     New {{type}} Submission:
     
     Name: {{from_name}}
     Email: {{from_email}}
     Phone: {{phone}}
     Subject: {{subject}}
     
     Message:
     {{message}}
     ```
   - Save and copy the Template ID (looks like: `template_xxxxxxxxx`)

4. **Get Your Public Key:**
   - Go to "Account" settings
   - Find "API Keys" section
   - Copy your Public Key

5. **Update .env file:**
   ```
   VITE_EMAILJS_SERVICE_ID=service_xxxxxxxxx
   VITE_EMAILJS_TEMPLATE_ID=template_xxxxxxxxx
   VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
   VITE_SUPPORT_EMAIL=support@essentialfuneralservices.com
   ```

6. **Restart your dev server** for changes to take effect.

## Option 2: Using FormSubmit (Alternative)

If EmailJS is not configured, the system will automatically fall back to FormSubmit.co, which is a free alternative that doesn't require any setup beyond having an email address.

### How it works:
- Users fill out the form
- Submission is sent to FormSubmit.co
- FormSubmit forwards the email to your support email address
- The user receives an auto-response confirmation

## Testing

After configuration:

1. Start your dev server: `npm run dev`
2. Navigate to the Contact or Pre-Planning page
3. Fill out and submit a form
4. Check your support email inbox for the submission

The email should arrive within seconds if properly configured.

## Troubleshooting

If emails aren't being received:

1. **Check console errors:**
   - Open browser DevTools (F12)
   - Go to Console tab
   - Look for error messages

2. **Verify environment variables:**
   - Restart dev server after updating .env
   - Check that all keys are properly copied

3. **Check spam folder:**
   - Emails might be filtered as spam
   - Add the sender email to your contacts

4. **Test with FormSubmit:**
   - Temporarily remove EmailJS keys from .env
   - System will use FormSubmit as fallback

For support, visit:
- EmailJS: https://www.emailjs.com/docs/
- FormSubmit: https://formsubmit.co/
