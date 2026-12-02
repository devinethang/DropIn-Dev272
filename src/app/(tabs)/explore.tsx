import { GameQueryState } from "@/components/GameQueryState";
import { colors, styles } from "@/components/universal";
import { formatGameDate, formatGameTime, type Game } from "@/data/games";
import { useGames } from "@/hooks/useGames";
import { getSupabase } from "@/lib/supabase";
import { useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";

const sports = [
  "All",
  "Soccer",
  "Basketball",
  "Football",
  "Baseball",
  "Lacrosse",
];

export default function Explore() {
  const router = useRouter();
  const [selectedSport, setSelectedSport] = useState("All");
  const [search, setSearch] = useState("");
  const gamesQuery = useGames();

  const query = search.trim().toLowerCase();

  const [, setData] = useState<{ id: string; title: string }[]>([]); //'data' was removed to fix a lint error
  const setItems = (items: { id: string; title: string }[]) => {
    setData(items);
  };

  const fetchItems = useCallback(async () => {
    const { data, error } = await getSupabase()
      .from("games")
      .select("id, title")
      .order("event_date", { ascending: false });

    if (error) {
      console.error("Error fetching items:", error.message); // eslint-disable-line no-console
      return;
    }

    if (data) {
      setItems(data);
    }
  }, []);

  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    try {
      fetchItems();
    } finally {
      setRefreshing(false);
    }
  }, [fetchItems]);

  const filteredGames = (gamesQuery.data ?? []).filter((game) => {
    const matchesSport =
      selectedSport === "All" || game.sport === selectedSport;

    const matchesSearch =
      game.title.toLowerCase().includes(query) ||
      game.sport.toLowerCase().includes(query) ||
      game.location.toLowerCase().includes(query);

    return matchesSport && matchesSearch;
  });

  const renderItem = ({ item }: { item: Game }) => (
    <Pressable
      onPress={() =>
        router.push({
          pathname: "/game/[id]",
          params: { id: item.id },
        })
      }
      style={styles.listButton}
    >
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
        }}
      >
        <Text style={[styles.cardTitle, { flex: 1 }]} numberOfLines={2}>
          {item.title}
        </Text>

        <View
          style={{
            backgroundColor: colors.ice,
            paddingHorizontal: 10,
            paddingVertical: 6,
            borderRadius: 8,
          }}
        >
          <Text
            style={{
              color: colors.primary,
              fontSize: 12,
              fontWeight: "600",
            }}
          >
            {item.sport}
          </Text>
        </View>
      </View>

      <Text style={styles.cardSub}>
        {formatGameDate(item.event_date)} at {formatGameTime(item.event_date)}
      </Text>

      <Text style={styles.cardSub}>{item.location}</Text>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredGames}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingBottom: 24,
        }}
        ListHeaderComponent={
          <View>
            <View style={{ marginTop: 55, marginBottom: 22 }}>
              <Text style={styles.title}>Explore Games</Text>

              <Text
                style={[
                  styles.cardSub,
                  {
                    marginTop: 8,
                    fontSize: 15,
                  },
                ]}
              >
                Find a game happening in your community.
              </Text>
            </View>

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
                placeholder="Search games, sports, or locations..."
                placeholderTextColor={colors.muted}
                style={{
                  flex: 1,
                  color: colors.text,
                  fontSize: 15,
                  paddingVertical: 14,
                }}
                returnKeyType="search"
                accessibilityLabel="Search games"
              />

              {search.length > 0 && (
                <Pressable
                  onPress={() => setSearch("")}
                  accessibilityRole="button"
                  accessibilityLabel="Clear search"
                >
                  <Text
                    style={{
                      color: colors.primary,
                      fontWeight: "600",
                    }}
                  >
                    Clear
                  </Text>
                </Pressable>
              )}
            </View>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                gap: 10,
                paddingVertical: 8,
              }}
              style={{ marginBottom: 18 }}
            >
              {sports.map((sport) => {
                const selected = selectedSport === sport;

                return (
                  <Pressable
                    key={sport}
                    onPress={() => setSelectedSport(sport)}
                    style={{
                      paddingHorizontal: 16,
                      paddingVertical: 9,
                      borderRadius: 24,
                      borderWidth: 1,
                      borderColor: selected ? colors.primary : colors.border,
                      backgroundColor: selected
                        ? colors.primary
                        : colors.surface,
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 13,
                        fontWeight: "600",
                        color: selected ? colors.white : colors.text,
                      }}
                    >
                      {sport}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>

            <Text
              style={{
                fontSize: 20,
                fontWeight: "700",
                color: colors.text,
                marginBottom: 12,
              }}
            >
              Available Games
            </Text>
          </View>
        }
        ListEmptyComponent={
          gamesQuery.isLoading || gamesQuery.isError ? (
            <GameQueryState
              isLoading={gamesQuery.isLoading}
              isError={gamesQuery.isError}
              retry={() => void gamesQuery.refetch()}
            />
          ) : (
            <View
              style={[
                styles.card,
                {
                  alignItems: "center",
                  paddingVertical: 32,
                },
              ]}
            >
              <Text style={styles.cardTitle}>No games available</Text>
              <Text style={styles.cardSub}>
                Try another sport or search term.
              </Text>
            </View>
          )
        }
        refreshing={refreshing}
        onRefresh={onRefresh}
        contentInsetAdjustmentBehavior="automatic"
      />
    </View>
  );
}
