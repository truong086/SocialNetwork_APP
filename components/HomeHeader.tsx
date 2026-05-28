import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

interface Props {
  dark?: boolean;
  avatar?: string;
  online?: boolean;
  value?: string;
  onChangeText?: (text: string) => void; // Cho dấu "?" vào có nghĩa là được phép null
}

export default function HomeHeader({ dark = false, avatar, online, value, onChangeText }: Props) {
  const theme = {
    bg: dark ? "#000" : "#fff",
    text: dark ? "#fff" : "#1877F2",
    inputBg: dark ? "#1f2937" : "#f0f2f5",
    iconBg: dark ? "#374151" : "#e4e6eb",
    icon: dark ? "#fff" : "#050505",
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.bg }]}>
      {/* Logo */}
      <Text style={[styles.logo, { color: theme.text }]}>Hello World</Text>

      {/* Search */}
      <View style={[styles.searchBox, { backgroundColor: theme.inputBg }]}>
        <Ionicons name="search" size={18} color="#9ca3af" />
        <TextInput
          placeholder="Search"
          placeholderTextColor="#9ca3af"
          style={styles.input}
          value={value}
          onChangeText={onChangeText}
        />
      </View>

      {/* Icons */}
      <View style={styles.right}>
        {/* <TouchableOpacity
          style={[styles.iconBtn, { backgroundColor: theme.iconBg }]}
        >
          <MaterialCommunityIcons
            name="facebook-messenger"
            size={20}
            color={theme.icon}
          />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.iconBtn, { backgroundColor: theme.iconBg }]}
        >
          <Ionicons
            name="notifications"
            size={20}
            color={theme.icon}
          />
        </TouchableOpacity> */}
        <View style={styles.avatarWrapper}>
          <TouchableOpacity onPress={() => router.push("/(tab)/userInfo")}>
            <Image source={{ uri: avatar }} style={styles.avatar} />
            {online && <View style={styles.onlineDot} />}
          </TouchableOpacity>
            
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
    avatarWrapper: {
    position: "relative",
  },

  avatar: {
    width: 36,
    height: 36,
    borderRadius: 28,
  },

  onlineDot: {
    position: "absolute",
    bottom: 2,
    right: 2,
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: "#22c55e",
    borderWidth: 2,
    borderColor: "#fff",
  },
  container: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 15,
    borderRadius: 20,
    marginTop: 50,
    marginBottom: 20
  },
  logo: {
    fontSize: 20,
    fontWeight: "bold",
    marginRight: 10,
  },
  searchBox: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    borderRadius: 20,
    height: 48,
  },
  input: {
    marginLeft: 6,
    flex: 1,
    fontSize: 14
  },
  right: {
    flexDirection: "row",
    marginLeft: 10,
  },
  iconBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: 8,
  },
});
