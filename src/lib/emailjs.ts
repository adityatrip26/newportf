/**
 * EmailJS Integration Helper
 *
 * SETUP (3 steps — takes ~5 minutes):
 * 1. Go to https://emailjs.com → Sign up free
 * 2. Add Email Service (Gmail recommended) → copy the Service ID
 * 3. Create Email Template using these variables:
 *      {{from_name}}, {{from_email}}, {{subject}}, {{message}}
 *    → copy the Template ID
 * 4. Go to Account → API Keys → copy your Public Key
 * 5. Paste all three values into .env.local and redeploy to Vercel
 */

import emailjs from "@emailjs/browser";

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export const sendEmail = async (formData: ContactFormData): Promise<void> => {
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    throw new Error(
      "EmailJS credentials not configured. Please fill in .env.local"
    );
  }

  await emailjs.send(
    serviceId,
    templateId,
    {
      from_name: formData.name,
      from_email: formData.email,
      subject: formData.subject,
      message: formData.message,
    },
    publicKey
  );
};
