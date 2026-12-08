import {
  applyColorScheme,
  colors,
  getColorScheme,
} from "@/components/universal";
import { getSupabase } from "@/lib/supabase";
import { THEME_STORAGE_KEY, ThemeContext } from "@/lib/themeContext";
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { Session } from "@supabase/supabase-js";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ActivityIndicator, Alert, View } from "react-native";

const queryClient = new QueryClient();

export default function RootLayout() {
  const supabase = getSupabase();
  const router = useRouter();
  const segments = useSegments();
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [profileReady, setProfileReady] = useState<string | null>(null);
  const [themeReady, setThemeReady] = useState(false);
  const [isDark, setIsDark] = useState(getColorScheme() === "dark");
  const [themeVersion, setThemeVersion] = useState(0);
  const returnToProfile = useRef(false);

  const userId = session?.user.id;
  const username = session?.user.user_metadata.username;

  // Load the saved Dark Mode choice (if any) before showing the app.
  useEffect(() => {
    AsyncStorage.getItem(THEME_STORAGE_KEY)
      .then((saved) => {
        if (saved === "dark" || saved === "light") {
          applyColorScheme(saved);
          setIsDark(saved === "dark");
        }
      })
      .catch(() => {})
      .finally(() => setThemeReady(true));
  }, []);

  const setDarkMode = useCallback((dark: boolean) => {
    const scheme = dark ? "dark" : "light";
    applyColorScheme(scheme);
    setIsDark(dark);
    // Remount the screens so they redraw with the new colors.
    returnToProfile.current = true;
    setThemeVersion((version) => version + 1);
    AsyncStorage.setItem(THEME_STORAGE_KEY, scheme).catch(() => {});
  }, []);

  // After the screens remount, go back to Profile, where the switch is.
  useEffect(() => {
    if (!returnToProfile.current) return;
    returnToProfile.current = false;
    router.replace("/profile");
  }, [themeVersion, router]);

  const themeValue = useMemo(
    () => ({ isDark, setDarkMode }),
    [isDark, setDarkMode],
  );

  useEffect(() => {
    supabase.auth
      .getSession()
      .then(({ data }) => {
        setSession(data.session);
      })
      .finally(() => setLoading(false));

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, currentSession) => {
        setSession(currentSession);

        if (!currentSession) {
          setProfileReady(null);
        }
      },
    );

    return () => listener.subscription.unsubscribe();
  }, [supabase]);

  useEffect(() => {
    if (!userId) return;

    let active = true;

    const initializeProfile = async () => {
      try {
        const { data, error } = await supabase
          .from("profiles")
          .select("id")
          .eq("id", userId)
          .maybeSingle();

        if (error) throw error;

        if (!data && typeof username === "string" && username.trim()) {
          const { error: insertError } = await supabase.from("profiles").upsert(
            {
              id: userId,
              username: username.trim(),
            },
            {
              onConflict: "id",
              ignoreDuplicates: true,
            },
          );

          if (insertError) {
            if (insertError.code === "23505") {
              if (active) {
                Alert.alert(
                  "Username Unavailable",
                  "Please choose another username through Edit Profile.",
                );
              }
            } else {
              throw insertError;
            }
          }
        }
      } catch {
        if (active) {
          Alert.alert("Error", "Unable to initialize your profile.");
        }
      } finally {
        if (active) {
          setProfileReady(userId);
        }
      }
    };

    initializeProfile();

    return () => {
      active = false;
    };
  }, [supabase, userId, username]);

  useEffect(() => {
    if (loading) return;

    const onAuthScreen =
      segments[0] === "sign-in" || segments[0] === "register";

    if (!session && !onAuthScreen) {
      router.replace("/sign-in");
    } else if (session && profileReady === session.user.id && onAuthScreen) {
      router.replace("/");
    }
  }, [session, loading, profileReady, segments, router]);

  if (loading || !themeReady) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          backgroundColor: colors.bg,
        }}
      >
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <ThemeContext.Provider value={themeValue}>
      <QueryClientProvider client={queryClient}>
        <StatusBar style={isDark ? "light" : "dark"} />
        <Stack
          key={themeVersion}
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.bg },
          }}
        >
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="game/[id]" />
          <Stack.Screen name="create" options={{ title: "Create" }} />
          <Stack.Screen name="sign-in" options={{ title: "Sign In" }} />
          <Stack.Screen name="register" options={{ title: "Register" }} />
        </Stack>
      </QueryClientProvider>
    </ThemeContext.Provider>
  );
}
