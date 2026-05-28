import { useAuth } from "@/src/context/AuthContext";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

export default function PersonalInfoScreen() {
  const {user} = useAuth()
    const InfoItem = ({ icon, label, value }: any) => (
  <View style={styles.infoItem}>
    <Ionicons name={icon} size={20} color="#1877F2" />
    <View style={{ marginLeft: 12 }}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  </View>
);

const ActionButton = ({ text, danger }: any) => (
  <TouchableOpacity
    style={[
      styles.actionBtn,
      danger && { backgroundColor: "#ffebee" },
    ]}
  >
    <Text
      style={[
        styles.actionText,
        danger && { color: "#e53935" },
      ]}
    >
      {text}
    </Text>
  </TouchableOpacity>
);

  const users = {
    name: "Nguyễn Tiến",
    username: "@nguyentien",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    email: "nguyentien@gmail.com",
    phone: "0123 456 789",
    birthday: "01/01/2000",
    address: "Đài Bắc, Đài Loan",
    gender: "Nam",
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Avatar */}
      {/* <View style={styles.header}>
        <Image source={{ uri: user.avatar }} style={styles.avatar} />
        <Text style={styles.name}>{user.name}</Text>
        <Text style={styles.username}>{user.username}</Text>
      </View> */}

      {/* Info Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Thông tin cá nhân</Text>

        <InfoItem icon="mail" label="Email" value={user.email} />
        <InfoItem icon="call" label="Số điện thoại" value={user.phone} />
        <InfoItem icon="calendar" label="Ngày sinh" value={users.birthday} />
        <InfoItem icon="location" label="Địa chỉ" value={user.quocgia} />
        {/* <InfoItem icon="person" label="Giới tính" value={user.gender} /> */}
      </View>

      {/* Actions */}
      {/* <View style={styles.actions}>
        <ActionButton text="Chỉnh sửa thông tin" />
        <ActionButton text="Đăng xuất" danger />
      </View> */}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    backgroundColor: "#f2f2f2",
    paddingBottom: 200
  },
  header: {
    alignItems: "center",
    paddingVertical: 30,
    backgroundColor: "#fff",
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 3,
    borderColor: "#1877F2",
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
    marginTop: 12,
  },
  username: {
    fontSize: 14,
    color: "#888",
    marginTop: 4,
  },
  section: {
    backgroundColor: "#fff",
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 12,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  infoLabel: {
    fontSize: 13,
    color: "#666",
  },
  infoValue: {
    fontSize: 15,
    fontWeight: "500",
    marginTop: 2,
  },
  actions: {
    marginTop: 16,
    paddingHorizontal: 16,
  },
  actionBtn: {
    backgroundColor: "#e4e6eb",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 12,
  },
  actionText: {
    fontSize: 15,
    fontWeight: "600",
  },
});
