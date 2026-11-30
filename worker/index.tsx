import { Resend } from "resend";
import EmailTemplate from "./emailTemplate";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact") {
      if (request.method !== "POST") {
        return new Response("Method not allowed", {
          status: 405,
          headers: { Allow: "POST" },
        });
      }
      return handleContact(request, env);
    }

    return new Response("Not found", { status: 404 });
  },
} satisfies ExportedHandler<Env>;

async function handleContact(request: Request, env: Env): Promise<Response> {
  let form: FormData;
  const resend = new Resend(env.RESEND_API_KEY);

  try {
    form = await request.formData();
  } catch {
    return Response.json(
      { ok: false, error: "Invalid Request" },
      { status: 400 },
    );
  }

  const field = (key: string) => {
    const value = form.get(key);
    return typeof value === "string" ? value.trim() : "";
  };

  if (field("company_url")) return Response.json({ ok: true });

  const name = field("name");
  const email = field("email");
  const phone = field("phone");
  const subject = field("subject").replace(/[\r\n]+/g, " ");
  const message = field("message");

  if (!name || !email || !subject || !message) {
    return Response.json(
      { ok: false, error: "Missing fields" },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json(
      { ok: false, error: "Invalid email" },
      { status: 400 },
    );
  }

  const { error } = await resend.emails.send({
    from: "Portfolio <onboarding@resend.dev>",
    to: [env.CONTACT_TO_EMAIL],
    replyTo: email,
    subject: subject,
    react: (
      <EmailTemplate
        name={name}
        email={email}
        phone={phone}
        subject={subject}
        message={message}
      />
    ),
  });

  if (error) {
    console.error("Resend error", error);
    return Response.json(
      { ok: false, error: "Could not send" },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
