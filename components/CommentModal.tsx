import { Comment } from "@/type";
import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Modal from "react-native-modal";

interface Props {
  visible: boolean;
  onClose: () => void;
  comments: Comment[];
  onSend?: (text: string) => void;
}

export default function CommentModal({
  visible,
  onClose,
  comments = [],
  onSend,
}: Props) {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;
    onSend?.(text.trim());
    setText("");
  };

  return (
    <Modal
      isVisible={visible}
      onBackdropPress={onClose}
      style={{ justifyContent: "flex-end", margin: 0 }}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.container}>
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>Bình luận</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={22} />
            </TouchableOpacity>
          </View>

          {/* List comment */}
          <FlatList
            data={comments}
            keyExtractor={(item) => item.id.toString()}
            renderItem={({ item }) => (
              <View style={styles.commentRow}>
                <Image
                  source={{
                    uri:
                      item.image_user ||
                      "https://randomuser.me/api/portraits/men/1.jpg",
                  }}
                  style={styles.avatar}
                />
                <View style={styles.bubble}>
                  <Text style={styles.name}>{item.user}</Text>
                  <Text style={[styles.commentText, item.isTemp && {color: "#999"}]}>{item.text}</Text>

                  {item.isTemp && (
                  <ActivityIndicator
                    size="small"
                    style={{ marginLeft: 6 }}
                  />
                )}
                </View>
              </View>
            )}
            contentContainerStyle={{ paddingBottom: 12 }}
            showsVerticalScrollIndicator={false}
          />

          {/* Input */}
          <View style={styles.inputRow}>
            <Image
              source={{
                uri: "https://randomuser.me/api/portraits/men/32.jpg",
              }}
              style={styles.avatarSmall}
            />

            <TextInput
              value={text}
              onChangeText={setText}
              placeholder="Viết bình luận..."
              style={styles.input}
              multiline
            />

            <TouchableOpacity onPress={handleSend}>
              <Ionicons
                name="send"
                size={22}
                color={text.trim() ? "#1877F2" : "#999"}
              />
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  commentRow: {
    flexDirection: "row",
    marginVertical: 6,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
  },
  bubble: {
    backgroundColor: "#f0f2f5",
    borderRadius: 16,
    padding: 8,
    maxWidth: "80%",
  },
  user: {
    fontWeight: "600",
    fontSize: 13,
  },
  textRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  text: {
    fontSize: 14,
  },
  container: {
    backgroundColor: "#fff",
    maxHeight: "85%",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    paddingBottom: 8,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 14,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
  },
  // commentRow: {
  //   flexDirection: "row",
  //   paddingHorizontal: 14,
  //   marginTop: 10,
  // },
  // avatar: {
  //   width: 36,
  //   height: 36,
  //   borderRadius: 18,
  //   marginRight: 8,
  // },
  avatarSmall: {
    width: 32,
    height: 32,
    borderRadius: 16,
    marginRight: 8,
  },
  // bubble: {
  //   backgroundColor: "#f0f2f5",
  //   borderRadius: 14,
  //   padding: 10,
  //   maxWidth: "80%",
  // },
  name: {
    fontWeight: "600",
    fontSize: 13,
  },
  commentText: {
    fontSize: 14,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    padding: 10,
    borderTopWidth: 1,
    borderColor: "#eee",
  },
  input: {
    flex: 1,
    maxHeight: 80,
    backgroundColor: "#f0f2f5",
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    fontSize: 14,
    marginRight: 8,
  },
});
