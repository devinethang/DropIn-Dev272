import {
  ChatUser,
  fetchConversation,
  fetchProfile,
  Message,
  sendMessage,
  subscribeToIncoming,
} from "@/api/messages";
import { colors, styles } from "@/components/universal";
import { useCurrentUserId } from "@/hooks/useCurrentUserId";
import { errorMessage } from "@/lib/errorMessage";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function formatMessageTime(value: string) {
  return new Date(value).toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

export default function Conversation() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const userId = useCurrentUserId();
  const [profile, setProfile] = useState<ChatUser | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (!id) return;
    fetchProfile(id)
      .then(setProfile)
      .catch(() => {});
  }, [id]);

  useEffect(() => {
    if (!userId || !id) return;

    fetchConversation(userId, id)
      .then(setMessages)
      .catch(() => {});

    return subscribeToIncoming(userId, (message) => {
      if (message.sender_id !== id) return;
      setMessages((prev) =>
        prev.some((m) => m.id === message.id) ? prev : [message, ...prev],
      );
    });
  }, [userId, id]);

  async function handleSend() {
    const content = text.trim();
    if (!userId || !id || content === "") return;
    setSending(true);
    try {
      const message = await sendMessage(userId, id, content);
      setMessages((prev) => [message, ...prev]);
      setText("");
    } catch (error) {
      Alert.alert("Unable to send message", errorMessage(error));
    } finally {
      setSending(false);
    }
  }

  const name = profile?.username ?? "Conversation";
  const canSend = text.trim().length > 0 && !sending && userId !== null;

  const renderItem = ({ item }: { item: Message }) => {
    const mine = item.sender_id === userId;

    return (
      <View
        style={{
          alignSelf: mine ? "flex-end" : "flex-start",
          maxWidth: "80%",
          marginVertical: 4,
        }}
        accessible={true}
        accessibilityLabel={`${mine ? "You" : name}: ${item.content}, ${formatMessageTime(item.created_at)}`}
      >
        <View
          style={{
            backgroundColor: mine ? colors.primary : colors.surface,
            borderWidth: mine ? 0 : 1,
            borderColor: colors.border,
            borderRadius: 14,
            paddingHorizontal: 14,
            paddingVertical: 10,
          }}
        >
          <Text
            style={{ color: mine ? colors.white : colors.text, fontSize: 15 }}
          >
            {item.content}
          </Text>
        </View>
        <Text
          style={[
            styles.cardSub,
            { fontSize: 12, marginTop: 4, textAlign: mine ? "right" : "left" },
          ]}
        >
          {formatMessageTime(item.created_at)}
        </Text>
      </View>
    );
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: colors.bg }}
      edges={["top", "bottom"]}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 12,
            paddingHorizontal: 20,
            paddingVertical: 12,
            borderBottomWidth: 1,
            borderBottomColor: colors.border,
            backgroundColor: colors.surface,
          }}
        >
          <Pressable
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Back to messages"
          >
            <Text
              style={{ color: colors.primary, fontSize: 16, fontWeight: "600" }}
            >
              ‹ Back
            </Text>
          </Pressable>

          <View
            style={{
              width: 36,
              height: 36,
              borderRadius: 18,
              backgroundColor: colors.ice,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text
              style={{
                color: colors.primary,
                fontWeight: "700",
              }}
            >
              {name.charAt(0).toUpperCase()}
            </Text>
          </View>

          <Text style={[styles.cardTitle, { flex: 1 }]} numberOfLines={1}>
            {name}
          </Text>
        </View>

        {messages.length === 0 ? (
          <View style={{ flex: 1, justifyContent: "center", padding: 20 }}>
            <View
              style={[
                styles.card,
                { alignItems: "center", paddingVertical: 32 },
              ]}
            >
              <Text style={styles.cardTitle}>No messages yet</Text>
              <Text style={styles.cardSub}>Say Hi to {name}.</Text>
            </View>
          </View>
        ) : (
          <FlatList
            data={messages}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            inverted
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={{ padding: 20 }}
          />
        )}

        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 10,
            paddingHorizontal: 20,
            paddingVertical: 12,
            borderTopWidth: 1,
            borderTopColor: colors.border,
            backgroundColor: colors.bg,
          }}
        >
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Message..."
            placeholderTextColor={colors.muted}
            style={[styles.input, { flex: 1 }]}
            multiline
            accessibilityLabel="Message text"
          />
          <Pressable
            style={[
              styles.button,
              { alignSelf: "auto", opacity: canSend ? 1 : 0.5 },
            ]}
            onPress={handleSend}
            disabled={!canSend}
            accessibilityRole="button"
            accessibilityLabel="Send message"
            accessibilityState={{ disabled: !canSend }}
          >
            <Text style={styles.buttonText}>{sending ? "..." : "Send"}</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
