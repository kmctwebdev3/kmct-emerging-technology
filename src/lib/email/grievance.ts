import { getResendClient } from './resend';
import { escapeHtml } from '@/lib/utils/escapeHtml';
import type { GrievanceFormData } from '@/lib/validations/grievance.schema';

function createGrievanceEmailTemplate(data: GrievanceFormData) {
  const safeName = escapeHtml(data.name);
  const safeRollOrEmpId = escapeHtml(data.rollOrEmpId);
  const safeEmail = data.email ? escapeHtml(data.email) : '';
  const safeDepartment = escapeHtml(data.department);
  const safeCourse = escapeHtml(data.course);
  const safeComplaint = escapeHtml(data.complaint).replace(/\n/g, '<br />');
  const safeRefNumber = escapeHtml(data.referenceNumber || 'N/A');

  const cellNames = (data.cellLabels && data.cellLabels.length > 0)
    ? data.cellLabels
    : data.selectedCells;
  const safeCells = cellNames.map((c) => escapeHtml(c)).join(', ');

  const now = new Date();
  const formattedDate = now.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 680px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 12px; background-color: #ffffff; color: #1f2937;">
      
      <div style="background: linear-gradient(135deg, #4A1525 0%, #350F1B 100%); color: #ffffff; padding: 24px; border-radius: 8px; margin-bottom: 24px;">
        <span style="font-size: 11px; font-weight: 700; letter-spacing: 0.15em; text-transform: uppercase; color: #fbcfe8; display: block; margin-bottom: 6px;">
          KMCT College of Engineering
        </span>
        <h2 style="margin: 0; font-size: 22px; font-weight: 700; color: #ffffff;">
          Online Grievance Redressal Portal
        </h2>
        <div style="margin-top: 14px; display: inline-block; background-color: rgba(255, 255, 255, 0.15); padding: 6px 14px; border-radius: 6px; font-family: monospace; font-size: 13px; font-weight: 700; letter-spacing: 0.05em; color: #ffffff;">
          Ref: ${safeRefNumber}
        </div>
      </div>

      ${
        data.isConfidential
          ? `
          <div style="background-color: #fef2f2; border-left: 4px solid #ef4444; padding: 14px 16px; border-radius: 6px; margin-bottom: 22px;">
            <p style="margin: 0; font-size: 13px; line-height: 1.5; color: #991b1b; font-weight: 600;">
              &#128274; CONFIDENTIALITY REQUESTED:
            </p>
            <p style="margin: 4px 0 0 0; font-size: 12.5px; color: #7f1d1d;">
              The complainant has opted to keep their identity strictly confidential. Only authorized members of the assigned grievance committee should review these details.
            </p>
          </div>
          `
          : ''
      }

      <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 13.5px;">
        <tbody>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f3f4f6; color: #6b7280; font-weight: 600; width: 170px;">Tracking Reference</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f3f4f6; font-weight: 700; font-family: monospace; color: #4A1525;">${safeRefNumber}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f3f4f6; color: #6b7280; font-weight: 600;">Submission Date & Time</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f3f4f6; color: #111827;">${formattedDate} IST</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f3f4f6; color: #6b7280; font-weight: 600;">Complainant Name</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f3f4f6; color: #111827; font-weight: 600;">
              ${safeName} ${data.isConfidential ? '<span style="color: #ef4444; font-size: 11px; font-weight: 600;">(Confidential)</span>' : ''}
            </td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f3f4f6; color: #6b7280; font-weight: 600;">Roll No. / Employee ID</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f3f4f6; color: #111827;">${safeRollOrEmpId}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f3f4f6; color: #6b7280; font-weight: 600;">Email</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f3f4f6; color: #111827;">
              ${
                safeEmail
                  ? `<a href="mailto:${safeEmail}" style="color: #4A1525; text-decoration: underline;">${safeEmail}</a>`
                  : '<span style="color: #9ca3af; font-style: italic;">Not provided</span>'
              }
            </td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f3f4f6; color: #6b7280; font-weight: 600;">Department</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f3f4f6; color: #111827;">${safeDepartment}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f3f4f6; color: #6b7280; font-weight: 600;">Course</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f3f4f6; color: #111827;">${safeCourse}</td>
          </tr>
          <tr>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f3f4f6; color: #6b7280; font-weight: 600;">Addressed Cell(s)</td>
            <td style="padding: 10px 12px; border-bottom: 1px solid #f3f4f6; color: #4A1525; font-weight: 600;">
              ${safeCells}
            </td>
          </tr>
        </tbody>
      </table>

      <div style="margin-top: 24px;">
        <h3 style="font-size: 15px; font-weight: 700; color: #111827; margin: 0 0 10px 0;">
          Grievance / Complaint Description:
        </h3>
        <div style="background-color: #f9fafb; border: 1px solid #e5e7eb; padding: 18px; border-radius: 8px; font-size: 13.5px; line-height: 1.6; color: #374151; white-space: normal;">
          ${safeComplaint}
        </div>
      </div>

      <div style="margin-top: 32px; pt: 16px; border-top: 1px solid #e5e7eb; font-size: 11.5px; color: #9ca3af; line-height: 1.5; text-align: center;">
        <p style="margin: 0;">
          This is an automated notification from the <strong>KMCT College of Engineering</strong> Grievance Redressal System.
        </p>
        <p style="margin: 4px 0 0 0;">
          Please log into your administrative dashboard or contact the grievance redressal coordinator to take appropriate action.
        </p>
      </div>

    </div>
  `;
}

export async function sendGrievanceEmail(data: GrievanceFormData) {
  const resend = getResendClient();
  const recipientEmail =
    process.env.GRIEVANCE_RECIPIENT?.trim() ||
    process.env.CONTACT_FORM_RECIPIENT?.trim() ||
    'sgc@kmctceet.org';
  const ref = data.referenceNumber || 'GRV';
  const cellNames = (data.cellLabels && data.cellLabels.length > 0)
    ? data.cellLabels.join(', ')
    : data.selectedCells.join(', ');
  const confidentialPrefix = data.isConfidential ? '[CONFIDENTIAL] ' : '';

  const subject = `${confidentialPrefix}[Grievance ${ref}] Submission for ${cellNames} from ${data.name}`;

  return resend.emails.send({
    from: 'KMCT Grievance Cell <onboarding@resend.dev>',
    to: [recipientEmail],
    ...(data.email && data.email.trim().length > 0 ? { replyTo: data.email.trim() } : {}),
    subject,
    html: createGrievanceEmailTemplate(data),
  });
}
