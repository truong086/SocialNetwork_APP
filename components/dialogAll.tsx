import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  Modal,
  Pressable,
  StyleSheet,
  View
} from "react-native";

interface CustomBottomImagePickerProps {
  visible: boolean,
  setVisible: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function CustomBottomImagePicker({
  visible,
  setVisible,
}: CustomBottomImagePickerProps) {
  const check = visible === false ? false : true
  return (
    <View>
      
      <Modal
        visible={check}
        transparent
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        {/* "Overlay" làm tối màn hình */}
        <Pressable style={styles.overlay} onPress={() => setVisible(false)} /> 

        <View style={styles.sheet}>
          <View style={{
            width: "120",
            borderTopWidth: "2",
            margin: "auto"
          }}></View>
        <Ionicons style={{
          margin: "auto"
        }} name="checkmark-done-outline" size={150} color="#22C55E" />
        {/* <Text>{visible === true ? "true" : "false"}</Text> */}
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
