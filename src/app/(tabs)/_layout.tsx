import { colors } from "@/components/universal";
import { Tabs } from "expo-router";
import { Image } from "react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        sceneStyle: { backgroundColor: colors.bg },
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        tabBarItemStyle: {
          flex: 1,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
          textAlign: "center",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: () => (
            <Image
              source={require("../../../assets/images/home.png")}
              style={{ width: 28, height: 28, borderRadius: 14 }}
              resizeMode="contain"
            />
          ),
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: "Explore",
          tabBarIcon: () => (
            <Image
              source={require("../../../assets/images/explore.png")}
              style={{ width: 28, height: 28, borderRadius: 14 }}
              resizeMode="contain"
            />
          ),
        }}
      />

      <Tabs.Screen
        name="my-games"
        options={{
          title: "My Games",
          tabBarIcon: () => (
            <Image
              source={require("../../../assets/images/game.png")}
              style={{ width: 28, height: 28, borderRadius: 14 }}
              resizeMode="contain"
            />
          ),
        }}
      />

      <Tabs.Screen
        name="messages"
        options={{
          title: "Messages",
          tabBarIcon: () => (
            <Image
              source={require("../../../assets/images/paper-plane.png")}
              style={{ width: 28, height: 28, borderRadius: 14 }}
              resizeMode="contain"
            />
          ),
        }}
      />

      <Tabs.Screen
        name="invites"
        options={{
          title: "Invites",
          tabBarIcon: () => (
            <Image
              source={require("../../../assets/images/invite.png")}
              style={{ width: 28, height: 28, borderRadius: 14 }}
              resizeMode="contain"
            />
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarIcon: () => (
            <Image
              source={require("../../../assets/images/profile.png")}
              style={{ width: 28, height: 28, borderRadius: 14 }}
              resizeMode="contain"
            />
          ),
        }}
      />
    </Tabs>
  );
}
