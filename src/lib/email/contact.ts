import { Resend } from 'resend';
import { escapeHtml } from '@/lib/utils/escapeHtml';
import type { ContactFormData } from '@/lib/validations/contact.schema';

const resend = new Resend(process.env.RESEND_API_KEY);

function createContactEmailTemplate(data: ContactFormData) {
  const safeName = escapeHtml(data.name);
  const safeEmail = escapeHtml(data.email);
  const safePhone = escapeHtml(data.phone || 'Not provided');
  const safePurpose = escapeHtml(data.purpose);
  const safeMessage = escapeHtml(data.message).replace(/\n/g, '<br />');

  return `
    <div style="font-family: sans-serif; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
      <h2 style="color: #4F46E5;">New Contact Form Submission</h2>
      <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; font-weight: bold; width: 120px;">Name</td>
          <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Email</td>
          <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">
            <a href="mailto:${safeEmail}" style="color: #4F46E5;">${safeEmail}</a>
          </td>
        </tr>
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Phone</td>
          <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${safePhone}</td>
        </tr>
        <tr>
          <td style="padding: 10px; border-bottom: 1px solid #e5e7eb; font-weight: bold;">Purpose</td>
          <td style="padding: 10px; border-bottom: 1px solid #e5e7eb;">${safePurpose}</td>
        </tr>
      </table>
      
      <h3 style="margin-top: 30px; color: #374151;">Message:</h3>
      <div style="background-color: #f9fafb; padding: 15px; border-radius: 6px; color: #4b5563;">
        ${safeMessage}
      </div>
    </div>
  `;
}

export async function sendContactEmail(data: ContactFormData) {
  const recipientEmail = process.env.CONTACT_FORM_RECIPIENT || 'info@kiic.kmct.edu.in';

  return resend.emails.send({
    from: 'KIIC Contact Form <onboarding@resend.dev>', // Change to verified domain in production
    to: [recipientEmail],
    replyTo: data.email,
    subject: `New Inquiry from ${data.name}: ${data.purpose || 'General'}`,
    html: createContactEmailTemplate(data),
  });
}
