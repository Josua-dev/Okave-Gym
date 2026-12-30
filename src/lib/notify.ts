// Best-effort email notification for enquiry forms.
// POSTs to FormSubmit.co which forwards to the gym's inbox.
// No backend signup required; the first submission sends a one-click
// confirmation email to JOSHUA7919859@GMAIL.COM that must be clicked once.
export const ENQUIRY_EMAIL = 'JOSHUA7919859@GMAIL.COM';
const WHATSAPP_NUMBER = '264814691428';

export function enquiryWhatsAppUrl(payload: EnquiryPayload): string {
  const lines = [
    `*New OKAVE Fitness Gym enquiry* — ${payload.type.replace(/_/g, ' ')}`,
    `*Name:* ${payload.full_name}`,
    `*Phone:* ${payload.phone}`,
  ];
  if (payload.email) lines.push(`*Email:* ${payload.email}`);
  if (payload.membership) lines.push(`*Membership:* ${payload.membership}`);
  if (payload.preferred_contact)
    lines.push(`*Preferred contact:* ${payload.preferred_contact}`);
  if (payload.subject) lines.push(`*Subject:* ${payload.subject}`);
  if (payload.message) lines.push(`*Message:* ${payload.message}`);
  lines.push('');
  lines.push('Reply on WhatsApp or call +264 81 469 1428.');
  const text = lines.join('%0A');
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export async function notifyEnquiry(payload: EnquiryPayload): Promise<boolean> {
  const fd = new FormData();
  fd.append('_subject', `OKAVE Gym enquiry — ${payload.type.replace(/_/g, ' ')}`);
  fd.append('_template', 'table');
  fd.append('Type', payload.type);
  fd.append('Full Name', payload.full_name);
  fd.append('Phone', payload.phone);
  if (payload.email) fd.append('Email', payload.email);
  if (payload.membership) fd.append('Membership', payload.membership);
  if (payload.preferred_contact) fd.append('Preferred contact', payload.preferred_contact);
  if (payload.subject) fd.append('Subject', payload.subject);
  if (payload.message) fd.append('Message', payload.message);
  try {
    const res = await fetch(`https://formsubmit.co/${ENQUIRY_EMAIL}`, {
      method: 'POST',
      body: fd,
    });
    return res.ok;
  } catch {
    // best-effort; never break the user's flow
    return false;
  }
}
