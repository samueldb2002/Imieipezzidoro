import { NextResponse } from 'next/server'
import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  try {
    const { name, email, projectType, message } = await request.json()

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    await resend.emails.send({
      from: 'I Miei Pezzi d\'Oro <studio@imieipezzidoro.com>',
      to: 'studio@imieipezzidoro.com',
      replyTo: email,
      subject: `New enquiry from ${name}${projectType ? ` — ${projectType}` : ''}`,
      text: `Name: ${name}\nEmail: ${email}\nProject Type: ${projectType || 'Not specified'}\n\nMessage:\n${message}`,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
  }
}
