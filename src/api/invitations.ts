import { getSupabase } from "@/lib/supabase";
import { isValidEmail, normalizeEmail } from "@/lib/validateEmail";

export type InviteGame = {
  id: string;
  title: string;
  sport: string;
  event_date: string;
  location: string;
  capacity: number;
};

export type ReceivedInvite = {
  id: string;
  game_id: string;
  status: string;
  created_at: string;
  game: InviteGame | null;
};

export type SendInviteResult = {
  id: string;
  /** False when the invite was saved but the email couldn't be sent. */
  emailed: boolean;
};

async function getSignedInUser() {
  const { data, error } = await getSupabase().auth.getUser();
  if (error || !data.user) {
    throw new Error("Please sign in to use invites.");
  }
  return data.user;
}

export async function sendInvitation({
  gameId,
  email,
}: {
  gameId: string;
  email: string;
}): Promise<SendInviteResult> {
  const supabase = getSupabase();
  const recipient = normalizeEmail(email);
  if (!isValidEmail(recipient)) {
    throw new Error("Enter a valid email address.");
  }

  const user = await getSignedInUser();
  if (user.email && normalizeEmail(user.email) === recipient) {
    throw new Error("You can't invite yourself.");
  }

  const { data: invite, error } = await supabase
    .from("invitations")
    .insert({ game_id: gameId, sender_id: user.id, recipient_email: recipient })
    .select("id")
    .single();
  if (error) {
    if (error.code === "23505") {
      throw new Error("This player already has an invite to this game.");
    }
    throw error;
  }

  // The invite is saved, so a registered user sees it on their Invites tab
  // even if the email can't be sent (for example, Resend's test mode).
  const { error: sendError } = await supabase.functions.invoke("send-invite", {
    body: { invitationId: invite.id },
  });

  return { id: invite.id, emailed: !sendError };
}

export async function fetchReceivedInvitations(): Promise<ReceivedInvite[]> {
  const supabase = getSupabase();
  const user = await getSignedInUser();
  if (!user.email) return [];

  const { data, error } = await supabase
    .from("invitations")
    .select(
      "id, game_id, status, created_at, games(id, title, sport, event_date, location, capacity)",
    )
    .eq("recipient_email", normalizeEmail(user.email))
    .in("status", ["pending", "sent"])
    .order("created_at", { ascending: false });
  if (error) throw error;

  return (data ?? []).map(({ games, ...invite }) => ({
    ...invite,
    game: (games as InviteGame | null) ?? null,
  }));
}

export async function acceptInvitation(invitationId: string): Promise<void> {
  const supabase = getSupabase();
  const user = await getSignedInUser();

  const { data: invite, error } = await supabase
    .from("invitations")
    .select("game_id, games(capacity, participants(user_id))")
    .eq("id", invitationId)
    .single();
  if (error) throw error;

  const game = invite.games as {
    capacity: number;
    participants: { user_id: string }[];
  } | null;
  if (!game) {
    throw new Error("This game was cancelled.");
  }
  const alreadyIn = game.participants.some((p) => p.user_id === user.id);
  if (!alreadyIn && game.participants.length >= game.capacity) {
    throw new Error("This game is full.");
  }

  if (!alreadyIn) {
    const { error: joinError } = await supabase
      .from("participants")
      .insert({ game_id: invite.game_id, user_id: user.id });
    if (joinError) throw joinError;
  }

  const { error: updateError } = await supabase
    .from("invitations")
    .update({ status: "accepted" })
    .eq("id", invitationId);
  if (updateError) throw updateError;
}

export async function declineInvitation(invitationId: string): Promise<void> {
  const supabase = getSupabase();
  const { error } = await supabase
    .from("invitations")
    .update({ status: "declined" })
    .eq("id", invitationId);
  if (error) throw error;
}
