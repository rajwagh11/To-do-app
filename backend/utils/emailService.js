const { Resend } = require('resend');

const sendEmail = async (to, subject, htmlContent) => {
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);

    // If using a verified domain on Resend, replace 'onboarding@resend.dev' with your verified email (e.g., 'hello@yourdomain.com')
    // Note: With 'onboarding@resend.dev', you can only send emails TO your verified Resend account email address.
    const fromAddress = 'onboarding@resend.dev';

    const { data, error } = await resend.emails.send({
      from: fromAddress,
      to: [to],
      subject: subject,
      html: htmlContent,
    });

    if (error) {
      console.error('Error sending email via Resend:', error);
      return false;
    }

    console.log('Email sent:', data?.id);
    return true;
  } catch (error) {
    console.error('Error sending email:', error);
    return false;
  }
};

module.exports = { sendEmail };
