import { getSupabase } from "@/lib/supabase";

export async function fetchDMIds(userId: string) {
  const { data, error } = await getSupabase()
    .from("messages")
    .select("sender_id, receiver_id, created_at")
    .or(`sender_id.eq.${userId},receiver_id.eq.${userId}`)
    .order("created_at", { ascending: false });
  if (error) throw error;

  const ids = new Set<string>();
  for (const m of data) {
    ids.add(m.sender_id === userId ? m.receiver_id : m.sender_id);
  }
  return [...ids];
}

export type ChatUser = {
  id: string;
  username: string | null;
  avatar_url: string | null;
};

export async function searchUsers(
  search: string,
  userId: string,
): Promise<ChatUser[]> {
  const { data, error } = await getSupabase()
    .from("profiles")
    .select("id, username, avatar_url")
    .ilike("username", `%${search}%`)
    .neq("id", userId)
    .order("username");
  if (error) throw error;
  return data as ChatUser[];
}

export async function fetchDmList(userId: string): Promise<ChatUser[]> {
  const partnerIds = await fetchDMIds(userId);
  if (partnerIds.length === 0) return [];

  const { data, error } = await getSupabase()
    .from("profiles")
    .select("id, username, avatar_url")
    .in("id", partnerIds);
  if (error) throw error;

  return partnerIds
    .map((id) => data.find((u) => u.id === id))
    .filter((u): u is ChatUser => u !== undefined);
}

export type Message = {
  id: string;
  sender_id: string;
  receiver_id: string;
  content: string;
  created_at: string;
};

export async function fetchProfile(id: string): Promise<ChatUser | null> {
  const { data, error } = await getSupabase()
    .from("profiles")
    .select("id, username, avatar_url")
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data as ChatUser | null;
}

export async function fetchConversation(
  userId: string,
  otherId: string,
): Promise<Message[]> {
  const { data, error } = await getSupabase()
    .from("messages")
    .select("id, sender_id, receiver_id, content, created_at")
    .or(
      `and(sender_id.eq.${userId},receiver_id.eq.${otherId}),and(sender_id.eq.${otherId},receiver_id.eq.${userId})`,
    )
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data as Message[];
}

export async function sendMessage(
  userId: string,
  receiverId: string,
  content: string,
): Promise<Message> {
  const { data, error } = await getSupabase()
    .from("messages")
    .insert({ sender_id: userId, receiver_id: receiverId, content })
    .select("id, sender_id, receiver_id, content, created_at")
    .single();
  if (error) throw error;
  return data as Message;
}

export function subscribeToIncoming(
  userId: string,
  onMessage: (message: Message) => void,
) {
  const supabase = getSupabase();
  const channel = supabase
    .channel(`incoming:${userId}`)
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "messages",
        filter: `receiver_id=eq.${userId}`,
      },
      (payload) => onMessage(payload.new as Message),
    )
    .subscribe();

  return () => {
    void supabase.removeChannel(channel);
  };
}
