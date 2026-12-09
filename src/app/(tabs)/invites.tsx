import { colors, styles, themedStyles } from "@/components/universal";
import { useCurrentUserId } from "@/hooks/useCurrentUserId";
import { useGames } from "@/hooks/useGames";
import {
  useAcceptInvite,
  useDeclineInvite,
  useReceivedInvites,
  useSendInvite,
} from "@/hooks/useInvitations";
import { isValidEmail } from "@/lib/validateEmail";
import { useRouter } from "expo-router";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

function formatWhen(isoDate: string): string {
  return new Date(isoDate).toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function Invites() {
  const router = useRouter();
  const userId = useCurrentUserId();
  const {
    data: games = [],
    refetch: refetchGames,
    isRefetching: gamesRefetching,
  } = useGames();
  const received = useReceivedInvites();
  const sendInvite = useSendInvite();
  const acceptInvite = useAcceptInvite();
  const declineInvite = useDeclineInvite();

  // Used to keep the email field above the keyboard (#88).
  const scrollRef = useRef<ScrollView>(null);
  const [gameId, setGameId] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);

  // Games you host or joined that are still upcoming and have open spots.
  // Read the clock once when the screen opens (calling it on every render breaks React's purity rule).
  const [now] = useState(() => Date.now());
  const myGames = games.filter(
    (game) =>
      userId !== null &&
      (game.created_by === userId || game.participant_ids.includes(userId)) &&
      new Date(game.event_date).getTime() > now &&
      game.participant_ids.length < game.capacity,
  );

  const handleSend = () => {
    Keyboard.dismiss();
    if (!gameId) {
      Alert.alert("Choose a game", "Pick which game to invite them to.");
      return;
    }
    if (!isValidEmail(email)) {
      setEmailError("Enter a valid email address.");
      return;
    }
    setEmailError(null);

    sendInvite.mutate(
      { gameId, email },
      {
        onSuccess: ({ emailed }) => {
          if (emailed) {
            Alert.alert("Invite sent", `We emailed ${email.trim()}.`);
          } else {
            Alert.alert(
              "Invite saved",
              `${email.trim()} will see it on their Invites tab after signing in. The email couldn't be sent right now.`,
            );
          }
          setEmail("");
        },
        onError: (error) => Alert.alert("Couldn't send invite", error.message),
      },
    );
  };

  const handleAccept = (invitationId: string) => {
    acceptInvite.mutate(invitationId, {
      onSuccess: () =>
        Alert.alert("You're in!", "The game is now in My Games › Joined."),
      onError: (error) => Alert.alert("Couldn't join", error.message),
    });
  };

  const handleDecline = (invitationId: string) => {
    declineInvite.mutate(invitationId, {
      onError: (error) => Alert.alert("Couldn't decline", error.message),
    });
  };

  const answering = acceptInvite.isPending || declineInvite.isPending;
  const invites = received.data ?? [];
  const refreshing = received.isRefetching || gamesRefetching;
  const onRefresh = () => {
    void Promise.all([received.refetch(), refetchGames()]);
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "android" ? "height" : undefined}
    >
      <ScrollView
        ref={scrollRef}
        testID="invites-scroll"
        style={styles.container}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="interactive"
        automaticallyAdjustKeyboardInsets
        contentContainerStyle={{
          paddingTop: 20,
          paddingBottom: 40,
        }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        contentInsetAdjustmentBehavior="automatic"
      >
        <Text style={local.sectionLabel} accessibilityRole="header">
          Received Invites
        </Text>

        {received.isLoading ? (
          <View style={[styles.card, local.centered]}>
            <ActivityIndicator />
          </View>
        ) : received.error ? (
          <View style={[styles.card, local.centered]}>
            <Text style={local.emptyTitle}>Couldn&apos;t load invites</Text>
            <Pressable onPress={() => received.refetch()}>
              <Text style={local.link}>Try again</Text>
            </Pressable>
          </View>
        ) : invites.length === 0 ? (
          <View style={[styles.card, local.centered]}>
            <Text style={local.emptyTitle}>No invites yet</Text>
            <Text style={local.emptyText}>
              Invitations to join games will appear here.
            </Text>
          </View>
        ) : (
          invites.map((invite) => (
            <View key={invite.id} style={styles.card}>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={`View ${invite.game?.title ?? "game"} details`}
                onPress={() =>
                  router.push({
                    pathname: "/game/[id]",
                    params: { id: invite.game_id },
                  })
                }
              >
                <Text style={local.gameTitle}>
                  {invite.game?.title ?? "Game"}
                </Text>
                {invite.game ? (
                  <>
                    <Text style={local.gameMeta}>
                      {invite.game.sport} · {formatWhen(invite.game.event_date)}
                    </Text>
                    <Text style={local.gameMeta}>{invite.game.location}</Text>
                  </>
                ) : null}
              </Pressable>

              <View style={local.row}>
                <Pressable
                  accessibilityRole="button"
                  style={[styles.button, local.flex]}
                  disabled={answering}
                  onPress={() => handleAccept(invite.id)}
                >
                  <Text style={local.buttonText}>Accept</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  style={[local.outlineButton, local.flex]}
                  disabled={answering}
                  onPress={() => handleDecline(invite.id)}
                >
                  <Text style={local.outlineText}>Decline</Text>
                </Pressable>
              </View>
            </View>
          ))
        )}

        <Text
          style={[local.sectionLabel, { marginTop: 18 }]}
          accessibilityRole="header"
        >
          Invite a Player
        </Text>

        <View style={styles.card}>
          <Text style={local.label}>Game</Text>
          {myGames.length === 0 ? (
            <Text style={local.emptyText}>
              Host or join an upcoming game to invite players.
            </Text>
          ) : (
            myGames.map((game) => {
              const selected = game.id === gameId;
              return (
                <Pressable
                  key={game.id}
                  accessibilityRole="radio"
                  accessibilityState={{ selected }}
                  onPress={() => setGameId(game.id)}
                  style={[local.option, selected && local.optionSelected]}
                >
                  <Text style={local.gameTitle}>{game.title}</Text>
                  <Text style={local.gameMeta}>
                    {game.sport} · {formatWhen(game.event_date)}
                  </Text>
                </Pressable>
              );
            })
          )}

          <Text style={[local.label, { marginTop: 12 }]}>Player email</Text>
          <TextInput
            style={styles.input}
            onChangeText={(text) => {
              setEmail(text);
              if (emailError) setEmailError(null);
            }}
            value={email}
            placeholder="friend@example.com"
            placeholderTextColor={colors.muted}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="send"
            onSubmitEditing={handleSend}
            onFocus={() => {
              // Wait for the keyboard to open, then scroll the field into view.
              setTimeout(() => {
                scrollRef.current?.scrollToEnd({ animated: true });
              }, 300);
            }}
          />
          {emailError ? <Text style={local.error}>{emailError}</Text> : null}

          <Pressable
            accessibilityRole="button"
            onPress={handleSend}
            disabled={sendInvite.isPending}
            style={[styles.button, sendInvite.isPending && { opacity: 0.6 }]}
          >
            <Text style={local.buttonText}>
              {sendInvite.isPending ? "Sending…" : "Send Invite"}
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const local = themedStyles(() =>
  StyleSheet.create({
    sectionLabel: {
      fontSize: 16,
      fontWeight: "600",
      color: colors.primary,
      marginBottom: 12,
    },
    centered: {
      alignItems: "center",
      paddingVertical: 32,
      paddingHorizontal: 24,
    },
    emptyTitle: {
      fontSize: 20,
      fontWeight: "700",
      color: colors.text,
      marginBottom: 8,
    },
    emptyText: {
      fontSize: 14,
      color: colors.muted,
      textAlign: "center",
      lineHeight: 22,
    },
    link: { color: colors.primary, fontWeight: "600", marginTop: 4 },
    label: { fontWeight: "600", color: colors.text, marginBottom: 6 },
    gameTitle: { fontSize: 16, fontWeight: "700", color: colors.text },
    gameMeta: { fontSize: 14, color: colors.muted, marginTop: 2 },
    option: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 10,
      padding: 12,
      marginBottom: 8,
    },
    optionSelected: { borderColor: colors.primary, borderWidth: 2 },
    row: { flexDirection: "row", gap: 10, marginTop: 12 },
    flex: { flex: 1, alignItems: "center" },
    buttonText: { fontSize: 16, color: "#FFFFFF", fontWeight: "600" },
    outlineButton: {
      borderWidth: 1,
      borderColor: colors.primary,
      borderRadius: 8,
      paddingVertical: 10,
      paddingHorizontal: 16,
    },
    outlineText: { fontSize: 16, color: colors.primary, fontWeight: "600" },
    error: { color: colors.error, marginTop: -4, marginBottom: 8 },
  }),
);
