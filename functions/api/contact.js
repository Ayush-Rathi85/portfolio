// Cloudflare Pages Function: /api/contact
// Optional env vars in Cloudflare Pages Settings -> Environment Variables:
// RESEND_API_KEY, CONTACT_TO_EMAIL, WEBHOOK_URL
export async function onRequestPost(context) {
  try {
    const body = await context.request.json();
    const { name, email, role, message } = body || {};
    if (!name || !email || !message) {
      return new Response(JSON.stringify({ error: 'Missing required fields: name, email, message' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      });
    }

    const env = context.env || {};
    if (env.RESEND_API_KEY) {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${env.RESEND_API_KEY}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          from: 'Portfolio <onboarding@resend.dev>',
          to: [env.CONTACT_TO_EMAIL || 'rathiayush85@gmail.com'],
          reply_to: email,
          subject: `[Portfolio] ${role || 'New Inquiry'} — ${name}`,
          text: `From: ${name} (${email})\nTopic: ${role || 'General'}\n\n${message}`
        })
      });
    }

    if (env.WEBHOOK_URL) {
      await fetch(env.WEBHOOK_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: `Portfolio Inquiry from **${name}** (${email}) — *${role || 'General'}*\n${message}`
        })
      });
    }

    return new Response(JSON.stringify({ ok: true, received_at: new Date().toISOString() }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Failed to process inquiry' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
