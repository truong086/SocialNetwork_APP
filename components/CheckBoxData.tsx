import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface checkBoxType{
  selected: string;
  setVisible: (value : boolean) => void;
  setSelected: (value : string) => void;
  setPostForm: (value : boolean) => void;
  isShowPostForm2: boolean;
  setPostForm2: React.Dispatch<React.SetStateAction<boolean>>;
}
export default function TwoOptionSelect({ selected, setVisible, setSelected, setPostForm, isShowPostForm2, setPostForm2}: checkBoxType) {
  

  const setRight = (value : string) => {
    if(value === "left"){
      // Dấu "?." này kiểm tra xem hàm có tồn tại không, ví dụ: "setPostForm?.(true)"
      setSelected?.("")
      setVisible?.(false)
      setPostForm?.(true)
      setPostForm2?.(false)
    }
    else if(value === "right"){
      // Dấu "?." này kiểm tra xem hàm có tồn tại không, ví dụ: "setPostForm?.(true)"
      setSelected?.("")
      setVisible?.(false)
      setPostForm?.(false)
      setPostForm2?.(true)
    }
  }
    
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[
          styles.button,
          selected === "left" && styles.activeButton,
        ]}
        // onPress={() => setSelected("left")}
        onPress={() => setRight("left")}
        activeOpacity={0.8}
      >
        <Text
          style={[
            styles.text,
            selected === "left" && styles.activeText,
          ]}
        >
          Cá nhân
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[
          styles.button,
          selected === "right" && styles.activeButton,
        ]}
        // onPress={() => setSelected("right")}
        onPress={() => setRight("right")}
        activeOpacity={0.8}
      >
        <Text
          style={[
            styles.text,
            selected === "right" && styles.activeText,
          ]}
        >
          Doanh nghiệp
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    backgroundColor: "#F1F5F9",
    padding: 6,
    borderRadius: 16,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  activeButton: {
    backgroundColor: "#2563EB",
  },
  text: {
    fontSize: 16,
    fontWeight: "600",
    color: "#64748B",
  },
  activeText: {
    color: "#FFFFFF",
  },
});
