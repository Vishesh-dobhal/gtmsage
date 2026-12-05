// Contact form endpoint.
// TODO: deliver the message (email provider, CRM, or webhook). For now it is validated and logged.
export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: pretend success so bots don't retry.
  if (body.website) return Response.json({ ok: true });

  const clean = (v, max) => String(v ?? "").trim().slice(0, max);
  const lead = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    company: clean(body.company, 160),
    service: clean(body.service, 60),
    message: clean(body.message, 4000),
  };

  if (!lead.name) return Response.json({ error: "Name is required." }, { status: 400 });
  if (!/^\S+@\S+\.\S+$/.test(lead.email)) return Response.json({ error: "A valid email is required." }, { status: 400 });
  if (lead.message.length < 10) return Response.json({ error: "Message is too short." }, { status: 400 });

  console.log("[contact] new lead", lead);
  return Response.json({ ok: true });
}
