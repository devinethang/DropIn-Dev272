import { colors, styles } from "@/components/universal";
import { GameQueryState } from "@/components/GameQueryState";
import { formatGameDate, formatGameTime, type Game } from "@/data/games";
import { useGames } from "@/hooks/useGames";
import { useRouter } from "expo-router";
import { useCallback, useState } from "react";
import {
  FlatList,
  Image,
  Pressable,
  RefreshControl,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { getSupabase } from "@/lib/supabase";

const sports = [
  "All",
  "Soccer",
  "Basketball",
  "Football",
  "Baseball",
  "Lacrosse",
];

export default function Index() {
  const router = useRouter();
  const [selectedSport, setSelectedSport] = useState("All");
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);
  const gamesQuery = useGames();

  const query = search.trim().toLowerCase();

  const [data, setData] = useState<{ id: string; title: string }[]>([])
  const setItems = (items: { id: string; title: string }[]) => {
    setData(items);
  };
  
  const fetchItems = async () => {
    const { data, error } = await getSupabase()
      .from('games')
      .select('id, title')
      .order('created_at', { ascending: false });
  
    if (error) {
      console.error('Error fetching items:', error.message);
      return;
    }

    if (data) {
      setItems(data);
    }
  };

  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      // Replace with your data-fetching logic
      await new Promise(resolve => setTimeout(resolve, 2000));
    } finally {
      setRefreshing(false);
    }
  }, []);

  const filteredGames = (gamesQuery.data ?? []).filter((game) => {
    const matchesSport =
      selectedSport === "All" || game.sport === selectedSport;

    const matchesSearch =
      game.title.toLowerCase().includes(query) ||
      game.sport.toLowerCase().includes(query) ||
      game.location.toLowerCase().includes(query);

    return matchesSport && matchesSearch;
  });

  const isBrowsing = showAll || query.length > 0;

  const visibleGames = isBrowsing ? filteredGames : filteredGames.slice(0, 1);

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
        data={visibleGames}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          paddingBottom: 24,
        }}
        ListHeaderComponent={
          <View>
            <View
              style={{
                marginTop: 40,
                marginBottom: 26,
                alignItems: "center",
              }}
            >
              <Image
                source={require("../../../assets/images/drop-in-logo.png")}
                style={{
                  width: 82,
                  height: 82,
                  marginBottom: 10,
                }}
                resizeMode="contain"
              />

              <Text
                style={{
                  fontSize: 38,
                  fontWeight: "800",
                  letterSpacing: 3,
                  color: colors.primary,
                  textAlign: "center",
                }}
              >
                DROP IN
              </Text>

              <Text
                style={{
                  fontSize: 14,
                  color: colors.secondary,
                  textAlign: "center",
                  marginTop: 8,
                }}
              >
                Find your game. Join the fun.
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

            <View
              style={{
                flexDirection: "row",
                gap: 12,
                marginBottom: 26,
              }}
            >
              <Pressable
                style={[
                  styles.button,
                  {
                    flex: 1,
                    height: 52,
                    paddingVertical: 0,
                    alignItems: "center",
                    justifyContent: "center",
                  },
                ]}
                onPress={() => router.push("/create")}
              >
                <Text style={styles.buttonText}>New Game</Text>
              </Pressable>

              <Pressable
                style={{
                  flex: 1,
                  height: 52,
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: colors.surface,
                  borderWidth: 1,
                  borderColor: colors.border,
                  borderRadius: 12,
                }}
                onPress={() => router.push("/(tabs)/my-games")}
              >
                <Text
                  style={{
                    color: colors.primary,
                    fontSize: 16,
                    fontWeight: "600",
                  }}
                >
                  My Games
                </Text>
              </Pressable>
            </View>

            {isBrowsing && (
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
            )}

            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 12,
              }}
            >
              <Text
                style={{
                  fontSize: 20,
                  fontWeight: "700",
                  color: colors.text,
                }}
              >
                Upcoming Games
              </Text>

              <Pressable
                onPress={() => {
                  setShowAll(!showAll);
                  if (showAll) {
                    setSelectedSport("All");
                    setSearch("");
                  }
                }}
                accessibilityRole="button"
              >
                <Text
                  style={{
                    color: colors.primary,
                    fontSize: 14,
                    fontWeight: "600",
                  }}
                >
                  {showAll ? "Show Less" : "See All ›"}
                </Text>
              </Pressable>
            </View>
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
