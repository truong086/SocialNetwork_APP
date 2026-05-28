import * as ImagePicker from "expo-image-picker";
import * as MediaLibrary from "expo-media-library";
import React, { useRef, useState } from "react";
import {
  ImageBackground,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import ViewShot from "react-native-view-shot";
import { DraggableText } from "./DraggableText";

export default function ImageEditorScreen() {
  const [image, setImage] = useState<string | null>(null);
  const [text, setText] = useState("Hello 👋");
  const viewShotRef = useRef<ViewShot>(null);

  // 📸 Chọn ảnh
  const pickImage = async () => {
    const res = await ImagePicker.launchImageLibraryAsync({
      quality: 1,
    });

    if (!res.canceled) {
      setImage(res.assets[0].uri);
    }
  };

  // 💾 Lưu ảnh đã render
  const saveImage = async () => {
    const uri = await viewShotRef.current?.capture();
    if (!uri) return;

    await MediaLibrary.requestPermissionsAsync();
    await MediaLibrary.saveToLibraryAsync(uri);

    alert("Đã lưu ảnh vào thư viện 🎉");
  };

  return (
    <View style={styles.container}>
      {!image ? (
        <TouchableOpacity style={styles.btn} onPress={pickImage}>
          <Text style={styles.btnText}>Chọn ảnh</Text>
        </TouchableOpacity>
      ) : (
        <>
          {/* 📷 Ảnh + chữ */}
          <ViewShot
            ref={viewShotRef}
            options={{ format: "jpg", quality: 1 }}
          >
            <ImageBackground
              source={{ uri: image }}
              style={styles.image}
            >
              <DraggableText text={text} />
            </ImageBackground>
          </ViewShot>

          {/* ✏️ Nhập chữ */}
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="Nhập chữ..."
            style={styles.input}
          />

          {/* 💾 Lưu */}
          <TouchableOpacity style={styles.btn} onPress={saveImage}>
            <Text style={styles.btnText}>Lưu ảnh</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 50,
    alignItems: "center",
  },
  image: {
    width: 300,
    height: 400,
    justifyContent: "center",
  },
  input: {
    borderWidth: 1,
    width: 300,
    padding: 10,
    marginTop: 12,
    borderRadius: 8,
  },
  btn: {
    backgroundColor: "#2563eb",
    padding: 12,
    borderRadius: 10,
    marginTop: 15,
  },
  btnText: {
    color: "white",
    fontWeight: "bold",
  },
});
