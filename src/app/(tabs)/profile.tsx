import { colors, styles } from "@/components/universal";
import { getSupabase } from "@/lib/supabase";
import { useTheme } from "@/lib/themeContext";
import { useMutation } from "@tanstack/react-query";
import * as ImagePicker from "expo-image-picker";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";

export default function ProfileScreen() {
  const { isDark, setDarkMode } = useTheme();
  const supabase = getSupabase();
  const [userId, setUserId] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [bio, setBio] = useState("");
  const [avatarPath, setAvatarPath] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [editUsername, setEditUsername] = useState("");
  const [editBio, setEditBio] = useState("");
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError) throw userError;
        if (!user) return;

        setUserId(user.id);
        setEmail(user.email ?? "");

        const { data, error } = await supabase
          .from("profiles")
          .select("username, bio, avatar_url")
          .eq("id", user.id)
          .maybeSingle();

        if (error) throw error;

        if (data) {
          setUsername(data.username ?? "");
          setBio(data.bio ?? "");
          setAvatarPath(data.avatar_url ?? "");
        }
      } catch {
        Alert.alert("Error", "Unable to load your profile.");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [supabase]);

  useEffect(() => {
    let active = true;

    const loadAvatar = async () => {
      if (!avatarPath) {
        setAvatarUrl("");
        return;
      }

      const { data, error } = await supabase.storage
        .from("avatars")
        .createSignedUrl(avatarPath, 3600);

      if (active && !error && data) {
        setAvatarUrl(data.signedUrl);
      }
    };

    loadAvatar();

    const interval = setInterval(loadAvatar, 3300000);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, [supabase, avatarPath]);

  const handlePhoto = async (camera: boolean) => {
    if (!userId || !username) {
      Alert.alert(
        "Profile Required",
        "Please save your username before adding a photo.",
      );
      return;
    }

    setUploading(true);

    let uploadedPath = "";

    try {
      if (camera) {
        const permission = await ImagePicker.requestCameraPermissionsAsync();

        if (!permission.granted) {
          Alert.alert(
            "Permission Required",
            "Please allow camera access to take a photo.",
          );
          return;
        }
      }

      const options: ImagePicker.ImagePickerOptions = {
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
      };

      const result = camera
        ? await ImagePicker.launchCameraAsync(options)
        : await ImagePicker.launchImageLibraryAsync(options);

      if (result.canceled) return;

      const photo = result.assets[0];
      const response = await fetch(photo.uri);
      const file = await response.arrayBuffer();
      const contentType =
        photo.mimeType || response.headers.get("content-type") || "";

      const extensions: Record<string, string> = {
        "image/jpeg": "jpg",
        "image/png": "png",
        "image/webp": "webp",
      };

      const extension = extensions[contentType];

      if (!extension) {
        Alert.alert(
          "Unsupported Photo",
          "Please choose a JPG, PNG or WebP image.",
        );
        return;
      }

      if (file.byteLength > 5 * 1024 * 1024) {
        Alert.alert(
          "Photo Too Large",
          "Please choose a photo smaller than 5 MB.",
        );
        return;
      }

      const path = `${userId}/${Date.now()}.${extension}`;

      const { error: uploadError } = await supabase.storage
        .from("avatars")
        .upload(path, file, {
          contentType,
          upsert: false,
        });

      if (uploadError) throw uploadError;

      uploadedPath = path;

      const { error: updateError } = await supabase
        .from("profiles")
        .update({ avatar_url: path })
        .eq("id", userId)
        .select("id")
        .single();

      if (updateError) throw updateError;

      uploadedPath = "";

      const previousPath = avatarPath;

      setAvatarPath(path);
      setAvatarUrl(photo.uri);

      if (previousPath) {
        const { error: removeError } = await supabase.storage
          .from("avatars")
          .remove([previousPath]);

        if (removeError) {
          Alert.alert(
            "Photo Updated",
            "Your new photo was saved, but the previous file could not be removed.",
          );
          return;
        }
      }

      Alert.alert("Success", "Your profile photo has been updated.");
    } catch (error) {
      if (uploadedPath) {
        await supabase.storage.from("avatars").remove([uploadedPath]);
      }

      Alert.alert(
        "Upload Failed",
        error instanceof Error
          ? error.message
          : "Unable to upload your profile photo.",
      );
    } finally {
      setUploading(false);
    }
  };

  const handleRemovePhoto = async () => {
    if (!avatarPath || !userId) return;

    setUploading(true);

    try {
      const { error: updateError } = await supabase
        .from("profiles")
        .update({ avatar_url: null })
        .eq("id", userId)
        .select("id")
        .single();

      if (updateError) throw updateError;

      const previousPath = avatarPath;

      setAvatarPath("");
      setAvatarUrl("");

      const { error: removeError } = await supabase.storage
        .from("avatars")
        .remove([previousPath]);

      if (removeError) {
        Alert.alert(
          "Photo Removed",
          "Your profile photo was removed, but the stored file could not be deleted.",
        );
        return;
      }

      Alert.alert("Success", "Your profile photo has been removed.");
    } catch {
      Alert.alert("Error", "Unable to remove your profile photo.");
    } finally {
      setUploading(false);
    }
  };

  const handleChangePhoto = () => {
    if (uploading) return;

    Alert.alert("Profile Photo", "Choose an option.", [
      {
        text: "Choose from Photo Library",
        onPress: () => handlePhoto(false),
      },
      {
        text: "Take Photo",
        onPress: () => handlePhoto(true),
      },
      ...(avatarPath
        ? [
            {
              text: "Remove Photo",
              style: "destructive" as const,
              onPress: handleRemovePhoto,
            },
          ]
        : []),
      {
        text: "Cancel",
        style: "cancel",
      },
    ]);
  };

  const handleEditProfile = () => {
    setEditUsername(username);
    setEditBio(bio);
    setEditing(true);
  };

  const { mutate: saveProfile, isPending: saving } = useMutation({
    mutationFn: async (profile: {
      id: string;
      username: string;
      bio: string | null;
    }) => {
      const { error } = await supabase.from("profiles").upsert(profile);

      if (error) throw error;

      return profile;
    },

    onSuccess: (profile) => {
      setUsername(profile.username);
      setBio(profile.bio ?? "");
      setEditing(false);

      Alert.alert("Success", "Your profile has been updated.");
    },

    onError: (error) => {
      if (
        typeof error === "object" &&
        error !== null &&
        "code" in error &&
        error.code === "23505"
      ) {
        Alert.alert("Username Unavailable", "This username is already taken.");
      } else {
        Alert.alert(
          "Update Failed",
          error instanceof Error
            ? error.message
            : "Something went wrong. Please try again.",
        );
      }
    },
  });

  const handleSaveProfile = () => {
    if (!editUsername.trim()) {
      Alert.alert("Missing Username", "Please enter a username.");
      return;
    }

    if (!userId) {
      Alert.alert("Error", "Unable to identify your account.");
      return;
    }

    saveProfile({
      id: userId,
      username: editUsername.trim(),
      bio: editBio.trim() || null,
    });
  };

  const handleSignOut = async () => {
    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        Alert.alert("Sign Out Failed", error.message);
      }
    } catch {
      Alert.alert("Error", "Something went wrong. Please try again.");
    }
  };

  const handleDeleteAccount = () => {
    if (deleting || uploading || saving) return;

    Alert.alert(
      "Delete Account",
      "Are you sure you want to delete your account? Your profile, photos, hosted games, game participation, and messages will be permanently removed. This action cannot be undone.",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete Account",
          style: "destructive",
          onPress: async () => {
            setDeleting(true);

            try {
              const { error } = await supabase.functions.invoke(
                "delete-account",
                {
                  method: "POST",
                },
              );

              if (error) throw error;

              const { error: signOutError } = await supabase.auth.signOut({
                scope: "local",
              });

              if (signOutError) {
                Alert.alert(
                  "Account Deleted",
                  "Your account was deleted, but your local session could not be cleared. Please restart the app.",
                );
                return;
              }

              Alert.alert(
                "Account Deleted",
                "Your account has been permanently deleted.",
              );
            } catch {
              Alert.alert(
                "Deletion Failed",
                "Unable to complete account deletion. Please try again.",
              );
            } finally {
              setDeleting(false);
            }
          },
        },
      ],
    );
  };

  if (loading || deleting) {
    return (
      <View style={styles.main}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.main}
      contentContainerStyle={styles.ProfileContainer}
      keyboardShouldPersistTaps="handled"
    >
      <View style={[styles.ProfileHeader, { marginTop: 24 }]}>
        <Image
          source={
            avatarUrl
              ? { uri: avatarUrl }
              : require("../../../assets/images/profile.png")
          }
          style={[
            styles.ProfileAvatar,
            avatarUrl ? { borderRadius: 999 } : null,
          ]}
          resizeMode={avatarUrl ? "cover" : "contain"}
        />

        <Pressable onPress={handleChangePhoto} disabled={uploading || saving}>
          {uploading ? (
            <ActivityIndicator color={colors.primary} />
          ) : (
            <Text style={styles.link}>Change Photo</Text>
          )}
        </Pressable>

        <Text style={styles.ProfileUsername}>{username || "Username"}</Text>

        <Text style={styles.cardSub}>{email}</Text>
      </View>

      <Text
        style={{
          fontSize: 16,
          fontWeight: "600",
          color: colors.primary,
          marginBottom: 12,
        }}
      >
        About Me
      </Text>

      <View style={styles.card}>
        {editing ? (
          <>
            <Text style={styles.LoginLabel}>Username</Text>

            <TextInput
              style={styles.LoginInput}
              placeholder="Enter your username"
              placeholderTextColor={colors.muted}
              value={editUsername}
              onChangeText={setEditUsername}
              autoCapitalize="none"
              autoCorrect={false}
              editable={!saving}
            />

            <Text style={styles.LoginLabel}>Bio</Text>

            <TextInput
              style={styles.LoginInput}
              placeholder="Tell other players about yourself"
              placeholderTextColor={colors.muted}
              value={editBio}
              onChangeText={setEditBio}
              multiline
              editable={!saving}
            />

            <Pressable
              style={styles.ProfileButton}
              onPress={handleSaveProfile}
              disabled={saving || uploading}
            >
              {saving ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.buttonText}>Save Changes</Text>
              )}
            </Pressable>

            <Pressable onPress={() => setEditing(false)} disabled={saving}>
              <Text style={styles.link}>Cancel</Text>
            </Pressable>
          </>
        ) : (
          <>
            <Text style={styles.cardSub}>
              {bio || "Tell other players a little about yourself."}
            </Text>

            <Pressable
              style={styles.ProfileButton}
              onPress={handleEditProfile}
              disabled={uploading}
            >
              <Text style={styles.buttonText}>Edit Profile</Text>
            </Pressable>
          </>
        )}
      </View>

      <Text
        style={{
          fontSize: 16,
          fontWeight: "600",
          color: colors.primary,
          marginTop: 8,
          marginBottom: 12,
        }}
      >
        Appearance
      </Text>

      <View style={styles.card}>
        <View style={styles.ProfileAccountRow}>
          <Text style={styles.ProfileAccountText}>Dark Mode</Text>
          <Switch
            value={isDark}
            onValueChange={setDarkMode}
            trackColor={{ false: colors.border, true: colors.primary }}
            accessibilityLabel="Dark mode"
          />
        </View>
      </View>

      <Text
        style={{
          fontSize: 16,
          fontWeight: "600",
          color: colors.primary,
          marginTop: 8,
          marginBottom: 12,
        }}
      >
        Account
      </Text>

      <View style={styles.card}>
        <Pressable
          style={styles.ProfileAccountRow}
          onPress={handleSignOut}
          disabled={uploading || saving}
        >
          <Text style={styles.ProfileAccountText}>Sign Out</Text>
          <Text style={styles.ProfileAccountText}>›</Text>
        </Pressable>

        <View style={styles.ProfileDivider} />

        <Pressable
          style={styles.ProfileAccountRow}
          onPress={handleDeleteAccount}
          disabled={uploading || saving}
        >
          <Text style={styles.ProfileAccountText}>Delete Account</Text>
          <Text style={styles.ProfileAccountText}>›</Text>
        </Pressable>
      </View>
    </ScrollView>
  );
}
