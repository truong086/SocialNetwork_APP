import { CustomImageOne } from "@/type";
import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

export default function ImagePickerScreen({onPress, images, removeImage} : CustomImageOne) {
  const uploadImages = async () =>{

  }
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chọn ảnh</Text>

      {/* Button chọn ảnh */}
      <TouchableOpacity style={styles.pickBtn} onPress={onPress}>
        <Ionicons name="images-outline" size={22} color="#fff" />
        <Text style={styles.pickText}>Chọn ảnh từ thư viện</Text>
      </TouchableOpacity>

      {/* Preview ảnh */}
      {images && (
  <View style={styles.previewBox}>
    <Image source={{ uri: images.uri }} style={styles.previewImage} />

    <TouchableOpacity
      style={styles.removeBtn}
      onPress={removeImage}
    >
      <Ionicons name="close" size={18} color="#fff" />
    </TouchableOpacity>
  </View>
)}

      {/* Upload */}
      <TouchableOpacity style={styles.uploadBtn} onPress={uploadImages}>
        <Ionicons name="cloud-upload-outline" size={22} color="#fff" />
        <Text style={styles.uploadText}>Upload ảnh</Text>
      </TouchableOpacity>
    </View>
  );
}


const styles = StyleSheet.create({
    previewBox: {
  marginTop: 16,
  borderRadius: 16,
  overflow: "hidden",
  position: "relative",
  shadowColor: "#000",
  shadowOpacity: 0.15,
  shadowRadius: 8,
  elevation: 5,
},
previewImage: {
  width: "100%",
  height: 220,
},
removeBtn: {
  position: "absolute",
  top: 10,
  right: 10,
  backgroundColor: "rgba(0,0,0,0.6)",
  padding: 6,
  borderRadius: 20,
},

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
  // removeBtn: {
  //   position: "absolute",
  //   top: 6,
  //   right: 6,
  //   backgroundColor: "rgba(0,0,0,0.6)",
  //   borderRadius: 20,
  //   padding: 4,
  // },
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
