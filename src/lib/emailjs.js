/**
 * Sends the contact form via EmailJS.
 * Requires VITE_EMAILJS_* variables in a local .env file.
 */
export async function sendContactEmail({ name, email, message }) {
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID

  if (!publicKey || !serviceId || !templateId) {
    throw new Error(
      'EmailJS is not configured. Add VITE_EMAILJS_PUBLIC_KEY, VITE_EMAILJS_SERVICE_ID, and VITE_EMAILJS_TEMPLATE_ID to a .env file.',
    )
  }

  const { default: emailjs } = await import('@emailjs/browser')

  await emailjs.send(
    serviceId,
    templateId,
    {
      from_name: name,
      reply_to: email,
      user_email: email,
      message,
    },
    { publicKey },
  )
}
