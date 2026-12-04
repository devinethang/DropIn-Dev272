// Supabase Edge Function: sends one invitation email through Resend.
// Deploy: npx supabase functions deploy send-invite
// Secret: npx supabase secrets set RESEND_API_KEY=re_...
import { createClient } from "npm:@supabase/supabase-js@2";

const FROM = "DropIn <invites@mail.dropininvite.com>";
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
          <div style="background:#f8faff; font-family:Arial,sans-serif; padding:24px; text-align:center;">
            <div style="width:100%; max-width:460px; margin:0 auto;">
              <img
                src="https://dropin-confirmation.vercel.app/drop-in-logo.png"
                alt="Drop In logo"
                width="82"
                height="82"
                style="display:block; margin:0 auto 10px;"
              />

              <h1 style="color:#2455d6; font-size:38px; font-weight:800; letter-spacing:3px; margin:0;">
                DROP IN
              </h1>

              <p style="color:#536b99; font-size:14px; line-height:1.6; margin:8px 0 0;">
                Find your game. Join the fun.
              </p>

              <div style="background:#ffffff; border:1px solid #c4cbd9; border-radius:24px; padding:32px 24px; margin-top:26px;">
                <h2 style="color:#10265c; font-size:26px;">
                  You're invited!
                </h2>

                <p style="color:#536b99; font-size:16px; line-height:1.6;">
                  Your next adventure awaits! You've been invited to join ${escapeHtml(game.title)}.
                </p>

                <p style="color:#536b99; font-size:16px; line-height:1.6;">
                  <strong>Sport:</strong> ${escapeHtml(game.sport)}
                </p>

                <p style="color:#536b99; font-size:16px; line-height:1.6;">
                  <strong>When:</strong> ${escapeHtml(when)}
                </p>

                <p style="color:#536b99; font-size:16px; line-height:1.6;">
                  <strong>Where:</strong> ${escapeHtml(game.location)}
                </p>

                <p style="color:#536b99; font-size:16px; line-height:1.6;">
                  Open the Drop In app and sign in with this email address to accept or decline your invitation.
                </p>

                <p style="color:#2455d6; font-size:16px; line-height:1.6; font-weight:bold; border-top:1px solid #e9eefa; padding-top:20px; margin-top:24px;">
                  See you on the field!
                </p>
              </div>
            </div>
          </div>`,
        text:
          `You're invited to ${game.title}\n` +
          `Sport: ${game.sport}\nWhen: ${when}\nWhere: ${game.location}\n\n` +
          "Open DropIn and sign in with this email address to accept or decline.",
      }),
    });

    if (!response.ok) {
      // Keep the invite "pending" so the recipient still sees it in the app.
      console.error("Resend error", response.status, await response.text());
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
