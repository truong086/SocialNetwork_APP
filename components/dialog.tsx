import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import {
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from "react-native";

interface CustomBottomImagePickerProps {
  selectedImage: ImagePicker.ImagePickerAsset | null;
  setSelectedImage: (img: ImagePicker.ImagePickerAsset | null) => void;
}

export default function CustomBottomImagePicker({
  selectedImage,
  setSelectedImage,
}: CustomBottomImagePickerProps) {
  const [visible, setVisible] = useState<any | false>(false);

  const pickImage = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      alert("Bạn cần cho phép truy cập ảnh!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsMultipleSelection: false, // Chọn 1 ảnh
      // allowsMultipleSelection: true, // chọn nhiều ảnh
      quality: 1,
    });

    if (!result.canceled) {
      // setImages((prev) => [...prev, ...result.assets]) // Chọn nhiều ảnh
      setSelectedImage(result.assets[0]);
      // setSelectedImage(result.assets[0]); // Chọn 1 ảnh
      setVisible(false);
    }
  };

  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      alert("Bạn cần cho phép truy cập camera!");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 1,
    });

    if (!result.canceled) {
      setSelectedImage(result.assets[0]);
      setVisible(false);
    }
  };

  return (
    <View>
      {/* Nút mở Bottom Dialog */}
      <TouchableOpacity style={styles.openBtn} onPress={() => setVisible(true)}>
        <Text style={styles.openText}>Chọn ảnh</Text>
      </TouchableOpacity>

      {/* Preview ảnh đã chọn */}
      {selectedImage && (
        <View style={styles.previewBox}>
          <Image
            source={{ uri: selectedImage.uri }}
            style={styles.previewImage}
          />
          <TouchableOpacity
            style={styles.removeBtn}
            onPress={() => setSelectedImage(null)}
          >
            <Ionicons name="close" size={18} color="#fff" />
          </TouchableOpacity>
        </View>
      )}

      {/* Bottom Dialog */}
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        {/* "Overlay" làm cho những màn hình khác tối đi */}
        <Pressable style={styles.overlay} onPress={() => setVisible(false)} />

        {/* Bottom Sheet */}
        <View style={styles.sheet}>
          <View style={styles.dragIndicator} />
          <Text style={styles.title}>Chọn ảnh</Text>

          <TouchableOpacity style={styles.item} onPress={pickImage}>
            <Ionicons name="image-outline" size={22} color="#6366F1" />
            <Text style={styles.itemText}>Chọn từ thư viện</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.item} onPress={takePhoto}>
            <Ionicons name="camera-outline" size={22} color="#22C55E" />
            <Text style={styles.itemText}>Chụp ảnh</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.item, styles.cancel]}
            onPress={() => setVisible(false)}
          >
            <Text style={styles.cancelText}>Huỷ</Text>
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  openBtn: {
    backgroundColor: "#6366F1",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginVertical: 10,
  },
  openText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },

  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
  },

  sheet: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 10,
  },

  dragIndicator: {
    width: 40,
    height: 4,
    backgroundColor: "#E5E7EB",
    borderRadius: 2,
    alignSelf: "center",
    marginBottom: 12,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 16,
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 14,
    gap: 12,
  },

  itemText: {
    fontSize: 16,
    fontWeight: "500",
  },

  cancel: {
    marginTop: 8,
    justifyContent: "center",
  },

  cancelText: {
    color: "#EF4444",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },

  previewBox: {
    marginTop: 16,
    borderRadius: 16,
    overflow: "hidden",
    position: "relative",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
    width: 200,
    height: 200,
    alignSelf: "center",
  },
  previewImage: {
    width: "100%",
    height: "100%",
  },
  removeBtn: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 6,
    borderRadius: 20,
  },
});
