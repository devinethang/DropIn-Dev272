import { ChatUser, fetchDmList, searchUsers } from "@/api/messages";
import { colors, styles } from "@/components/universal";
import { useCurrentUserId } from "@/hooks/useCurrentUserId";
import { useRouter } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import { FlatList, Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Messages() {
  const router = useRouter();
  const userId = useCurrentUserId();
  const [search, setSearch] = useState("");
  const [users, setUsers] = useState<ChatUser[]>([]);

  const query = search.trim();
  const isSearching = query.length > 0;
  const [refreshing, setRefreshing] = useState(false);

  const fetchUsers = useCallback((): Promise<ChatUser[]> => {
    if (!userId) return Promise.resolve([]);
    return isSearching ? searchUsers(query, userId) : fetchDmList(userId);
  }, [query, isSearching, userId]);

  useEffect(() => {
    fetchUsers()
      .then(setUsers)
      .catch(() => {});
  }, [fetchUsers]);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchUsers()
      .then(setUsers)
      .catch(() => {});
    setRefreshing(false);
  }, [fetchUsers]);

  const renderItem = ({ item }: { item: ChatUser }) => {
    const name = item.username ?? "Unknown user";

    return (
      <Pressable
        onPress={() =>
          router.push({
            pathname: "/messages/[id]",
            params: { id: item.id },
          })
        }
        style={styles.listButton}
        accessibilityRole="button"
        accessibilityLabel={`Message ${name}`}
        accessibilityHint="Opens your conversation"
      >
        <View
          style={{
            flexDirection: "row",
            alignItems: "center",
            gap: 12,
          }}
        >
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: colors.ice,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Text
              style={{
                color: colors.primary,
                fontSize: 16,
                fontWeight: "700",
              }}
            >
              {name.charAt(0).toUpperCase()}
            </Text>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.cardTitle} numberOfLines={1}>
              {name}
            </Text>
            <Text style={styles.cardSub}>
              {isSearching ? "Start a conversation" : "Open conversation"}
            </Text>
          </View>
        </View>
      </Pressable>
    );
  };

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: colors.bg }}
      edges={["top"]}
    >
      <View style={styles.container}>
        <FlatList
          data={users}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            paddingTop: 20,
            paddingBottom: 24,
          }}
          ListHeaderComponent={
            <View>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  backgroundColor: colors.surface,
                  borderWidth: 1,
                  borderColor: colors.border,
                  borderRadius: 14,
                  paddingHorizontal: 16,
                  marginBottom: 18,
                }}
              >
                <TextInput
                  value={search}
                  onChangeText={setSearch}
                  placeholder="Search users..."
                  placeholderTextColor={colors.muted}
                  style={{
                    flex: 1,
                    color: colors.text,
                    fontSize: 15,
                    paddingVertical: 14,
                  }}
                  autoCapitalize="none"
                  returnKeyType="search"
                  accessibilityLabel="Search users"
                />

                {search.length > 0 && (
                  <Pressable
                    onPress={() => setSearch("")}
                    accessibilityRole="button"
                    accessibilityLabel="Clear search"
                  >
                    <Text style={{ color: colors.primary, fontWeight: "600" }}>
                      Clear
                    </Text>
                  </Pressable>
                )}
              </View>

              <Text
                accessibilityRole="header"
                style={{
                  fontSize: 16,
                  fontWeight: "600",
                  color: colors.primary,
                  marginBottom: 12,
                }}
              >
                {isSearching ? "Users" : "Recent Messages"}
              </Text>
            </View>
          }
          ListEmptyComponent={
            <View
              style={[
                styles.card,
                { alignItems: "center", paddingVertical: 32 },
              ]}
            >
              <Text style={styles.cardTitle}>
                {isSearching ? "No users found" : "No messages yet"}
              </Text>
              <Text style={styles.cardSub}>
                {isSearching
                  ? "Try another name."
                  : "Search for a user to start a conversation."}
              </Text>
            </View>
          }
          refreshing={refreshing}
          onRefresh={onRefresh}
          contentInsetAdjustmentBehavior="automatic"
        />
      </View>
    </SafeAreaView>
  );
}
