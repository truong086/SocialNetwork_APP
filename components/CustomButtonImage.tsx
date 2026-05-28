import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Alert,
  FlatList,
  Image,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function ImagePickerScreen({onPress, images, removeImage} : CustomImageOne) {

  const uploadImages = async () => {
    if (images.length === 0) {
      Alert.alert("Thông báo", "Chưa chọn ảnh nào");
      return;
    }

    const formData = new FormData();

    images.forEach((img, index) => {
      formData.append("files", {
        uri:
          Platform.OS === "android"
            ? img.uri
            : img.uri.replace("file://", ""),
        name: `image_${index}.jpg`,
        type: "image/jpeg",
      });
    });

    try {
      await fetch("http://YOUR_IP:PORT/api/upload", {
        method: "POST",
        headers: {
          "Content-Type": "multipart/form-data",
        },
        body: formData,
      });

      Alert.alert("Thành công", "Upload ảnh thành công");
      setImages([]);
    } catch (err) {
      Alert.alert("Lỗi", "Upload thất bại");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chọn ảnh</Text>

      {/* Button chọn ảnh */}
      <TouchableOpacity style={styles.pickBtn} onPress={onPress}>
        <Ionicons name="images-outline" size={22} color="#fff" />
        <Text style={styles.pickText}>Chọn ảnh từ thư viện</Text>
      </TouchableOpacity>

      {/* Preview ảnh */}
      <FlatList
        data={images}
        keyExtractor={(item) => item.uri}
        numColumns={3}
        contentContainerStyle={{ marginTop: 16 }}
        renderItem={({ item }) => (
          <View style={styles.imageWrapper}>
            <Image source={{ uri: item.uri }} style={styles.image} />
            <TouchableOpacity
              style={styles.removeBtn}
              onPress={() => removeImage(item.uri)}
            >
              <Ionicons name="close" size={16} color="#fff" />
            </TouchableOpacity>
          </View>
        )}
      />

      {/* Upload */}
      <TouchableOpacity style={styles.uploadBtn} onPress={uploadImages}>
        <Ionicons name="cloud-upload-outline" size={22} color="#fff" />
        <Text style={styles.uploadText}>Upload ảnh</Text>
      </TouchableOpacity>
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#F6F7FB",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 16,
    color: "#111",
  },
  pickBtn: {
    flexDirection: "row",
    backgroundColor: "#6366F1",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  pickText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  imageWrapper: {
    width: "32%",
    aspectRatio: 1,
    margin: "1%",
    borderRadius: 12,
    overflow: "hidden",
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  removeBtn: {
    position: "absolute",
    top: 6,
    right: 6,
    backgroundColor: "rgba(0,0,0,0.6)",
    borderRadius: 20,
    padding: 4,
  },
  uploadBtn: {
    flexDirection: "row",
    backgroundColor: "#22C55E",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: 16,
  },
  uploadText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
});
