import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'sandbox.smtp.mailtrap.io',
  port: parseInt(process.env.EMAIL_PORT || '2525'),
  auth: {
    user: process.env.EMAIL_USER || '55339fba538037',
    pass: process.env.EMAIL_PASS || '555f3f011fb4d3',
  },
});

interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail({ to, subject, html }: SendEmailOptions) {
  try {
    const info = await transporter.sendMail({
      from: process.env.EMAIL_FROM || '"Company HR" <noreply@company.com>',
      to,
      subject,
      html,
    });
    
    console.log('Email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('Error sending email:', error);
    return { success: false, error };
  }
}

export function generateWelcomeEmail(name: string, loginId: string, password: string): string {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #7c3aed; color: white; padding: 20px; text-align: center; }
          .content { background-color: #f9f9f9; padding: 30px; }
          .credentials { background-color: #fff; border: 1px solid #ddd; padding: 15px; margin: 20px 0; }
          .credential-item { margin: 10px 0; }
          .credential-label { font-weight: bold; color: #7c3aed; }
          .credential-value { font-family: monospace; background-color: #f5f3ff; padding: 5px 10px; display: inline-block; border-radius: 4px; }
          .footer { background-color: #333; color: white; padding: 15px; text-align: center; font-size: 12px; }
          .warning { background-color: #fef3c7; border-left: 4px solid #f59e0b; padding: 10px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Welcome to WorkZen HRMS</h1>
          </div>
          <div class="content">
            <h2>Hello ${name},</h2>
            <p>Your account has been successfully created in the WorkZen HR Management System. Below are your login credentials:</p>
            
            <div class="credentials">
              <div class="credential-item">
                <span class="credential-label">Login ID:</span><br>
                <span class="credential-value">${loginId}</span>
              </div>
              <div class="credential-item">
                <span class="credential-label">Temporary Password:</span><br>
                <span class="credential-value">${password}</span>
              </div>
            </div>
            
            <div class="warning">
              <strong>⚠️ Important Security Notice:</strong><br>
              This is a temporary password. Please log in and change your password immediately for security reasons.
            </div>
            
            <p><strong>Next Steps:</strong></p>
            <ol>
              <li>Visit the WorkZen HRMS login page</li>
              <li>Enter your Login ID and temporary password</li>
              <li>Navigate to your profile settings</li>
              <li>Change your password to something secure and memorable</li>
            </ol>
            
            <p>If you have any questions or need assistance, please contact the HR department.</p>
            
            <p>Best regards,<br>WorkZen HR Team</p>
          </div>
          <div class="footer">
            <p>&copy; 2025 WorkZen HRMS. All rights reserved.</p>
            <p>This is an automated email. Please do not reply to this message.</p>
          </div>
        </div>
      </body>
    </html>
  `;
}

export function generateOTPEmail(name: string, otp: string): string {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background-color: #7c3aed; color: white; padding: 20px; text-align: center; }
          .content { background-color: #f9f9f9; padding: 30px; }
          .otp-box { background-color: #fff; border: 2px solid #7c3aed; padding: 30px; margin: 20px 0; text-align: center; }
          .otp-code { font-size: 32px; font-weight: bold; color: #7c3aed; letter-spacing: 8px; font-family: monospace; }
          .footer { background-color: #333; color: white; padding: 15px; text-align: center; font-size: 12px; }
          .warning { background-color: #fee2e2; border-left: 4px solid #ef4444; padding: 10px; margin: 20px 0; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>Password Reset Request</h1>
          </div>
          <div class="content">
            <h2>Hello ${name},</h2>
            <p>We received a request to reset your WorkZen HRMS password. Use the One-Time Password (OTP) below to complete the password reset:</p>
            
            <div class="otp-box">
              <p style="margin: 0; color: #666;">Your OTP Code:</p>
              <div class="otp-code">${otp}</div>
              <p style="margin: 10px 0 0; color: #666; font-size: 14px;">Valid for 10 minutes</p>
            </div>
            
            <div class="warning">
              <strong>⚠️ Security Alert:</strong><br>
              If you did not request a password reset, please ignore this email or contact the HR department immediately.
            </div>
            
            <p><strong>Instructions:</strong></p>
            <ol>
              <li>Enter the OTP code on the password reset page</li>
              <li>Create a new secure password</li>
              <li>Confirm your new password</li>
            </ol>
            
            <p>For security reasons, this OTP will expire in 10 minutes.</p>
            
            <p>Best regards,<br>WorkZen HR Team</p>
          </div>
          <div class="footer">
            <p>&copy; 2025 WorkZen HRMS. All rights reserved.</p>
            <p>This is an automated email. Please do not reply to this message.</p>
          </div>
        </div>
      </body>
    </html>
  `;
}

export function generatePassword(): string {
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const special = '!@#$%^&*';
  
  let password = '';
  password += uppercase[Math.floor(Math.random() * uppercase.length)];
  password += lowercase[Math.floor(Math.random() * lowercase.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += special[Math.floor(Math.random() * special.length)];
  
  const allChars = uppercase + lowercase + numbers + special;
  for (let i = 0; i < 8; i++) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }
  
  return password.split('').sort(() => Math.random() - 0.5).join('');
}

export function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}
