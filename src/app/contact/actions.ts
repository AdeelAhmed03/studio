'use server';

import * as z from 'zod';
import nodemailer from 'nodemailer';

const formSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  message: z.string().min(10),
});

type State = {
  message: string;
  success: boolean;
};

export async function sendEmail(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = formSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid form data. Please check your inputs.',
      success: false,
    };
  }

  const { name, email, message } = validatedFields.data;

  // IMPORTANT: Replace with your own SMTP credentials in environment variables
  // For example, using Gmail, you'd need an App Password.
  // See Nodemailer docs for more info: https://nodemailer.com/
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === 'true', // true for 465, false for other ports
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  try {
    await transporter.sendMail({
      from: `"${name}" <${email}>`, // This might be overridden by your email provider
      to: process.env.SMTP_RECIPIENT_EMAIL, // Your receiving email address
      subject: `New Message from ${name} via Portfolio (Adeel Ahmed)`,
      text: message,
      html: `
        <h1>New message from your portfolio contact form</h1>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <hr>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    });

    return {
      message: 'Your message has been sent successfully!',
      success: true,
    };
  } catch (error) {
    console.error('Failed to send email:', error);
    return {
      message: 'Failed to send email. Please try again later.',
      success: false,
    };
  }
}
