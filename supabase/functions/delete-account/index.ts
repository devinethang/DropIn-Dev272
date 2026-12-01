import { createClient } from "@supabase/supabase-js";

Deno.serve(async (req) => {
  if (req.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

  const authorization = req.headers.get("Authorization");

  if (!authorization?.startsWith("Bearer ")) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createClient(
    Deno.env.get("SUPABASE_URL")!,
    Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    },
  );

  const token = authorization.slice(7);

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser(token);

  if (error || !user) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { error: messagesError } = await supabase
      .from("messages")
      .delete()
      .or(`sender_id.eq.${user.id},receiver_id.eq.${user.id}`);

    if (messagesError) throw messagesError;

    const { error: participantsError } = await supabase
      .from("participants")
      .delete()
      .eq("user_id", user.id);

    if (participantsError) throw participantsError;

    while (true) {
      const { data: photos, error: photosError } = await supabase.storage
        .from("avatars")
        .list(user.id, { limit: 100 });

      if (photosError) throw photosError;

      if (!photos?.length) break;

      const paths = photos.map((photo) => `${user.id}/${photo.name}`);

      const { error: removeError } = await supabase.storage
        .from("avatars")
        .remove(paths);

      if (removeError) throw removeError;
    }

    const { error: deleteError } = await supabase.auth.admin.deleteUser(
      user.id,
    );

    if (deleteError) throw deleteError;

    return Response.json(
      { message: "Account deleted successfully" },
      { status: 200 },
    );
  } catch (error) {
    console.error("Account deletion failed:", error);

    return Response.json(
      { error: "Unable to complete account deletion. Please try again." },
      { status: 500 },
    );
  }
});
