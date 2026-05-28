import { Ionicons } from "@expo/vector-icons";
import { Video } from "expo-av";
import * as ImagePicker from "expo-image-picker";
import React, { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface CustomBottomImagePickerProps {
  images: ImagePicker.ImagePickerAsset[];
  setImages: (imgs: ImagePicker.ImagePickerAsset[]) => void;
  upload: () => void;
  isLoading: boolean;
}

export default function CustomBottomImagePicker({
  images,
  setImages,
  upload,
  isLoading
}: CustomBottomImagePickerProps) {
  const [visible, setVisible] = useState(false);

  // 📸 Chọn ảnh từ thư viện
  const pickImages = async () => {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      alert("Bạn cần cho phép truy cập ảnh!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      // mediaTypes: ImagePicker.MediaTypeOptions.Images, // Chỉ cho phép chọn ảnh
      mediaTypes: ImagePicker.MediaTypeOptions.All, // Cho phép chọn ảnh và video
      allowsMultipleSelection: true,
      quality: 1,
    });

    if (!result.canceled) {
      setImages((prev) => [...prev, ...result.assets]);
      setVisible(false);
    }
  };

  // 📷 Chụp ảnh
  const takePhoto = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      alert("Bạn cần cho phép truy cập camera!");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.All, // Cho phép chọn cả ảnh và video
      quality: 1,
    });

    if (!result.canceled) {
      setImages((prev) => [...prev, result.assets[0]]);
      setVisible(false);
    }
  };

  // ❌ Xoá ảnh
  const removeImage = (index: number) => {
    const newImages = [...images];
    newImages.splice(index, 1);
    setImages(newImages);
  };

  return (
    <View>
      {/* Nút mở */}
      <TouchableOpacity style={styles.openBtn} onPress={() => setVisible(true)}>
        <Text style={styles.openText}>Select photos from your phone.</Text>
      </TouchableOpacity>

      {/* Grid preview */}
      {images.length > 0 && (
        <View>
          <FlatList
          data={images}
          numColumns={3}
          keyExtractor={(_, index) => index.toString()}
          contentContainerStyle={styles.grid}
          renderItem={({ item, index }) => (
  <View style={styles.imageBox}>
    {item.type === "video" ? (
      <>
        <Video
          source={{ uri: item.uri }}
          style={styles.image}
          resizeMode="cover"
          shouldPlay={false}
          isMuted
        />

        {/* icon video */}
        <View style={styles.videoIcon}>
          <Ionicons name="play" size={16} color="white" />
        </View>
      </>
    ) : (
      <Image source={{ uri: item.uri }} style={styles.image} />
    )}

    <TouchableOpacity
      style={styles.removeBtn}
      onPress={() => removeImage(index)}
    >
      <Ionicons name="close" size={16} color="#fff" />
    </TouchableOpacity>
  </View>
)}
        />

        <TouchableOpacity
              style={{
                margin: "auto",
                flexDirection: "row",
                alignItems: "center",
                gap: 6,
                backgroundColor: "#00FF00",
                padding: 10,
                marginVertical: 10,
                borderRadius: 10
              }}
                onPress={() => upload()}
              >
                {isLoading ? (
                  <ActivityIndicator size="small" color="white" />
                ) : (
                  <View style={{
                    flexDirection: "row",
                    alignItems: "center",
                    gap: 6,
                  }}>
                    <Ionicons name="arrow-up-outline" size={22} color="green" />
                      <Text style={{
                        color: "white",
                        fontWeight: "bold"
                      }}>Upload</Text>
                  </View>
                )}
                
                
              </TouchableOpacity>
        </View>
        
      )}

      {/* Bottom Sheet */}
      <Modal visible={visible} transparent animationType="fade">
        <Pressable style={styles.overlay} onPress={() => setVisible(false)} />

        <View style={styles.sheet}>
          <View style={styles.dragIndicator} />
          <Text style={styles.title}>Chọn ảnh</Text>

          <TouchableOpacity style={styles.item} onPress={pickImages}>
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
  videoIcon: {
  position: "absolute",
  bottom: 6,
  left: 6,
  backgroundColor: "rgba(0,0,0,0.6)",
  padding: 6,
  borderRadius: 20,
},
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

  grid: {
    marginTop: 12,
    gap: 10,
  },

  imageBox: {
    width: "30%",
    aspectRatio: 1,
    margin: "1.5%",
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
    padding: 4,
    borderRadius: 20,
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
});
