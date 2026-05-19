import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
})

export async function sendClientConfirmation(
  email: string,
  fullName: string,
  referenceNo: string,
  companyName: string
) {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'RegisterZW <noreply@registerzw.co.zw>',
      to: email,
      subject: `Documents Received – Reference #${referenceNo}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff;">
          <div style="background: #0F2557; padding: 30px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 24px;">RegisterZW</h1>
            <p style="color: #a5b4fc; margin: 5px 0 0;">Zimbabwe Company Registration Services</p>
          </div>
          <div style="padding: 40px 30px;">
            <h2 style="color: #0F2557; margin-top: 0;">Documents Received</h2>
            <p style="color: #374151; line-height: 1.6;">Dear <strong>${fullName}</strong>,</p>
            <p style="color: #374151; line-height: 1.6;">
              Thank you for submitting your documents for <strong>${companyName}</strong>. 
              We have received your submission and our team will begin reviewing your documents shortly.
            </p>
            <div style="background: #F0FDF4; border: 1px solid #BBF7D0; border-radius: 8px; padding: 20px; margin: 24px 0;">
              <p style="color: #166534; margin: 0; font-size: 14px;"><strong>Your Reference Number:</strong></p>
              <p style="color: #15803D; font-size: 28px; font-weight: bold; margin: 8px 0 0; letter-spacing: 2px;">${referenceNo}</p>
            </div>
            <p style="color: #374151; line-height: 1.6;">
              Use this reference number to check your registration status at any time on our website 
              or contact us directly for updates.
            </p>
            <div style="background: #F9FAFB; border-radius: 8px; padding: 20px; margin: 24px 0;">
              <p style="color: #374151; margin: 0;"><strong>Next Steps:</strong></p>
              <ol style="color: #374151; line-height: 2; padding-left: 20px;">
                <li>Our team reviews your submitted documents</li>
                <li>We conduct a name availability search</li>
                <li>Documents are prepared and sent to you for signature</li>
                <li>Submission to the Companies Registry</li>
                <li>Approval and official documents issued</li>
              </ol>
            </div>
            <p style="color: #374151; line-height: 1.6;">
              If you have any questions, please contact us:
            </p>
            <p style="color: #374151;">
              📞 WhatsApp/Phone: ${process.env.COMPANY_PHONE || '+263771234567'}<br/>
              📧 Email: ${process.env.COMPANY_EMAIL || 'info@registerzw.co.zw'}
            </p>
          </div>
          <div style="background: #F9FAFB; padding: 20px; text-align: center; border-top: 1px solid #E5E7EB;">
            <p style="color: #9CA3AF; font-size: 12px; margin: 0;">
              © ${new Date().getFullYear()} RegisterZW. Zimbabwe Company Registration Services.
            </p>
          </div>
        </div>
      `,
    })
  } catch (error) {
    console.error('Failed to send client confirmation email:', error)
  }
}

export async function sendStatusUpdate(
  email: string,
  fullName: string,
  referenceNo: string,
  status: string,
  note?: string
) {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'RegisterZW <noreply@registerzw.co.zw>',
      to: email,
      subject: `Status Update: ${status} – Reference #${referenceNo}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #ffffff;">
          <div style="background: #0F2557; padding: 30px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 24px;">RegisterZW</h1>
          </div>
          <div style="padding: 40px 30px;">
            <h2 style="color: #0F2557;">Registration Status Update</h2>
            <p style="color: #374151;">Dear <strong>${fullName}</strong>,</p>
            <p style="color: #374151;">Your registration status has been updated.</p>
            <div style="background: #EEF2FF; border-radius: 8px; padding: 20px; margin: 24px 0; text-align: center;">
              <p style="color: #3730A3; margin: 0; font-size: 14px;">Current Status</p>
              <p style="color: #0F2557; font-size: 22px; font-weight: bold; margin: 8px 0 0;">${status}</p>
            </div>
            ${note ? `<div style="background: #FFF7ED; border: 1px solid #FED7AA; border-radius: 8px; padding: 16px; margin: 16px 0;"><p style="color: #9A3412; margin: 0;"><strong>Note from our team:</strong><br/>${note}</p></div>` : ''}
            <p style="color: #374151;">Reference: <strong>#${referenceNo}</strong></p>
          </div>
        </div>
      `,
    })
  } catch (error) {
    console.error('Failed to send status update email:', error)
  }
}

export async function sendQuotationEmail(
  email: string,
  clientName: string,
  services: string[],
  total: number,
  quotationId: string
) {
  try {
    const servicesList = services.map((s) => `<li style="line-height: 2;">${s}</li>`).join('')
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || 'RegisterZW <noreply@registerzw.co.zw>',
      to: email,
      subject: `Your Quotation from RegisterZW – #${quotationId.slice(0, 8).toUpperCase()}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: #0F2557; padding: 30px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0;">RegisterZW</h1>
          </div>
          <div style="padding: 40px 30px;">
            <h2 style="color: #0F2557;">Your Quotation</h2>
            <p>Dear ${clientName},</p>
            <p>Thank you for requesting a quotation. Here are your selected services:</p>
            <ul>${servicesList}</ul>
            <div style="background: #0F2557; color: white; border-radius: 8px; padding: 20px; text-align: center;">
              <p style="margin: 0; font-size: 14px;">Total Amount</p>
              <p style="font-size: 36px; font-weight: bold; margin: 8px 0;">$${total.toFixed(2)}</p>
              <p style="margin: 0; font-size: 12px; opacity: 0.7;">All amounts in USD</p>
            </div>
            <p style="margin-top: 24px;">Contact us to proceed: ${process.env.COMPANY_PHONE || '+263771234567'}</p>
          </div>
        </div>
      `,
    })
  } catch (error) {
    console.error('Failed to send quotation email:', error)
  }
}
