// Supabase Edge Function: sends one invitation email through Resend.
// Deploy: npx supabase functions deploy send-invite
// Secret: npx supabase secrets set RESEND_API_KEY=re_...
import { createClient } from "npm:@supabase/supabase-js@2";

const FROM = "DropIn <onboarding@resend.dev>";
const TIME_ZONE = "America/Los_Angeles";

function escapeHtml(value: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };
  return value.replace(/[&<>"']/g, (c) => map[c]);
}

function serverKey(): string {
  const legacy = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (legacy) return legacy;
  return JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") ?? "{}").default;
}

Deno.serve(async (req) => {
  try {
    const { invitationId } = await req.json();
    if (!invitationId) {
      return Response.json(
        { ok: false, error: "invitationId is required" },
        { status: 400 },
      );
    }

    const admin = createClient(Deno.env.get("SUPABASE_URL")!, serverKey());

    // Who is calling? (verify_jwt already checked the token is valid.)
    const token = (req.headers.get("Authorization") ?? "").replace(
      "Bearer ",
      "",
    );
    const {
      data: { user },
    } = await admin.auth.getUser(token);
    if (!user) {
      return Response.json(
        { ok: false, error: "Please sign in" },
        { status: 401 },
      );
    }

    const { data: invite, error } = await admin
      .from("invitations")
      .select(
        "id, sender_id, recipient_email, games(title, sport, event_date, location)",
      )
      .eq("id", invitationId)
      .single();
    if (error || !invite || !invite.games) {
      return Response.json(
        { ok: false, error: "Invitation not found" },
        { status: 404 },
      );
    }
    if (invite.sender_id !== user.id) {
      return Response.json(
        { ok: false, error: "Not your invitation" },
        { status: 403 },
      );
    }

    const game = invite.games as {
      title: string;
      sport: string;
      event_date: string;
      location: string;
    };
    const when = new Date(game.event_date).toLocaleString("en-US", {
      timeZone: TIME_ZONE,
      dateStyle: "full",
      timeStyle: "short",
    });

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${Deno.env.get("RESEND_API_KEY")}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM,
        to: [invite.recipient_email],
        subject: `You're invited to ${game.title} on DropIn`,
        html: `
          <h2>You're invited to ${escapeHtml(game.title)}</h2>
          <p><strong>Sport:</strong> ${escapeHtml(game.sport)}</p>
          <p><strong>When:</strong> ${escapeHtml(when)}</p>
          <p><strong>Where:</strong> ${escapeHtml(game.location)}</p>
          <p>Open DropIn and sign in with this email address to accept or decline.</p>`,
        text:
          `You're invited to ${game.title}\n` +
          `Sport: ${game.sport}\nWhen: ${when}\nWhere: ${game.location}\n\n` +
          "Open DropIn and sign in with this email address to accept or decline.",
      }),
    });

    if (!response.ok) {
      console.error("Resend error", response.status, await response.text());
      await admin
        .from("invitations")
        .update({ status: "failed" })
        .eq("id", invitationId);
      return Response.json(
        { ok: false, error: "Email could not be sent" },
        { status: 502 },
      );
    }

    await admin
      .from("invitations")
      .update({ status: "sent" })
      .eq("id", invitationId);
    return Response.json({ ok: true });
  } catch (err) {
    console.error(err);
    return Response.json(
      { ok: false, error: "Unexpected error" },
      { status: 500 },
    );
  }
});
