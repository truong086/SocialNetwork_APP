import { Nation, TypeAllSelected } from "@/type";
import React, { useState } from "react";
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const OPTIONS = [
  { label: "Việt Nam", value: "motorbike" },
  { label: "Indonesia", value: "car" },
  { label: "Filipino", value: "truck" },
];

// const typeNations: TypeAllSelected<Nation> = {
//   selected: null,
//   setSelected: (nation) => {}
// }

type typeNations = TypeAllSelected<Nation>;
export default function ModalSelector({selected, setSelected} : typeNations) {
  const [visible, setVisible] = useState(false);
  // const [selected, setSelected] = useState<any>(null);

  return (
    <View style={{ margin: 16 }}>
      <Text style={styles.label}>Nation</Text>

      <TouchableOpacity
        style={styles.selector}
        onPress={() => setVisible(true)}
      >
        <Text style={styles.selectorText}>
          {selected?.label || "Click Nation"}
        </Text>
      </TouchableOpacity>

      <Modal visible={visible} transparent animationType="slide">
        <TouchableOpacity
          style={styles.overlay}
          onPress={() => setVisible(false)}
        >
          <View style={styles.modal}>
            <FlatList
              data={OPTIONS}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.option}
                  onPress={() => {
                    setSelected(item);
                    setVisible(false);
                  }}
                >
                  <Text style={styles.optionText}>{item.label}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  label: { fontSize: 14, color: "#555", marginBottom: 6 },
  selector: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 14,
    backgroundColor: "#fff",
  },
  selectorText: { fontSize: 16 },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-end",
  },
  modal: {
    backgroundColor: "#fff",
    padding: 16,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  option: {
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  optionText: { fontSize: 16 },
});
