import React from "react";
import { TouchableOpacity, Image, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const AVATAR_PLACEHOLDER = "https://i.pravatar.cc/100?img=66";

export default function SignInSwitch({ user, style }) {
  const router = useRouter();
  const go = () => (user ? router.push("/manage/profile") : router.push("/manage/login"));
  return (
    <TouchableOpacity
      onPress={go}
      style={[{
        position: "absolute", top: 12, right: 12,
        flexDirection: "row", alignItems: "center",
        backgroundColor: "rgba(0,0,0,0.35)",
        paddingHorizontal: 10, paddingVertical: 6,
        borderRadius: 24, zIndex: 20, elevation: 8
      }, style]}
    >
      {user?.photoURL
        ? <Image source={{ uri: user.photoURL || AVATAR_PLACEHOLDER }} style={{ width: 28, height: 28, borderRadius: 14 }} />
        : <Ionicons name="person-circle" size={28} color="#fff" />}
      <Text style={{ marginLeft: 6, fontWeight: "600", color:"#fff" }}>
        {user ? "Profil" : "Sign In"}
      </Text>
    </TouchableOpacity>
  );
}
